"use client";

import Link from "next/link";
import { useState } from "react";

type SidebarItem = {
  title: string;
  href: string;
  slug: string;
};

type SidebarProps = {
  items: SidebarItem[];
};

export default function Sidebar({ items }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      data-testid="sidebar"
      className={`h-full border-r border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950 ${
        collapsed ? "w-16" : "w-64"
      }`}
    >
      <button
        type="button"
        className="mb-4 rounded-md border border-slate-300 px-2 py-1 text-xs dark:border-slate-700"
        onClick={() => setCollapsed((prev) => !prev)}
      >
        {collapsed ? ">" : "<"}
      </button>
      <nav className="space-y-2">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            data-testid={`sidebar-nav-link-${item.slug}`}
            className="block rounded-md px-2 py-1 text-sm hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {collapsed ? item.title.charAt(0) : item.title}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
