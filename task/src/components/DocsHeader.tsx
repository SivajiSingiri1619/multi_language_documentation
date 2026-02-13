import LanguageSwitcher from "./LanguageSwitcher";
import ThemeToggle from "./ThemeToggle";
import VersionSelector from "./VersionSelector";
import type { Translations } from "@/lib/i18n";

export default function DocsHeader({
  translations,
  currentVersion,
}: {
  translations: Translations;
  currentVersion: string;
}) {
  const labels = (translations.languages ?? {}) as Record<string, string>;

  return (
    <header className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-3 dark:border-slate-800 dark:bg-slate-950">
      <div className="text-sm font-semibold">{translations.appTitle as string}</div>
      <div className="flex items-center gap-4">
        <VersionSelector
          label={translations.versionLabel as string}
          currentVersion={currentVersion}
        />
        <LanguageSwitcher
          labels={labels}
          label={translations.languageLabel as string}
        />
        <ThemeToggle label={translations.themeToggle as string} />
      </div>
    </header>
  );
}
