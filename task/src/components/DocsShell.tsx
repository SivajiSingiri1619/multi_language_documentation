import { getAllDocMeta } from "@/lib/docs";
import { getTranslations } from "@/lib/i18n";
import Sidebar from "./Sidebar";
import Search from "./Search";
import DocsHeader from "./DocsHeader";

export default async function DocsShell({
  locale,
  version,
  children,
}: {
  locale: string;
  version: string;
  children: React.ReactNode;
}) {
  const translations = await getTranslations(locale);
  const docs = await getAllDocMeta(locale, version);

  const items = docs.map((doc) => ({
    title: doc.title,
    slug: doc.slug.join("-"),
    href: `/${locale}/docs/${version}/${doc.slug.join("/")}`,
  }));

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <DocsHeader translations={translations} currentVersion={version} />
      <div className="flex min-h-[calc(100vh-60px)]">
        <aside className="flex flex-col gap-6 p-4">
          <Search
            placeholder={translations.searchPlaceholder as string}
            noResultsLabel={translations.noResults as string}
          />
          <Sidebar items={items} />
        </aside>
        <main className="flex-1 px-6 py-8">{children}</main>
      </div>
    </div>
  );
}
