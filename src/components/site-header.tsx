import Link from "next/link";
import { SiteNav } from "@/components/site-nav";
import type { HeaderSocial } from "@/lib/types";

interface SiteHeaderProps {
  name: string;
  role: string;
  socials: HeaderSocial[];
}

function SocialIcon({ kind }: { kind: HeaderSocial["kind"] }) {
  if (kind === "github") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 .7a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2.24c-3.22.7-3.9-1.37-3.9-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.17.08 1.78 1.2 1.78 1.2 1.04 1.77 2.72 1.26 3.38.96.1-.75.4-1.26.74-1.55-2.57-.3-5.27-1.29-5.27-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.16 1.18A11 11 0 0 1 12 6.1c.98 0 1.95.13 2.87.39 2.19-1.49 3.16-1.18 3.16-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.71 5.39-5.29 5.68.42.36.79 1.06.79 2.14v3.28c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .7Z" />
      </svg>
    );
  }
  if (kind === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5.3 7.7H1.7V22h3.6V7.7ZM3.5 2A2.1 2.1 0 1 0 3.5 6.2 2.1 2.1 0 0 0 3.5 2ZM22.3 13.8c0-4.3-2.3-6.3-5.4-6.3-2.5 0-3.6 1.4-4.2 2.3V7.7H9.1V22h3.6v-7.1c0-1.9.4-3.7 2.7-3.7 2.3 0 2.3 2.1 2.3 3.8v7h3.6l1-8.2Z" />
      </svg>
    );
  }
  if (kind === "x") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M18.9 2h3.7l-8 9.2L24 22h-7.4l-5.8-7.6L4.2 22H.5l8.6-9.8L0 2h7.6l5.2 6.9L18.9 2Zm-1.3 18.1h2L6.5 3.8H4.4l13.2 16.3Z" />
      </svg>
    );
  }
  if (kind === "email") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M2 4.5h20v15H2v-15Zm2 2v.3l8 5.3 8-5.3v-.3H4Zm16 11v-8.3l-8 5.3-8-5.3v8.3h16Z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M10.6 13.4a1 1 0 0 1 0-1.4l3.5-3.5a3 3 0 0 1 4.2 4.2l-2.1 2.1a3 3 0 0 1-4.2 0 1 1 0 0 0-1.4 1.4 5 5 0 0 0 7 0l2.1-2.1a5 5 0 0 0-7-7l-3.5 3.5a1 1 0 0 0 1.4 1.4Zm2.8-2.8a1 1 0 0 1 0 1.4l-3.5 3.5a3 3 0 1 1-4.2-4.2l2.1-2.1a3 3 0 0 1 4.2 0 1 1 0 1 0 1.4-1.4 5 5 0 0 0-7 0l-2.1 2.1a5 5 0 0 0 7 7l3.5-3.5a1 1 0 0 0-1.4-1.4Z" />
    </svg>
  );
}

export function SiteHeader({ name, role, socials }: SiteHeaderProps) {
  const shortRole = (role.split("|")[0] || "Full-stack product engineer").trim();

  return (
    <div className="site-header">
      <header>
        <div className="identity">
          <Link href="/" className="avatar-ring" aria-label={`${name}, home`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/avatar-dither.png"
              alt={name}
              width={54}
              height={54}
              fetchPriority="high"
            />
          </Link>
          <div className="identity-details">
            <Link href="/" aria-label={`${name}, home`}>
              <strong>{name}</strong>
              <small>{shortRole}</small>
            </Link>
            {socials.length > 0 && (
              <div className="social-links" aria-label="Social links">
                {socials.map((item) => (
                  <a
                    key={item.id}
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={item.title}
                    title={item.title}
                  >
                    <SocialIcon kind={item.kind} />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="header-actions">
          <SiteNav />
        </div>
      </header>
    </div>
  );
}
