import { NextResponse } from "next/server";
import { getAllDocs, markdownToText } from "@/lib/docs";

export async function GET() {
  const docs = await getAllDocs();
  const payload = await Promise.all(
    docs.map(async (doc) => {
      const content = await markdownToText(doc.content);
      return {
        id: `${doc.locale}-${doc.version}-${doc.slug.join("/")}`,
        title: doc.title,
        content,
        href: `/${doc.locale}/docs/${doc.version}/${doc.slug.join("/")}`,
      };
    })
  );

  return NextResponse.json(payload);
}
