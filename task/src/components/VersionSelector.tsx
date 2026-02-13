"use client";

import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { versions } from "@/lib/constants";

type VersionSelectorProps = {
  label: string;
  currentVersion: string;
};

export default function VersionSelector({ label, currentVersion }: VersionSelectorProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const handleSwitch = (version: string) => {
    if (!pathname) return;
    const segments = pathname.split("/").filter(Boolean);
    const docsIndex = segments.indexOf("docs");
    if (docsIndex >= 0 && segments.length > docsIndex + 1) {
      segments[docsIndex + 1] = version;
      router.push(`/${segments.join("/")}`);
      setOpen(false);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <span className="text-xs text-slate-500">{label}</span>
      <div className="relative">
        <button
          type="button"
          data-testid="version-selector"
          className="rounded-md border border-slate-300 px-3 py-1 text-xs uppercase dark:border-slate-700"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={label}
        >
          {currentVersion}
        </button>
        {open ? (
          <div className="absolute right-0 mt-2 w-28 rounded-md border border-slate-200 bg-white shadow-md dark:border-slate-700 dark:bg-slate-900">
            {versions.map((version) => (
              <button
                key={version}
                type="button"
                data-testid={`version-option-${version}`}
                className="block w-full px-3 py-2 text-left text-xs uppercase hover:bg-slate-100 dark:hover:bg-slate-800"
                onClick={() => handleSwitch(version)}
              >
                {version}
              </button>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
