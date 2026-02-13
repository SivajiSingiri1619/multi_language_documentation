"use client";

import { useState } from "react";

type CodeBlockProps = {
  code: string;
  language?: string;
};

export default function CodeBlock({ code, language }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div data-testid="code-block" className="relative rounded-md border border-slate-200 bg-slate-950 p-4 text-slate-100 dark:border-slate-800">
      <div className="absolute right-2 top-2 flex items-center gap-2">
        {language ? <span className="text-xs text-slate-400">{language}</span> : null}
        <button
          type="button"
          data-testid="copy-code-button"
          onClick={handleCopy}
          className="rounded-md border border-slate-600 px-2 py-1 text-xs text-slate-200"
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto text-sm">
        <code>{code}</code>
      </pre>
    </div>
  );
}
