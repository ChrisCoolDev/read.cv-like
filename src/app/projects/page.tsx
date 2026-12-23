import type { Metadata } from "next";
import { ProjectsSection } from "@/components/projects-section";
import { SiteHeader } from "@/components/site-header";
import {
  getCmsProfile,
  getHeaderSocials,
  getProjectsList,
} from "@/lib/notion";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Projects",
  description: "Projects and open-source work by Christian Ludovic Talekeufouet.",
  alternates: { canonical: "/projects" },
};

export default async function ProjectsPage() {
  const profile = await getCmsProfile();
  const socials = getHeaderSocials(profile);
  const projects = getProjectsList(profile);

  return (
    <>
      <SiteHeader
        name={profile.name}
        role={profile.role}
        socials={socials}
      />

      <main className="page-shell">
        <ProjectsSection
          projects={projects}
          headingLevel="h1"
          intro="Things I've built and worked on. Select a project to read more."
        />
      </main>
    </>
  );
}
