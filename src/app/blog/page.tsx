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

interface BlogPageProps {
  searchParams: Promise<{ sort?: string; page?: string }>;
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const params = await searchParams;
  const [profile, posts] = await Promise.all([
    getCmsProfile(),
    getCmsPosts(),
  ]);
  const socials = getHeaderSocials(profile);

  const sort = params.sort === "oldest" ? "oldest" : "latest";
  const pageSize = 5;
  const requestedPage = Number(params.page || "1");

  const sortedPosts = [...posts].sort((a, b) => {
    const da = new Date(`${a.date}T12:00:00Z`).getTime() || 0;
    const db = new Date(`${b.date}T12:00:00Z`).getTime() || 0;
    return sort === "oldest" ? da - db : db - da;
  });

  const totalPages = Math.max(1, Math.ceil(sortedPosts.length / pageSize));
  const currentPage = Math.min(
    Math.max(Number.isNaN(requestedPage) ? 1 : requestedPage, 1),
    totalPages
  );
  const paginatedPosts = sortedPosts.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );
  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  const getPageHref = (page: number) => {
    const q = new URLSearchParams();
    if (sort !== "latest") q.set("sort", sort);
    if (page > 1) q.set("page", String(page));
    const qs = q.toString();
    return qs ? `/blog?${qs}` : "/blog";
  };

  return (
    <>
      <SiteHeader
        name={profile.name}
        role={profile.role}
        socials={socials}
      />

      <main className="page-shell">
        <header className="mb-10 sm:mb-12">
          <h1 className="m-0 text-lg font-normal leading-tight tracking-[-0.02em] text-[#252525]">
            Blog
          </h1>
          <p className="mt-2 max-w-xl text-xs leading-6 text-[#5c5c5c] sm:text-[0.82rem]">
            Writing about software, systems, and products I am building.
          </p>
        </header>

        <section aria-labelledby="posts-heading">
          <h2 id="posts-heading" className="sr-only">
            Posts
          </h2>

          <form
            method="get"
            className="mb-8 grid grid-cols-[1fr_auto] items-end gap-3 sm:flex sm:items-center"
          >
            <label
              htmlFor="sort"
              className="col-span-2 text-xs text-[#5c5c5c] sm:col-auto"
            >
              Sort posts
            </label>
            <select
              id="sort"
              name="sort"
              defaultValue={sort}
              className="min-h-11 rounded-md border border-[#d7d4ce] bg-[#fbfaf7] px-3 text-xs text-[#252525] outline-none focus:border-[#f94e19] sm:min-h-9"
            >
              <option value="latest">Latest first</option>
              <option value="oldest">Oldest first</option>
            </select>
            <button
              type="submit"
              className="min-h-11 cursor-pointer rounded-md border border-[#d7d4ce] bg-transparent px-4 text-xs font-medium text-[#252525] transition-colors duration-150 hover:border-[#5c5c5c] hover:text-[#f94e19] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f94e19] sm:min-h-9"
            >
              Apply
            </button>
          </form>

          {paginatedPosts.length > 0 ? (
            <div className="border-y border-[#d7d4ce]">
              {paginatedPosts.map((post) => (
                <article
                  key={post.slug}
                  className="border-b border-[#d7d4ce] py-6 last:border-b-0 sm:py-7"
                >
                  <h3 className="m-0 text-sm font-normal leading-6 sm:text-[0.95rem]">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="text-[#252525] underline decoration-transparent underline-offset-4 transition-colors duration-150 hover:text-[#f94e19] hover:decoration-current focus-visible:text-[#f94e19] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f94e19]"
                    >
                      {post.title}
                    </Link>
                  </h3>
                  {(post.subtitle || post.excerpt) && (
                    <p className="mt-2 max-w-2xl text-[0.8rem] leading-6 text-[#5c5c5c]">
                      {post.subtitle || post.excerpt}
                    </p>
                  )}
                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#5c5c5c]">
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                    <span>{post.readingTime}</span>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="border-y border-[#d7d4ce] py-10 text-xs text-[#5c5c5c]">
              No published posts yet.
            </p>
          )}

          {totalPages > 1 && (
            <nav
              aria-label="Pagination"
              className="mt-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#d7d4ce] pb-8 text-xs text-[#5c5c5c]"
            >
              <span>
                Page {currentPage} of {totalPages}
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                {currentPage > 1 ? (
                  <Link
                    href={getPageHref(currentPage - 1)}
                    className="px-2 py-1 text-[#252525] hover:text-[#f94e19]"
                  >
                    ← Previous
                  </Link>
                ) : (
                  <span className="px-2 py-1 text-[#686868]">← Previous</span>
                )}

                {pageNumbers.map((page) => (
                  <Link
                    key={page}
                    href={getPageHref(page)}
                    aria-current={page === currentPage ? "page" : undefined}
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-md transition-colors ${
                      page === currentPage
                        ? "bg-[#f94e19] font-medium text-white"
                        : "text-[#252525] hover:bg-[#f1efe9]"
                    }`}
                  >
                    {page}
                  </Link>
                ))}

                {currentPage < totalPages ? (
                  <Link
                    href={getPageHref(currentPage + 1)}
                    className="px-2 py-1 text-[#252525] hover:text-[#f94e19]"
                  >
                    Next →
                  </Link>
                ) : (
                  <span className="px-2 py-1 text-[#686868]">Next →</span>
                )}
              </div>
            </nav>
          )}

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 text-xs text-[#5c5c5c]">
            <span>Notes on software, systems, and ongoing work.</span>
            <a
              href="/rss.xml"
              className="underline decoration-[#d7d4ce] underline-offset-4 transition-colors hover:text-[#f94e19] hover:decoration-[#f94e19]"
            >
              RSS
            </a>
          </div>
        </section>
      </main>
    </>
  );
}
