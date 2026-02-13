import DocsShell from "@/components/DocsShell";
import { locales, versions } from "@/lib/constants";

export async function generateStaticParams() {
  return locales.flatMap((locale) =>
    versions.map((version) => ({ locale, version }))
  );
}

export default async function DocsLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string; version: string }>;
}) {
  const resolvedParams = await params;
  return (
    <DocsShell locale={resolvedParams.locale} version={resolvedParams.version}>
      {children}
    </DocsShell>
  );
}
