"use client";

import { useEffect, useMemo, useState } from "react";
import { Index } from "flexsearch";
import Link from "next/link";

export type SearchDoc = {
  id: string;
  title: string;
  content: string;
  href: string;
};

type SearchProps = {
  placeholder: string;
  noResultsLabel: string;
};

export default function Search({ placeholder, noResultsLabel }: SearchProps) {
  const [query, setQuery] = useState("");
  const [docs, setDocs] = useState<SearchDoc[]>([]);
  const [results, setResults] = useState<SearchDoc[]>([]);

  const index = useMemo(() => new Index({ tokenize: "forward" }), []);

  useEffect(() => {
    const load = async () => {
      const response = await fetch("/api/search-index");
      const data = (await response.json()) as SearchDoc[];
      setDocs(data);
      data.forEach((doc) => index.add(doc.id, `${doc.title} ${doc.content}`));
    };

    load();
  }, [index]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const ids = (index.search(query) as Array<string | number>).map((id) =>
      String(id)
    );
    const matched = docs.filter((doc) => ids.includes(doc.id));
    setResults(matched);
  }, [docs, index, query]);

  return (
    <div className="space-y-2">
      <input
        data-testid="search-input"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder={placeholder}
        className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
      />
      {query.trim().length > 0 && results.length === 0 ? (
        <div data-testid="search-no-results" className="text-xs text-slate-500">
          {noResultsLabel}
        </div>
      ) : null}
      {results.length > 0 ? (
        <div data-testid="search-results" className="space-y-2">
          {results.map((doc) => (
            <Link
              key={doc.id}
              href={doc.href}
              className="block rounded-md border border-slate-200 px-3 py-2 text-xs hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800"
            >
              <strong className="block text-sm">{doc.title}</strong>
              <span className="line-clamp-2 text-xs text-slate-500">
                {doc.content}
              </span>
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
}
