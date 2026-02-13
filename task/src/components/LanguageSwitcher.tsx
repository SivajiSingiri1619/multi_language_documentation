"use client";

import { usePathname, useRouter } from "next/navigation";
import { locales } from "@/lib/constants";

type LanguageSwitcherProps = {
  labels: Record<string, string>;
  label: string;
};

export default function LanguageSwitcher({ labels, label }: LanguageSwitcherProps) {
  const router = useRouter();
  const pathname = usePathname();

  const handleSwitch = (locale: string) => {
    if (!pathname) return;
    const segments = pathname.split("/").filter(Boolean);
    if (locales.includes(segments[0] as (typeof locales)[number])) {
      segments[0] = locale;
    } else {
      segments.unshift(locale);
    }
    router.push(`/${segments.join("/")}`);
  };

  return (
    <div className="flex items-center gap-2" data-testid="language-switcher" aria-label={label}>
      {locales.map((locale) => (
        <button
          key={locale}
          type="button"
          className="rounded-md border border-slate-300 px-2 py-1 text-xs uppercase dark:border-slate-700"
          onClick={() => handleSwitch(locale)}
        >
          {labels[locale] ?? locale}
        </button>
      ))}
    </div>
  );
}
