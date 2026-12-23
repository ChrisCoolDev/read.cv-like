import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default function WritingRedirectPage() {
  redirect("/blog");
}
