import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function WritingPostRedirectPage({
  params,
}: PageProps<"/writing/[slug]">) {
  const { slug } = await params;
  redirect(`/blog/${slug}`);
}
