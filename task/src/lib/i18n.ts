import { promises as fs } from "fs";
import path from "path";
import { Locale, defaultLocale, locales } from "./constants";

export type Translations = Record<string, string | Record<string, string>>;

export async function getTranslations(locale: string): Promise<Translations> {
  const resolvedLocale = locales.includes(locale as Locale)
    ? (locale as Locale)
    : defaultLocale;
  const filePath = path.join(
    process.cwd(),
    "public",
    "locales",
    resolvedLocale,
    "common.json"
  );
  const content = await fs.readFile(filePath, "utf-8");
  return JSON.parse(content) as Translations;
}
