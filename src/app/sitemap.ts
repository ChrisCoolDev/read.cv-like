import type { MetadataRoute } from "next";
import { getCmsPosts, getCmsProfile } from "@/lib/notion";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [profile, posts] = await Promise.all([
    getCmsProfile(),
    getCmsPosts(),
  ]);
  const baseUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ||
    profile.site.url ||
    "https://portfolio.lchris.xyz"
  ).replace(/\/+$/, "");

  return [
    { url: baseUrl, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/projects`, changeFrequency: "weekly", priority: 0.9 },
    {
      url: `${baseUrl}/open-source-contributions`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    { url: `${baseUrl}/interviews`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/blog`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/contact`, changeFrequency: "monthly", priority: 0.7 },
    ...posts.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: new Date(`${post.date}T12:00:00Z`),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
