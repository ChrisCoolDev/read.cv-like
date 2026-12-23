import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { mdxComponents } from "@/components/mdx-components";
import { SiteHeader } from "@/components/site-header";
import {
  getCmsPostBySlug,
  getCmsProfile,
  getHeaderSocials,
} from "@/lib/notion";

export const dynamic = "force-dynamic";

const DATE_FORMATTER = new Intl.DateTimeFormat("en-US", { dateStyle: "long" });

function formatDate(dateString: string): string {
  const parsed = new Date(`${dateString}T12:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return dateString;
  return DATE_FORMATTER.format(parsed);
}

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = await getCmsPostBySlug(slug);
  if (!post) return { title: "Post not found" };
  return {
    title: post.title,
    description: post.subtitle || post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.subtitle || post.excerpt,
      publishedTime: post.date,
    },
  };
}

export default async function BlogPostPage({
  params,
}: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const [post, profile] = await Promise.all([
    getCmsPostBySlug(slug),
    getCmsProfile(),
  ]);

  if (!post) {
    notFound();
  }

  const socials = getHeaderSocials(profile);

  return (
    <>
      <SiteHeader
        name={profile.name}
        role={profile.role}
        socials={socials}
      />

      <main className="page-shell">
        <article>
          <div className="mb-8 text-xs text-[#5c5c5c]">
            <Link
              href="/blog"
              className="underline decoration-[#d7d4ce] underline-offset-4 transition-colors hover:text-[#f94e19] hover:decoration-[#f94e19]"
            >
              ← Blog
            </Link>
          </div>

          <header className="mb-8 border-b border-[#d7d4ce] pb-6">
            <h1 className="text-[1.25rem] font-semibold leading-[1.35] tracking-[-0.02em] text-[#252525]">
              {post.title}
            </h1>
            {post.subtitle && (
              <p className="mt-2 text-[0.85rem] leading-[1.6] text-[#5c5c5c]">
                {post.subtitle}
              </p>
            )}
            <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-[#5c5c5c]">
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span>·</span>
              <span>{post.readingTime}</span>
            </div>
          </header>

          <div className="markdown-content">
            <MDXRemote
              source={post.content}
              components={mdxComponents}
              options={{
                mdxOptions: {
                  remarkPlugins: [remarkGfm],
                  rehypePlugins: [rehypeSlug],
                },
              }}
            />
          </div>

          <footer className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-[#d7d4ce] pt-6 text-xs text-[#5c5c5c]">
            <Link
              href="/blog"
              className="underline decoration-[#d7d4ce] underline-offset-4 transition-colors hover:text-[#f94e19] hover:decoration-[#f94e19]"
            >
              ← Back to blog
            </Link>
            <a
              href="/rss.xml"
              className="underline decoration-[#d7d4ce] underline-offset-4 transition-colors hover:text-[#f94e19] hover:decoration-[#f94e19]"
            >
              RSS
            </a>
          </footer>
        </article>
      </main>
    </>
  );
}
