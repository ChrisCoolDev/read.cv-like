import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { getCmsProfile, getHeaderSocials } from "@/lib/notion";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About",
  description: "Background, experience, and education of Christian Ludovic Talekeufouet.",
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  const profile = await getCmsProfile();
  const socials = getHeaderSocials(profile);
  const experience = [
    ...profile.sections.workExperience,
    ...profile.sections.freelance,
  ];

  const findContact = (key: string) =>
    profile.sections.contact.find((c) =>
      c.platform.toLowerCase().includes(key)
    );
  const github = findContact("github")?.url || "https://github.com/ChrisCoolDev";
  const linkedin =
    findContact("linkedin")?.url || "https://www.linkedin.com/in/worldbychris/";
  const x = findContact("x")?.url || "https://x.com/iamChrisLudovic";

  return (
    <>
      <SiteHeader
        name={profile.name}
        role={profile.role}
        socials={socials}
      />

      <main id="about" className="page-shell">
        <article className="markdown-content about-content">
          <p>{profile.about}</p>

          <p>
            I&apos;m currently completing a B.Sc. in Software Engineering in
            Turkey and work remotely across product engineering, backend APIs,
            and interface design. You can also view my{" "}
            <a
              href="/CV_Christian_Ludovic_Talekeufouet_En.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              resume (PDF)
            </a>
            .
          </p>

          {experience.length > 0 && (
            <>
              <h2>Experience</h2>
              <ul>
                {experience.map((item) => (
                  <li key={item.id}>
                    <strong>
                      {item.organization
                        ? `${item.title} at ${item.organization}`
                        : item.title}
                    </strong>{" "}
                    <span className="text-[#5c5c5c]">({item.duration})</span>
                    {item.description && (
                      <span className="block text-[#5c5c5c]">
                        {item.description}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </>
          )}

          {profile.sections.education.length > 0 && (
            <>
              <h2>Education</h2>
              <ul>
                {profile.sections.education.map((item) => (
                  <li key={item.id}>
                    <strong>{item.title}</strong>
                    {item.organization && ` — ${item.organization}`}
                    {(item.location || item.duration) && (
                      <span className="text-[#5c5c5c]">
                        {" "}
                        ({[item.location, item.duration].filter(Boolean).join(", ")})
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </>
          )}

          <h2>Work and collaboration</h2>
          <p>
            I&apos;m open to engineering roles, technical collaborations, and
            thoughtful product work. Connect with me on{" "}
            <a href={linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            , follow my work on{" "}
            <a href={github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            , find me on{" "}
            <a href={x} target="_blank" rel="noreferrer">
              X
            </a>
            , or <Link href="/contact">send me a message</Link>.
          </p>
        </article>
      </main>
    </>
  );
}
