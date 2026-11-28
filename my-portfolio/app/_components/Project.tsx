"use client";

import { ComponentPropsWithoutRef } from "react";
import { FaChevronRight, FaUser, FaUsers } from "react-icons/fa";
import { MotionWrapper } from "@/app/_components/MotionWrapper";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { GithubIcon } from "@/app/_components/icons/GithubIcon";
import { Carousel } from "@/app/_components/Carousel";
import { AgentSkillsFlow } from "@/app/_components/AgentSkillsFlow";
import { TechBadge } from "@/app/_components/TechBadge";
import type { ProjectEntry } from "@/app/_data/portfolio";
import { useLanguage } from "@/app/_context/LanguageContext";
import { PORTFOLIO_DATA } from "@/app/_data/portfolio";
import { cn } from "@/lib/utils";

function ScannableBullet({ text }: { text: string }) {
  const colonIdx = text.indexOf(":");
  if (colonIdx > 0 && colonIdx < 34) {
    const head = text.slice(0, colonIdx).trim();
    const tail = text.slice(colonIdx + 1).trim();
    return (
      <span>
        <strong className="font-semibold text-primary">{head} :</strong> {tail}
      </span>
    );
  }
  return <span>{text}</span>;
}

type ProjectProps = ComponentPropsWithoutRef<"article"> & {
  project: ProjectEntry;
  mediaSide?: "left" | "right";
  priority?: boolean;
};

