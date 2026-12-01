"use client";

import { useEffect, useState } from "react";
import {
  CollapsibleProjectRow,
  FeaturedProjectCard,
  HighlightedProjectCard,
} from "@/app/_components/Project";
import { OPEN_PROJECT_EVENT } from "@/app/_components/CommandMenu";
import { useLanguage } from "@/app/_context/LanguageContext";
import { PORTFOLIO_DATA } from "@/app/_data/portfolio";

const FEATURED_ID = "maths-manager";
const HIGHLIGHTED_IDS = ["david-video-motor", "matchday"];
const ALWAYS_VISIBLE_IDS = [FEATURED_ID, ...HIGHLIGHTED_IDS];

export const Projects = () => {
  const { locale } = useLanguage();
  const t = PORTFOLIO_DATA[locale];

  const [openIds, setOpenIds] = useState<Record<string, boolean>>({
    "david-agent-skills": true,
  });

  const featuredProject = t.projects.find(({ id }) => id === FEATURED_ID);
  const highlightedProjects = t.projects.filter(({ id }) => HIGHLIGHTED_IDS.includes(id));
  const rowProjects = t.projects.filter(({ id }) => !ALWAYS_VISIBLE_IDS.includes(id));
  const agentSkills = rowProjects.find(({ id }) => id === "david-agent-skills");
  const otherProjects = rowProjects.filter(({ id }) => id !== "david-agent-skills");
  const collapsibleProjects = agentSkills ? [agentSkills, ...otherProjects] : otherProjects;

  useEffect(() => {
    const onOpenProject = (e: Event) => {
      const id = (e as CustomEvent<{ projectId?: string }>).detail?.projectId;
      if (id && !ALWAYS_VISIBLE_IDS.includes(id)) {
        setOpenIds((prev) => ({ ...prev, [id]: true }));
      }
    };

    const onHashChange = () => {
      const hash = window.location.hash.replace(/^#/, "");
      if (hash && !ALWAYS_VISIBLE_IDS.includes(hash)) {
        setOpenIds((prev) => ({ ...prev, [hash]: true }));
      }
    };

    onHashChange();
    window.addEventListener(OPEN_PROJECT_EVENT, onOpenProject);
    window.addEventListener("hashchange", onHashChange);
    return () => {
      window.removeEventListener(OPEN_PROJECT_EVENT, onOpenProject);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, []);

  return (
    <div id="projects" className="rule-row scroll-mt-16">
      <section className="spine" aria-labelledby="projects-heading">
        <div className="px-4 sm:px-6 py-4 border-b border-border flex items-baseline justify-between gap-3">
          <h2
            id="projects-heading"
            className="text-lg font-semibold tracking-tight text-foreground"
          >
            {t.sections.projectsTitle}
          </h2>
          <span className="font-mono text-xs text-muted-foreground">2023 – 2026</span>
        </div>

        {featuredProject && <FeaturedProjectCard project={featuredProject} />}

        <div className="grid divide-y divide-border border-b border-border md:grid-cols-2 md:divide-x md:divide-y-0">
          {highlightedProjects.map((project) => (
            <HighlightedProjectCard key={project.id} project={project} />
          ))}
        </div>

        <div>
          {collapsibleProjects.map((project) => (
            <CollapsibleProjectRow
              key={project.id}
              project={project}
              isOpen={Boolean(openIds[project.id])}
              onToggle={() =>
                setOpenIds((prev) => ({ ...prev, [project.id]: !prev[project.id] }))
              }
            />
          ))}
        </div>
      </section>
    </div>
  );
};
