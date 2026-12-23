/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

interface CalloutProps {
  title?: string;
  children: React.ReactNode;
}

export function Callout({ title, children }: CalloutProps) {
  return (
    <aside className="my-5 border-l-2 border-[#d7d4ce] pl-4 text-[0.8rem] leading-[1.65] text-[#5c5c5c]">
      {title && <p className="mb-1 font-semibold text-[#252525]">{title}</p>}
      <div>{children}</div>
    </aside>
  );
}

function MdxLink({
  href = "",
  children,
  ...props
}: ComponentPropsWithoutRef<"a">) {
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
}

function MdxImage({ src, alt, ...props }: ComponentPropsWithoutRef<"img">) {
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
}

function MdxH1({ children, ...props }: ComponentPropsWithoutRef<"h2">) {
  return <h2 {...props}>{children}</h2>;
}

export const mdxComponents = {
  a: MdxLink,
  img: MdxImage,
  h1: MdxH1,
  Callout,
};
