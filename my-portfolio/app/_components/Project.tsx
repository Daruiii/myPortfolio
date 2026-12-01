"use client";

import Image from "next/image";
import Link from "next/link";
import { Carousel } from "@/app/_components/Carousel";
import { AgentSkillsFlow } from "@/app/_components/AgentSkillsFlow";
import { TechBadge } from "@/app/_components/TechBadge";
import { GithubIcon } from "@/app/_components/icons/GithubIcon";
import {
  ArrowUpRightIcon,
  ChevronDownStrokeIcon,
} from "@/app/_components/StrokeIcons";
import type { ProjectEntry } from "@/app/_data/portfolio";
import { useLanguage } from "@/app/_context/LanguageContext";
import { PORTFOLIO_DATA } from "@/app/_data/portfolio";
import { cn } from "@/lib/utils";

function ProjectLogoTile({ project }: { project: ProjectEntry }) {
  const isLightTile = project.id === "akai-ito";
  if (!project.logo) return null;
  return (
    <span
      className={cn(
        "size-6 rounded-md border p-0.5 inline-flex items-center justify-center shrink-0 overflow-hidden",
        isLightTile
          ? "border-border bg-popover"
          : "border-foreground bg-foreground"
      )}
    >
      <Image
        src={project.logo}
        alt=""
        width={22}
        height={22}
        className="size-full object-contain"
      />
    </span>
  );
}

