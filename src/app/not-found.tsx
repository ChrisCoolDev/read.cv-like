import Link from "next/link";

export default function NotFound() {
  return (
    <main className="page-shell pt-24">
      <p className="text-xs text-[#f94e19]">404</p>
      <h1 className="mt-2 text-lg font-semibold text-[#252525]">
        Page not found
      </h1>
      <p className="mt-2 text-[0.82rem] leading-[1.6] text-[#5c5c5c]">
        This page may have been moved or unpublished.
      </p>
      <div className="mt-6 flex items-center gap-4 text-[0.82rem]">
        <Link
          href="/"
          className="text-[#252525] underline decoration-[#d7d4ce] underline-offset-4 hover:text-[#f94e19] hover:decoration-[#f94e19]"
        >
          ← Back home
        </Link>
        <Link
          href="/blog"
          className="text-[#5c5c5c] underline decoration-[#d7d4ce] underline-offset-4 hover:text-[#f94e19] hover:decoration-[#f94e19]"
        >
          Blog
        </Link>
      </div>
    </main>
  );
}
