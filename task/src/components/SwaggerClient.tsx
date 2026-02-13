"use client";

import { useEffect, useState } from "react";
import SwaggerUI from "swagger-ui-react";
import "swagger-ui-react/swagger-ui.css";

type SwaggerSpec = Record<string, unknown>;

export default function SwaggerClient() {
  const [spec, setSpec] = useState<SwaggerSpec | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadSpec = async () => {
      try {
        const response = await fetch("/openapi.json");
        if (!response.ok) {
          throw new Error("Failed to load OpenAPI spec");
        }
        const data = (await response.json()) as SwaggerSpec;
        setSpec(data);
      } catch (err) {
        setError((err as Error).message);
      }
    };

    loadSpec();
  }, []);

  if (error) {
    return (
      <div className="rounded-md border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
        {error}
      </div>
    );
  }

  if (!spec) {
    return <div className="text-sm text-slate-500">Loading API reference…</div>;
  }

  return <SwaggerUI spec={spec} />;
}
