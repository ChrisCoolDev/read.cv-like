import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import { getCmsProfile } from "@/lib/notion";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const profile = await getCmsProfile();
  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ||
    profile.site.url ||
    "https://portfolio.lchris.xyz"
  ).replace(/\/+$/, "");

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: `${profile.name} | Full-stack product engineer`,
      template: `%s | ${profile.name}`,
    },
    description: profile.site.description,
    alternates: {
      canonical: "/",
      types: {
        "application/rss+xml": [
          {
            url: "/rss.xml",
            title: profile.site.rssTitle,
          },
        ],
      },
    },
    openGraph: {
      type: "website",
      url: siteUrl,
      siteName: profile.name,
      title: `${profile.name} | Full-stack product engineer`,
      description: profile.site.description,
    },
  };
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={jetbrainsMono.variable}>
      <body className="editorial-page">{children}</body>
    </html>
  );
}
