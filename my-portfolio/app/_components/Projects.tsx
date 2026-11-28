"use client";

import { Project } from "@/app/_components/Project";
import { Section } from "@/app/_components/Section";
import { useLanguage } from "@/app/_context/LanguageContext";
import { PORTFOLIO_DATA } from "@/app/_data/portfolio";

export const Projects = () => {
  const { locale } = useLanguage();
  const t = PORTFOLIO_DATA[locale];

  return (
    <Section className="flex flex-col items-start space-y-7">
      <div className="space-y-1">
        <h2 className="font-caption font-bold text-3xl sm:text-4xl text-primary">
          {t.sections.projectsTitle}
        </h2>
        <p className="text-sm text-muted-foreground max-w-2xl">
          {t.sections.projectsSubtitle}
        </p>
      </div>

      <div className="w-full space-y-7">
        {t.projects.map((project, index) => (
          <Project
            key={project.id}
            project={project}
            mediaSide={index % 2 === 0 ? "right" : "left"}
            priority={index === 0}
          />
        ))}
      </div>
    </Section>
  );
};