export function FeaturedProjectCard({ project }: { project: ProjectEntry }) {
  return (
    <article
      id={project.id}
      className="grid items-start gap-4 border-b border-border px-4 py-5 scroll-mt-16 sm:px-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:grid-rows-[auto_1fr] md:gap-x-6"
    >
      <div className="min-w-0 space-y-2 md:col-start-2 md:row-start-1">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ProjectLogoTile project={project} />
            <h3 className="text-lg font-semibold tracking-tight text-foreground">{project.name}</h3>
          </div>
          {project.statusText && (
            <span className="font-mono text-xs text-[hsl(var(--accent))]">
              {project.statusText}
            </span>
          )}
        </div>
        <p className="text-sm leading-relaxed text-foreground">{project.story.context}</p>
      </div>

      <Carousel
        items={project.media ?? []}
        projectName={project.name}
        priority
        className="self-start md:sticky md:top-20 md:col-start-1 md:row-span-2 md:row-start-1"
      />

      <div className="min-w-0 space-y-3 md:col-start-2 md:row-start-2">
        <p className="text-sm leading-relaxed text-foreground">
          <strong className="font-semibold">{project.story.takeaway}</strong>{project.story.detail}
        </p>
        {project.useCases && (
          <dl className="space-y-1.5 text-sm leading-relaxed">
            {project.useCases.map(({ audience, description }) => (
              <div key={audience}>
                <dt className="inline font-semibold text-foreground">{audience}</dt>
                <dd className="ml-1.5 inline text-muted-foreground">
                  <span aria-hidden="true">· </span>{description}
                </dd>
              </div>
            ))}
          </dl>
        )}
        <ProjectTechList project={project} limit={6} />
        <ProjectMeta project={project} />
        <ProjectTechnicalDetails project={project} />
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}

export function HighlightedProjectCard({ project }: { project: ProjectEntry }) {
  return (
    <article id={project.id} className="min-w-0 space-y-3 px-4 py-5 scroll-mt-16 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <ProjectLogoTile project={project} />
          <h3 className="text-base font-semibold tracking-tight text-foreground">{project.name}</h3>
        </div>
        <span className="font-mono text-xs text-muted-foreground">
          {project.id === "david-video-motor" ? "60 fps" : project.statusText}
        </span>
      </div>
      <Carousel items={project.media ?? []} projectName={project.name} compact />
      <ProjectStory project={project} />
      <ProjectTechList project={project} limit={5} />
      <ProjectMeta project={project} />
      <ProjectTechnicalDetails project={project} />
      <ProjectLinks project={project} />
    </article>
  );
}

export function CollapsibleProjectRow({
  project,
  isOpen,
  onToggle,
}: {
  project: ProjectEntry;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const shortTag =
    project.id === "hestia"
      ? "48 h"
      : project.id === "david-agent-skills"
        ? "30 skills"
        : "PWA";

  return (
    <article
      id={project.id}
      className="border-b border-border/70 last:border-b-0 scroll-mt-16"
    >
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={onToggle}
        className="w-full px-4 sm:px-6 py-3.5 grid grid-cols-[24px_1fr_auto_16px] items-start gap-3 text-left hover:bg-muted/60 transition-colors"
      >
        <ProjectLogoTile project={project} />
        <span className="min-w-0">
          <span className="block font-semibold text-sm text-foreground">{project.name}</span>
          <span className="block text-xs leading-relaxed text-muted-foreground">
            {project.tagline}
          </span>
        </span>
        <span className="max-w-[7rem] text-right font-mono text-xs text-muted-foreground sm:max-w-none">
          {shortTag}
        </span>
        <ChevronDownStrokeIcon
          className={cn(
            "text-muted-foreground transition-transform duration-200",
            isOpen && "rotate-180 text-foreground"
          )}
        />
      </button>

      {isOpen && (
        <div className={cn(
          "px-4 sm:px-6 pb-5 pt-1 sm:pl-[60px] grid grid-cols-1 gap-4 items-start",
          project.visualKind !== "agent-skills-flow" && "md:grid-cols-[288px_1fr]"
        )}>
          {project.visualKind !== "agent-skills-flow" && (
            <Carousel
              items={project.media ?? []}
              projectName={project.name}
              compact
              className="self-start md:sticky md:top-20"
            />
          )}

          <div className="space-y-2.5">
            <ProjectStory project={project} />
            <ProjectTechList project={project} limit={6} />
            <ProjectMeta project={project} />
            <ProjectTechnicalDetails project={project} />
            <ProjectLinks project={project} />
          </div>
          {project.visualKind === "agent-skills-flow" && <AgentSkillsFlow />}
        </div>
      )}
    </article>
  );
}

function ProjectTechList({
  project,
  limit = 5,
}: {
  project: ProjectEntry;
  limit?: number;
}) {
  const { locale } = useLanguage();
  const { technologiesUsed } = PORTFOLIO_DATA[locale].sections;
  const visibleTechs = project.technologies.slice(0, limit);
  if (visibleTechs.length === 0) return null;

  return (
    <ul role="list" className="flex flex-wrap gap-1 pt-0.5" aria-label={technologiesUsed}>
      {visibleTechs.map((tech) => (
        <li key={tech}>
          <TechBadge name={tech} showIcon />
        </li>
      ))}
    </ul>
  );
}

function ProjectMeta({ project }: { project: ProjectEntry }) {
  return (
    <p className="flex flex-wrap gap-x-2 gap-y-1 text-xs text-muted-foreground">
      <span>{project.period}</span>
      <span aria-hidden="true">·</span>
      {project.teamPartnerUrl ? (
        <Link
          href={project.teamPartnerUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-foreground underline underline-offset-2"
        >
          {project.teamTooltip} (GitHub)
        </Link>
      ) : (
        <span>{project.teamTooltip}</span>
      )}
    </p>
  );
}

function ProjectStory({ project }: { project: ProjectEntry }) {
  const { context, takeaway, detail } = project.story;

  return (
    <div className="space-y-2 text-sm leading-relaxed text-foreground">
      <p>{context}</p>
      <p>
        <strong className="font-semibold">{takeaway}</strong>{detail}
      </p>
    </div>
  );
}

function ProjectTechnicalDetails({ project }: { project: ProjectEntry }) {
  const { locale } = useLanguage();
  const { technicalToggleLabel } = PORTFOLIO_DATA[locale].sections;

  if (!project.technicalDetails.length) return null;

  return (
    <details className="group">
      <summary className="flex w-fit cursor-pointer list-none items-center gap-1.5 py-1 text-xs font-medium text-muted-foreground hover:text-foreground [&::-webkit-details-marker]:hidden">
        <ChevronDownStrokeIcon className="size-3.5 shrink-0 transition-transform group-open:rotate-180" />
        {technicalToggleLabel}
      </summary>
      <div className="space-y-2 pt-1">
        <ul className="list-disc space-y-1 pl-4 text-xs leading-relaxed text-muted-foreground">
          {project.technicalDetails.map((detail) => <li key={detail}>{detail}</li>)}
        </ul>
      </div>
    </details>
  );
}

function ProjectLinks({ project }: { project: ProjectEntry }) {
  const { locale } = useLanguage();
  const { viewGithub } = PORTFOLIO_DATA[locale].sections;
  const links = [
    { href: project.liveUrl, label: project.liveLabel, icon: <ArrowUpRightIcon /> },
    { href: project.secondaryUrl, label: project.secondaryLabel, icon: <ArrowUpRightIcon /> },
    { href: project.githubUrl, label: viewGithub, icon: <GithubIcon size={13} /> },
    {
      href: project.additionalSource?.url,
      label: project.additionalSource?.label,
      icon: <GithubIcon size={13} />,
    },
  ];

  if (!links.some(({ href }) => href)) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {links.map(({ href, label, icon }) => href && (
        <Link
          key={href}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-popover px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-foreground"
        >
          {label}
          {icon}
        </Link>
      ))}
    </div>
  );
}
