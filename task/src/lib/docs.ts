import { promises as fs } from "fs";
import path from "path";
import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";
import { visit } from "unist-util-visit";
import GithubSlugger from "github-slugger";
import { Locale, DocVersion, locales, versions, defaultLocale } from "./constants";

const DOCS_ROOT = path.join(process.cwd(), "_docs");

export type DocHeading = {
  id: string;
  text: string;
  level: number;
};

export type DocMeta = {
  title: string;
  slug: string[];
  locale: Locale;
  version: DocVersion;
};

export type DocRecord = DocMeta & {
  content: string;
};

function normalizeLocale(locale: string): Locale {
  return locales.includes(locale as Locale) ? (locale as Locale) : defaultLocale;
}

function normalizeVersion(version: string): DocVersion {
  return versions.includes(version as DocVersion) ? (version as DocVersion) : "v1";
}

export function getDocFilePath(
  locale: string,
  version: string,
  slugParts: string[]
) {
  const normalizedLocale = normalizeLocale(locale);
  const normalizedVersion = normalizeVersion(version);
  return path.join(
    DOCS_ROOT,
    normalizedLocale,
    normalizedVersion,
    `${slugParts.join("/")}.md`
  );
}

export async function getDocBySlug(
  locale: string,
  version: string,
  slugParts: string[]
): Promise<DocRecord | null> {
  const normalizedLocale = normalizeLocale(locale);
  const normalizedVersion = normalizeVersion(version);
  const filePath = getDocFilePath(normalizedLocale, normalizedVersion, slugParts);

  try {
    const file = await fs.readFile(filePath, "utf-8");
    const { data, content } = matter(file);
    const title = (data.title as string) ?? slugParts[slugParts.length - 1];
    return {
      title,
      slug: slugParts,
      locale: normalizedLocale,
      version: normalizedVersion,
      content,
    };
  } catch {
    return null;
  }
}

export async function getDocSlugs(
  locale: string,
  version: string
): Promise<string[][]> {
  const normalizedLocale = normalizeLocale(locale);
  const normalizedVersion = normalizeVersion(version);
  const baseDir = path.join(DOCS_ROOT, normalizedLocale, normalizedVersion);

  const entries = await fs.readdir(baseDir, { withFileTypes: true });
  const slugs: string[][] = [];

  for (const entry of entries) {
    if (entry.isFile() && entry.name.endsWith(".md")) {
      slugs.push([entry.name.replace(/\.md$/, "")]);
    }
  }

  return slugs;
}

export async function getAllDocMeta(
  locale: string,
  version: string
): Promise<DocMeta[]> {
  const slugs = await getDocSlugs(locale, version);
  const results: DocMeta[] = [];

  for (const slug of slugs) {
    const doc = await getDocBySlug(locale, version, slug);
    if (doc) {
      results.push({
        title: doc.title,
        slug: doc.slug,
        locale: doc.locale,
        version: doc.version,
      });
    }
  }

  return results;
}

export async function getAllDocs(): Promise<DocRecord[]> {
  const docs: DocRecord[] = [];

  for (const locale of locales) {
    for (const version of versions) {
      const baseDir = path.join(DOCS_ROOT, locale, version);
      let entries: Array<{ isFile: () => boolean; name: string }> = [];
      try {
        entries = (await fs.readdir(baseDir, {
          withFileTypes: true,
        })) as Array<{ isFile: () => boolean; name: string }>;
      } catch {
        entries = [];
      }

      for (const entry of entries) {
        if (entry.isFile() && entry.name.endsWith(".md")) {
          const slug = [entry.name.replace(/\.md$/, "")];
          const doc = await getDocBySlug(locale, version, slug);
          if (doc) {
            docs.push(doc);
          }
        }
      }
    }
  }

  return docs;
}

export async function getHeadingsFromMarkdown(content: string): Promise<DocHeading[]> {
  const slugger = new GithubSlugger();
  const tree = unified().use(remarkParse).parse(content);
  const headings: DocHeading[] = [];

  visit(tree, "heading", (node) => {
    const depth = node.depth as number;
    const textParts: string[] = [];

    visit(node, "text", (textNode) => {
      textParts.push(String(textNode.value));
    });

    const text = textParts.join(" ").trim();
    if (text) {
      headings.push({
        id: slugger.slug(text),
        text,
        level: depth,
      });
    }
  });

  return headings;
}

export async function markdownToText(content: string): Promise<string> {
  const tree = unified().use(remarkParse).parse(content);
  const text: string[] = [];

  visit(tree, "text", (node) => {
    text.push(String(node.value));
  });

  return text.join(" ");
}
