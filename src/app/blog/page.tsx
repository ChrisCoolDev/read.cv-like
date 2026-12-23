import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import {
  getCmsPosts,
  getCmsProfile,
  getHeaderSocials,
} from "@/lib/notion";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Blog",
  description: "Writing about software, systems, and products I am building.",
  alternates: { canonical: "/blog" },
};

const DATE_FORMATTER = new Intl.DateTimeFormat("en-US", { dateStyle: "long" });

function formatDate(dateString: string): string {
  const parsed = new Date(`${dateString}T12:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return dateString;
  return DATE_FORMATTER.format(parsed);
}

export default async function BlogPage() {
  const [profile, posts] = await Promise.all([
    getCmsProfile(),
    getCmsPosts(),
  ]);
  const socials = getHeaderSocials(profile);

  const sortedPosts = [...posts].sort((a, b) => {
    const da = new Date(`${a.date}T12:00:00Z`).getTime() || 0;
    const db = new Date(`${b.date}T12:00:00Z`).getTime() || 0;
    return db - da;
  });

  return (
    <>
      <SiteHeader
        name={profile.name}
        role={profile.role}
        socials={socials}
      />

      <main className="page-shell">
        <section className="projects" id="blog" aria-labelledby="blog-title">
          <h1 id="blog-title">Blog</h1>
          <p className="projects-intro">
            Writing about software, systems, and products I am building.
          </p>

          {sortedPosts.length > 0 ? (
            <ul>
              {sortedPosts.map((post) => (
                <li key={post.slug}>
                  <Link href={`/blog/${post.slug}`} className="entry-link">
                    <div className="entry-head">
                      <span className="project-name">{post.title}</span>
                      <time dateTime={post.date} className="entry-date">
                        {formatDate(post.date)}
                      </time>
                    </div>
                    {(post.subtitle || post.excerpt) && (
                      <span className="project-description">
                        {post.subtitle || post.excerpt}
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="projects-empty">No published posts yet.</p>
          )}

          <a className="more-projects" href="/rss.xml">
            RSS feed <span aria-hidden="true">→</span>
          </a>
        </section>
      </main>
    </>
  );
}
