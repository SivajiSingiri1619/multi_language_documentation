"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import CodeBlock from "./CodeBlock";

export default function MarkdownRenderer({ content }: { content: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      rehypePlugins={[rehypeSlug]}
      components={{
        code({ className, children, ...props }) {
          const isInline = Boolean((props as { inline?: boolean }).inline);
          if (isInline) {
            return (
              <code className="rounded bg-slate-100 px-1 py-0.5 text-xs dark:bg-slate-800">
                {children}
              </code>
            );
          }
          const language = className?.replace("language-", "");
          const code = String(children).replace(/\n$/, "");
          return <CodeBlock code={code} language={language} />;
        },
        pre({ children }) {
          return <>{children}</>;
        },
      }}
    >
      {content}
    </ReactMarkdown>
  );
}
