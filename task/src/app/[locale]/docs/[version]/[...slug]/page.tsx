import { notFound } from "next/navigation";
import MarkdownRenderer from "@/components/MarkdownRenderer";
import TableOfContents from "@/components/TableOfContents";
import FeedbackWidget from "@/components/FeedbackWidget";
import { getDocBySlug, getDocSlugs, getHeadingsFromMarkdown } from "@/lib/docs";
import { locales, versions } from "@/lib/constants";
import { getTranslations } from "@/lib/i18n";

export const revalidate = 60;

export async function generateStaticParams() {
  const paramsList: { locale: string; version: string; slug: string[] }[] = [];

  for (const locale of locales) {
    for (const version of versions) {
      const slugs = await getDocSlugs(locale, version);
      slugs.forEach((slug) => paramsList.push({ locale, version, slug }));
    }
  }

  return paramsList;
}

export default async function DocPage({
  params,
}: {
  params: Promise<{ locale: string; version: string; slug: string[] }>;
}) {
  const resolvedParams = await params;
  const doc = await getDocBySlug(
    resolvedParams.locale,
    resolvedParams.version,
    resolvedParams.slug
  );
  if (!doc) notFound();

  const headings = await getHeadingsFromMarkdown(doc.content);
  const translations = await getTranslations(resolvedParams.locale);

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_240px]">
      <article className="space-y-6">
        <h1 className="text-3xl font-bold">{doc.title}</h1>
        <div data-testid="doc-content" className="prose max-w-none dark:prose-invert">
          <MarkdownRenderer content={doc.content} />
        </div>
        <a
          className="text-sm text-slate-500 underline"
          href={`${process.env.NEXT_PUBLIC_DOCS_REPO_URL ?? "https://github.com/example/docs"}/blob/main/_docs/${doc.locale}/${doc.version}/${doc.slug.join("/")}.md`}
        >
          {translations.editThisPage as string}
        </a>
        <FeedbackWidget
          prompt={translations.feedbackPrompt as string}
          successMessage={translations.feedbackSuccess as string}
        />
      </article>
      <aside className="hidden lg:block">
        <TableOfContents
          headings={headings}
          label={translations.tableOfContents as string}
        />
      </aside>
    </div>
  );
}
