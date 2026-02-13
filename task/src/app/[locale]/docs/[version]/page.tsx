import { redirect } from "next/navigation";

export default async function VersionIndex({
  params,
}: {
  params: Promise<{ locale: string; version: string }>;
}) {
  const resolvedParams = await params;
  redirect(`/${resolvedParams.locale}/docs/${resolvedParams.version}/introduction`);
}
