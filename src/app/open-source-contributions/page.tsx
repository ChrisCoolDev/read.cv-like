import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import {
  getCmsProfile,
  getContributionGroups,
  getHeaderSocials,
} from "@/lib/notion";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Open Source Contributions",
  description:
    "Open source contributions by Christian Ludovic Talekeufouet.",
  alternates: { canonical: "/open-source-contributions" },
};

export default async function OpenSourceContributionsPage() {
  const profile = await getCmsProfile();
  const socials = getHeaderSocials(profile);
  const contributionGroups = getContributionGroups(profile);

  return (
    <>
      <SiteHeader
        name={profile.name}
        role={profile.role}
        socials={socials}
      />

      <main className="page-shell">
        <section className="mb-12" aria-labelledby="overview-heading">
          <h1
            id="overview-heading"
            className="mb-4 text-[0.95rem] font-medium text-[#252525]"
          >
            Overview
          </h1>
          <p className="text-[0.82rem] leading-[1.7] text-[#252525]">
            Contributing to open source has been an important part of my
            development journey. Here is a collection of my contributions across
            various projects, from bug fixes to feature implementations.
          </p>
        </section>

        <section className="mb-12" aria-labelledby="contributions-heading">
          <h2
            id="contributions-heading"
            className="mb-6 text-[1.05rem] font-medium text-[#252525]"
          >
            Recent Contributions
          </h2>

          {contributionGroups.length > 0 ? (
            <div className="space-y-8">
              {contributionGroups.map((group) => (
                <div key={group.projectName}>
                  <h3 className="mb-2.5 text-[0.84rem] font-medium text-[#f94e19]">
                    {group.projectName}
                  </h3>
                  {group.description && (
                    <p className="mb-3.5 text-[0.82rem] leading-[1.65] text-[#252525]">
                      {group.description}
                    </p>
                  )}
                  {group.items.length > 0 && (
                    <ul className="space-y-2.5 text-[0.82rem] leading-[1.65]">
                      {group.items.map((item) => (
                        <li key={item.id}>
                          <a
                            href={item.url}
                            className="text-[#2563eb] hover:underline"
                            target="_blank"
                            rel="noreferrer"
                          >
                            {item.title}
                          </a>
                          {item.description ? ` - ${item.description}` : ""}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-[0.82rem] text-[#5c5c5c]">
              No open source contributions have been added in the CMS yet.
            </p>
          )}
        </section>
      </main>
    </>
  );
}
