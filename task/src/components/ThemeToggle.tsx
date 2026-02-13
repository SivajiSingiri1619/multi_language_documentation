"use client";

import { toggleTheme } from "./ThemeProvider";

type ThemeToggleProps = {
  label: string;
};

export default function ThemeToggle({ label }: ThemeToggleProps) {
  return (
    <button
      type="button"
      data-testid="theme-toggle"
      onClick={() => toggleTheme()}
      className="rounded-md border border-slate-300 px-3 py-1 text-sm dark:border-slate-700"
      aria-label={label}
    >
      {label}
    </button>
  );
}
