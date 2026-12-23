import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { getCmsProfile, getHeaderSocials } from "@/lib/notion";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Find Christian Ludovic Talekeufouet online and get in touch for work, collaboration, or direct messages.",
  alternates: { canonical: "/contact" },
};

function describeContact(platform: string): string {
  const key = platform.toLowerCase();
  if (key.includes("github")) {
    return "Selected code, open-source work, and technical experiments.";
  }
  if (key.includes("linkedin")) {
    return "Professional background, experience, and work updates.";
  }
  if (key.includes("mail")) {
    return "The best option for work, collaboration, and direct messages.";
  }
  if (key.includes("twitter") || key === "x") {
    return "Short notes, technical links, and occasional updates.";
  }
  return "Find me here online.";
}

export default async function ContactPage() {
  const profile = await getCmsProfile();
  const socials = getHeaderSocials(profile);
  const links = profile.sections.contact.filter((item) => !item.hidden);

  return (
    <>
      <SiteHeader
        name={profile.name}
        role={profile.role}
        socials={socials}
      />

      <main className="page-shell">
        <article>
          <p className="text-[0.82rem] leading-[1.7] text-[#252525]">
            Here are the best ways to reach me for work, collaboration, or
            direct conversation.
          </p>
        </article>

        <section id="reach" className="mt-6">
          <h1 className="my-4 text-[0.85rem] font-normal text-[#252525]">
            Find Me Online
          </h1>
          <ul className="space-y-2.5 text-[0.82rem] leading-[1.7]">
            {links.map((item) => {
              const isMail = item.url.startsWith("mailto:");
              return (
                <li key={item.id}>
                  <a
                    href={item.url}
                    target={isMail ? undefined : "_blank"}
                    rel={isMail ? undefined : "noreferrer"}
                    className="text-[#f94e19] underline decoration-[#f94e19] underline-offset-2 transition-opacity hover:opacity-80"
                  >
                    {item.platform}
                  </a>
                  <span className="text-[#252525]">
                    : {describeContact(item.platform)}
                  </span>
                </li>
              );
            })}
          </ul>
        </section>
      </main>
    </>
  );
}