export const Project = ({
  project,
  mediaSide = "right",
  priority = false,
  ...articleProps
}: ProjectProps) => {
  const { locale } = useLanguage();
  const t = PORTFOLIO_DATA[locale];
  const isFeatured = project.layout === "featured";
  const isMediaLeft = mediaSide === "left";

  return (
    <MotionWrapper className="h-full">
      <article
        id={project.id}
        className={cn(
          "rounded-xl border bg-card/70 p-5 sm:p-6 h-full grid grid-cols-1 gap-6 items-start",
          isFeatured
            ? isMediaLeft
              ? "border-primary/35 bg-card/90 shadow-md lg:grid-cols-[1.12fr_1.08fr]"
              : "border-primary/35 bg-card/90 shadow-md lg:grid-cols-[1.08fr_1.12fr]"
            : isMediaLeft
              ? "border-border lg:grid-cols-[1.15fr_1.05fr]"
              : "border-border lg:grid-cols-[1.05fr_1.15fr]"
        )}
        {...articleProps}
      >
        {/* Visual Showcase */}
        <div
          className={cn(
            "w-full order-1 lg:sticky lg:top-20",
            isMediaLeft ? "lg:order-1" : "lg:order-2"
          )}
        >
          {project.visualKind === "agent-skills-flow" ? (
            <AgentSkillsFlow />
          ) : (
            <Carousel
              items={project.media ?? []}
              projectName={project.name}
              priority={priority}
            />
          )}
        </div>

        {/* Concise Scannable Story Column (NN/g Layer-Cake pattern) */}
        <div
          className={cn(
            "flex flex-col gap-3 w-full order-2",
            isMediaLeft ? "lg:order-2" : "lg:order-1"
          )}
        >
          <div className="space-y-2.5">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  {project.logo && (
                    <Image
                      src={project.logo}
                      alt=""
                      width={34}
                      height={34}
                      className="size-8 rounded-lg border border-border object-contain bg-popover p-0.5 shrink-0"
                    />
                  )}
                  <h3
                    className={cn(
                      "font-caption font-bold text-primary leading-tight",
                      isFeatured ? "text-2xl sm:text-3xl" : "text-2xl"
                    )}
                  >
                    {project.name}
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 text-xs tabular-nums">
                  <span
                    title={project.teamTooltip}
                    aria-label={project.teamTooltip}
                    className="inline-flex items-center gap-1.5 rounded-md bg-popover border border-primary/30 px-2 py-0.5 font-mono text-[11px] font-semibold text-primary cursor-default"
                  >
                    {project.teamSize > 1 ? (
                      <FaUsers size={12} aria-hidden="true" className="text-primary/90 shrink-0" />
                    ) : (
                      <FaUser size={10} aria-hidden="true" className="text-primary/90 shrink-0" />
                    )}
                    <span>
                      {project.teamPartner
                        ? `${project.teamSize} · ${project.teamPartner}`
                        : project.teamSize}
                    </span>
                  </span>
                  {project.statusText && (
                    <span className="rounded-md bg-accent/45 border border-border px-2 py-0.5 font-mono text-[11px] text-primary">
                      {project.statusText}
                    </span>
                  )}
                  <span className="rounded-md bg-popover border border-border px-2 py-0.5 text-[11px] text-muted-foreground">
                    {project.period}
                  </span>
                </div>
              </div>

              <p className="text-sm sm:text-[15px] font-medium text-foreground leading-snug pt-0.5">
                {project.lead}
              </p>
            </div>

            {project.keyMetrics && project.keyMetrics.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {project.keyMetrics.map((metric) => (
                  <span
                    key={metric}
                    className="rounded-md border border-primary/25 bg-popover px-2.5 py-0.5 font-mono text-[11px] font-medium text-primary tabular-nums"
                  >
                    {metric}
                  </span>
                ))}
              </div>
            )}

            <ul className="space-y-1.5 text-xs sm:text-[13px] leading-snug text-foreground/90">
              {project.highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 size-1.5 rounded-full bg-primary/70 shrink-0"
                  />
                  <ScannableBullet text={item} />
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5 pt-0.5">
            {project.technicalDetails.length > 0 && (
              <details className="group rounded-lg border border-border/80 bg-popover/60 px-3 py-2 text-xs">
                <summary className="list-none cursor-pointer flex items-center gap-2 font-mono text-[11.5px] text-muted-foreground hover:text-primary transition-colors [&::-webkit-details-marker]:hidden">
                  <FaChevronRight
                    size={10}
                    aria-hidden="true"
                    className="transition-transform duration-200 group-open:rotate-90 text-primary/80 shrink-0"
                  />
                  <span>{t.sections.technicalToggleLabel}</span>
                </summary>
                <ul className="mt-2.5 pt-2 border-t border-border/60 space-y-1.5 text-xs leading-relaxed text-muted-foreground list-disc pl-4">
                  {project.technicalDetails.map((detail, idx) => (
                    <li key={idx} className="text-foreground/85">
                      {detail}
                    </li>
                  ))}
                </ul>
              </details>
            )}

            <ul className="flex flex-wrap gap-1.5" aria-label={t.sections.technologiesUsed}>
              {project.technologies.map((tech) => (
                <li key={tech}>
                  <TechBadge name={tech} />
                </li>
              ))}
            </ul>

            {(project.liveUrl || project.secondaryUrl || project.githubUrl) && (
              <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
                {project.liveUrl && (
                  <Button
                    asChild
                    variant="default"
                    size="sm"
                    className="h-9 px-4 text-xs font-semibold"
                  >
                    <Link href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      {project.liveLabel}
                    </Link>
                  </Button>
                )}
                {project.secondaryUrl && (
                  <Button asChild variant="outline" size="sm" className="h-9 px-3.5 text-xs">
                    <Link href={project.secondaryUrl} target="_blank" rel="noopener noreferrer">
                      {project.secondaryLabel}
                    </Link>
                  </Button>
                )}
                {project.githubUrl && (
                  <Button
                    asChild
                    variant="secondary"
                    size="sm"
                    className="h-9 px-3.5 text-xs gap-1.5"
                  >
                    <Link href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                      <GithubIcon size={15} className="inline" />
                      <span>{t.sections.viewGithub}</span>
                    </Link>
                  </Button>
                )}
              </div>
            )}
          </div>
        </div>
      </article>
    </MotionWrapper>
  );
};
