/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type { Components } from "react-markdown";

interface CalloutProps {
  title?: string;
  children: React.ReactNode;
}

export function Callout({ title, children }: CalloutProps) {
  return (
    <aside className="my-5 border-l-2 border-[#d7d4ce] pl-4 text-[0.8rem] leading-[1.65] text-[#5c5c5c]">
      {title && <p className="mb-1 font-medium text-[#252525]">{title}</p>}
      <div>{children}</div>
    </aside>
  );
}

export const markdownComponents: Components = {
  a: ({ node: _node, href = "", children, ...props }) => {
    void _node;
    const isInternal = href.startsWith("/") || href.startsWith("#");
    if (isInternal) {
      return (
        <Link href={href} {...props}>
          {children}
        </Link>
      );
    }
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
        {children}
      </a>
    );
  },
  img: ({ node: _node, src, alt, ...props }) => {
    void _node;
    if (typeof src !== "string" || !src) {
      return null;
    }
    return (
      <figure className="my-6">
        <img
          src={src}
          alt={alt || ""}
          loading="lazy"
          className="w-full border border-[#d7d4ce] object-cover"
          {...props}
        />
        {alt && (
          <figcaption className="mt-2 text-center text-[0.72rem] text-[#5c5c5c]">
            {alt}
          </figcaption>
        )}
      </figure>
    );
  },
  h1: ({ node: _node, children, ...props }) => {
    void _node;
    return <h2 {...props}>{children}</h2>;
  },
};
