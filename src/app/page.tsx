import Link from "next/link";
import { ProjectsSection } from "@/components/projects-section";
import { SiteHeader } from "@/components/site-header";
import {
  getCmsProfile,
  getHeaderSocials,
  getProjectsList,
} from "@/lib/notion";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const profile = await getCmsProfile();
  const socials = getHeaderSocials(profile);
  const allProjects = getProjectsList(profile);
  const featuredProjects = allProjects.slice(0, 5);

  const firstName = profile.name.split(" ")[0] || "Christian";
  const findContact = (key: string) =>
    profile.sections.contact.find((c) =>
      c.platform.toLowerCase().includes(key)
    );
  const github = findContact("github")?.url || "https://github.com/ChrisCoolDev";
  const linkedin =
    findContact("linkedin")?.url || "https://www.linkedin.com/in/worldbychris/";
  const x = findContact("x")?.url || "https://x.com/iamChrisLudovic";

  const sentences = (profile.about || "")
    .replace(/\s+/g, " ")
    .trim()
    .split(/(?<=[.!?])\s+/)
    .filter(Boolean);

  return (
    <>
      <SiteHeader
        name={profile.name}
        role={profile.role}
        socials={socials}
      />

      <main className="page-shell">
        <section className="about-intro" aria-label="Introduction">
          <article className="intro-prose">
            <p>
              Hi, I&apos;m {firstName}, a full-stack product engineer who designs
              and builds software end to end.
            </p>
            {sentences[0] && <p>{sentences[0]}</p>}
            {sentences[1] && <p>{sentences[1]}</p>}
            {sentences[2] && <p>{sentences[2]}</p>}
            <p>
              Outside work, I write notes about systems and products I am
              building. Read{" "}
              <Link href="/about">more about me</Link>, explore my{" "}
              <Link href="/blog">blog</Link>, or find me on{" "}
              <a href={github} target="_blank" rel="noreferrer">
                GitHub
              </a>
              ,{" "}
              <a href={linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              , and{" "}
              <a href={x} target="_blank" rel="noreferrer">
                X
              </a>
              . I&apos;m open to thoughtful engineering work and collaborations,
              so you can also <Link href="/contact">send me a message</Link>.
            </p>
          </article>
        </section>

        <ProjectsSection projects={featuredProjects} moreHref="/projects" />
      </main>
    </>
  );
}
