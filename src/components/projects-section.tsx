"use client";

import Link from "next/link";
import { useRef } from "react";
import type { ProjectEntry } from "@/lib/types";

interface ProjectsSectionProps {
  projects: ProjectEntry[];
  title?: string;
  intro?: string;
  moreHref?: string;
  headingLevel?: "h1" | "h2";
}

export function ProjectsSection({
  projects,
  title = "Projects",
  intro,
  moreHref,
  headingLevel = "h2",
}: ProjectsSectionProps) {
  const dialogRefs = useRef<Array<HTMLDialogElement | null>>([]);

  const openDialog = (index: number) => {
    const dialog = dialogRefs.current[index];
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };

  return (
    <section className="projects" id="projects" aria-labelledby="projects-title">
      {headingLevel === "h1" ? (
        <h1 id="projects-title">{title}</h1>
      ) : (
        <h2 id="projects-title">{title}</h2>
      )}
      {intro && <p className="projects-intro">{intro}</p>}

      {projects.length > 0 ? (
        <ul>
          {projects.map((project, index) => (
            <li key={project.id}>
              <button
                type="button"
                className="project-trigger"
                onClick={() => openDialog(index)}
                aria-haspopup="dialog"
              >
                <span className="project-name">{project.name}</span>
                <span className="project-description">{project.description}</span>
              </button>

              <dialog
                ref={(el) => {
                  dialogRefs.current[index] = el;
                }}
                className="project-dialog"
                aria-labelledby={`project-title-${index}`}
                onClick={(event) => {
                  if (event.target === event.currentTarget) {
                    event.currentTarget.close();
                  }
                }}
              >
                <div className="dialog-heading">
                  <span className="dialog-kicker">
                    Selected project / {String(index + 1).padStart(2, "0")}
                  </span>
                  <form method="dialog">
                    <button
                      type="submit"
                      className="dialog-close"
                      aria-label={`Close ${project.name} details`}
                    >
                      ×
                    </button>
                  </form>
                </div>

                <h3 id={`project-title-${index}`}>{project.name}</h3>

                <div className="dialog-copy">
                  <p>{project.details?.trim() || project.description}</p>
                </div>

                {project.image && (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={project.image}
                    alt={`${project.name} preview`}
                    className="dialog-image"
                    loading="lazy"
                  />
                )}

                <a
                  className="project-visit"
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit project <span aria-hidden="true">↗</span>
                </a>
              </dialog>
            </li>
          ))}
        </ul>
      ) : (
        <p className="projects-empty">No featured projects yet.</p>
      )}

      {moreHref && (
        <Link className="more-projects" href={moreHref}>
          Show more projects <span aria-hidden="true">→</span>
        </Link>
      )}
    </section>
  );
}
