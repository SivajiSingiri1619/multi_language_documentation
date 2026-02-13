"use client";

import { useEffect, useState } from "react";
import type { DocHeading } from "@/lib/docs";

type TableOfContentsProps = {
  headings: DocHeading[];
  label: string;
};

export default function TableOfContents({ headings, label }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "0px 0px -70% 0px" }
    );

    headings.forEach((heading) => {
      const element = document.getElementById(heading.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [headings]);

  return (
    <div data-testid="table-of-contents" className="space-y-2">
      <p className="text-xs font-semibold uppercase text-slate-500">{label}</p>
      <ul className="space-y-1 text-sm">
        {headings.map((heading) => (
          <li
            key={heading.id}
            style={{ marginLeft: `${Math.max(0, heading.level - 2) * 12}px` }}
          >
            <a
              href={`#${heading.id}`}
              data-testid={`toc-link-${heading.id}`}
              data-active={activeId === heading.id ? "true" : "false"}
              className={`block text-xs hover:text-slate-900 dark:hover:text-white ${
                activeId === heading.id ? "font-semibold text-slate-900 dark:text-white" : "text-slate-500"
              }`}
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
