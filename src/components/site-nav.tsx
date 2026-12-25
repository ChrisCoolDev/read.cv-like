"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const NAV_ITEMS = [
  { title: "Home", path: "/", external: false },
  { title: "Projects", path: "/projects", external: false },
  { title: "Contributions", path: "/open-source-contributions", external: false },
  { title: "Interviews", path: "/interviews", external: false },
  { title: "About", path: "/about", external: false },
  { title: "Blog", path: "/blog", external: false },
  {
    title: "Resume",
    path: "/CV_Christian_Ludovic_Talekeufouet_En.pdf",
    external: true,
  },
  { title: "Contact", path: "/contact", external: false },
];

export function SiteNav() {
  const pathname = usePathname() || "/";
  const detailsRef = useRef<HTMLDetailsElement>(null);

  const isActive = (path: string) =>
    pathname === path || (path !== "/" && pathname.startsWith(`${path}/`));

  useEffect(() => {
    const onDocClick = (event: MouseEvent) => {
      const el = detailsRef.current;
      if (!el?.open || !(event.target instanceof Node)) return;
      if (!el.contains(event.target) || event.target instanceof HTMLAnchorElement) {
        el.removeAttribute("open");
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      const el = detailsRef.current;
      if (event.key !== "Escape" || !el?.open) return;
      el.removeAttribute("open");
      el.querySelector("summary")?.focus();
    };
    document.addEventListener("click", onDocClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("click", onDocClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const renderItem = (item: (typeof NAV_ITEMS)[number]) => {
    if (item.external) {
      return (
        <a
          key={item.path}
          href={item.path}
          target="_blank"
          rel="noopener noreferrer"
        >
          {item.title}
        </a>
      );
    }
    return (
      <Link
        key={item.path}
        href={item.path}
        aria-current={isActive(item.path) ? "page" : undefined}
      >
        {item.title}
      </Link>
    );
  };

  return (
    <>
      <details ref={detailsRef} className="mobile-navigation">
        <summary aria-label="Navigation menu">
          <span />
          <span />
          <span />
        </summary>
        <nav aria-label="Primary navigation">{NAV_ITEMS.map(renderItem)}</nav>
      </details>

      <nav className="desktop-navigation" aria-label="Primary navigation">
        {NAV_ITEMS.map(renderItem)}
      </nav>
    </>
  );
}
