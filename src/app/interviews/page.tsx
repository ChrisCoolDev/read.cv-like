import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import {
  getCmsProfile,
  getHeaderSocials,
  getInterviews,
} from "@/lib/notion";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Interviews",
  description:
    "Conversations and interviews co-hosted on Database Story.",
  alternates: { canonical: "/interviews" },
};

export default async function InterviewsPage() {
  const profile = await getCmsProfile();
  const socials = getHeaderSocials(profile);
  const interviews = getInterviews(profile);

  return (
    <>
      <SiteHeader
        name={profile.name}
        role={profile.role}
        socials={socials}
      />

      <main className="page-shell">
        <section
          className="projects"
          id="interviews"
          aria-labelledby="interviews-title"
        >
          <h1 id="interviews-title">Interviews</h1>
          <p className="projects-intro">
            Co-hosting conversations with engineers and builders on{" "}
            <a
              href="https://databasestory.com"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-[#d7d4ce] underline-offset-2 transition-colors hover:text-[#f94e19] hover:decoration-[#f94e19]"
            >
              Database Story
            </a>
            .
          </p>

          {interviews.length > 0 ? (
            <ul>
              {interviews.map((interview) => (
                <li key={interview.id}>
                  <a
                    href={interview.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="entry-link"
                  >
                    <div className="entry-head">
                      <span className="project-name">{interview.title}</span>
                      {interview.date && (
                        <span className="entry-date">{interview.date}</span>
                      )}
                    </div>
                    {interview.description && (
                      <span className="project-description">
                        {interview.description}
                      </span>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="projects-empty">No interviews published yet.</p>
          )}
        </section>
      </main>
    </>
  );
}
