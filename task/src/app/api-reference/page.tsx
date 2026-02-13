"use client";

import SwaggerClient from "@/components/SwaggerClient";

export default function ApiReferencePage() {
  return (
    <div className="min-h-screen bg-white px-6 py-8 dark:bg-slate-950">
      <h1 className="mb-6 text-3xl font-bold">API Reference</h1>
      <SwaggerClient />
    </div>
  );
}
