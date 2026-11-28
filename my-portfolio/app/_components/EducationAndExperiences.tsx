"use client";

import Image from "next/image";
import { FaChevronRight } from "react-icons/fa";
import { Section } from "@/app/_components/Section";
import { MotionWrapper } from "@/app/_components/MotionWrapper";
import { TechBadge } from "@/app/_components/TechBadge";
import { useLanguage } from "@/app/_context/LanguageContext";
import { PORTFOLIO_DATA } from "@/app/_data/portfolio";
import { cn } from "@/lib/utils";

function ScannableBullet({ text }: { text: string }) {
  const colonIdx = text.indexOf(":");
  if (colonIdx > 0 && colonIdx < 36) {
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

export const EducationAndExperiences = () => {
  const { locale } = useLanguage();
  const t = PORTFOLIO_DATA[locale];

  return (
    <Section className="w-full space-y-10">
      {/* 1. Scannable Chronological Experience Timeline */}
      <div className="space-y-4">
        <h2 className="font-caption font-bold text-3xl sm:text-4xl text-primary">
          {t.sections.experienceTitle}
        </h2>

        <div className="relative pl-6 sm:pl-8 before:absolute before:left-[9px] sm:before:left-[11px] before:top-3 before:bottom-3 before:w-px before:bg-border space-y-4">
          {t.experiences.map((exp, idx) => {
            const isCurrent = idx === 0;
            const quickBullets = exp.shortHighlights ?? exp.highlights;

            return (
              <MotionWrapper key={exp.id}>
                <article className="relative rounded-xl border border-border bg-card/75 p-4 sm:p-5">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute -left-[21px] sm:-left-[27px] top-6 size-3 rounded-full border-2",
                      isCurrent
                        ? "bg-emerald-400 border-background ring-4 ring-emerald-400/15"
                        : "bg-popover border-muted-foreground"
                    )}
                  />

                  <div className="grid grid-cols-1 lg:grid-cols-[225px_1fr] gap-4 items-start">
                    {/* Left Meta Column */}
                    <div className="space-y-2">
                      <div className="flex items-start gap-2.5">
                        <Image
                          src={exp.logo}
                          alt=""
                          width={36}
                          height={36}
                          className="size-8 rounded-lg bg-primary object-contain p-0.5 shrink-0"
                        />
                        <div className="min-w-0">
                          <h3 className="text-sm sm:text-base font-semibold text-primary leading-snug">
                            {exp.companyUrl ? (
                              <a
                                href={exp.companyUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:underline underline-offset-2"
                              >
                                {exp.company}
                              </a>
                            ) : (
                              exp.company
                            )}
                          </h3>
                          <p className="text-xs font-medium text-foreground mt-0.5">
                            {exp.role}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap lg:flex-col gap-1 text-xs text-muted-foreground tabular-nums">
                        <span className="inline-flex self-start rounded-md bg-popover border border-border px-2 py-0.5 font-mono text-[11px] text-primary/90">
                          {exp.period}
                        </span>
                        <span className="px-0.5">{exp.location}</span>
                      </div>
                    </div>

                    {/* Right Fast-Scan Column */}
                    <div className="space-y-2.5">
                      <p className="text-sm font-medium leading-snug text-foreground">
                        {exp.summary}
                      </p>

                      <ul className="space-y-1.5 text-xs sm:text-[13px] leading-snug text-foreground/90">
                        {quickBullets.map((item, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="mt-1.5 size-1.5 rounded-full bg-primary/70 shrink-0"
                            />
                            <ScannableBullet text={item} />
                          </li>
                        ))}
                      </ul>

                      {/* Full detailed engineering bullets preserved in <details> (searchable via Cmd+F) */}
                      <details className="group rounded-lg border border-border/80 bg-popover/60 px-3 py-1.5 text-xs">
                        <summary className="list-none cursor-pointer flex items-center gap-2 font-mono text-[11px] text-muted-foreground hover:text-primary transition-colors [&::-webkit-details-marker]:hidden">
                          <FaChevronRight
                            size={9}
                            aria-hidden="true"
                            className="transition-transform duration-200 group-open:rotate-90 text-primary/80 shrink-0"
                          />
                          <span>
                            {locale === "fr"
                              ? "Détail technique des chantiers"
                              : "Detailed engineering scope"}
                          </span>
                        </summary>
                        <ul className="mt-2 pt-2 border-t border-border/60 space-y-1.5 text-xs leading-relaxed text-foreground/85 list-disc pl-4">
                          {exp.highlights.map((item, i) => (
                            <li key={i}>{item}</li>
                          ))}
                        </ul>
                      </details>

                      <ul
                        className="flex flex-wrap gap-1.5 pt-0.5"
                        aria-label={t.sections.technologiesUsed}
                      >
                        {exp.technologies.map((tech) => (
                          <li key={tech}>
                            <TechBadge name={tech} />
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </MotionWrapper>
            );
          })}
        </div>
      </div>

      {/* 2. Compact 3-Column Education Strip */}
      <div className="space-y-3.5">
        <h2 className="font-caption font-bold text-2xl sm:text-3xl text-primary">
          {t.sections.educationTitle}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
          {t.educations.map((edu, idx) => {
            const isCurrent = idx === 0;
            return (
              <MotionWrapper key={edu.id} className="h-full">
                <article
                  className={cn(
                    "h-full rounded-xl border p-4 flex flex-col justify-between gap-2",
                    isCurrent
                      ? "border-primary/35 bg-card/90"
                      : "border-border bg-card/60"
                  )}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        {edu.logo && (
                          <Image
                            src={edu.logo}
                            alt=""
                            width={26}
                            height={26}
                            className="size-6 rounded-md bg-primary object-contain p-0.5 shrink-0"
                          />
                        )}
                        <span className="font-semibold text-sm text-primary">
                          {edu.institutionUrl ? (
                            <a
                              href={edu.institutionUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="hover:underline underline-offset-2"
                            >
                              {edu.institution}
                            </a>
                          ) : (
                            edu.institution
                          )}
                        </span>
                      </div>

                      <span className="rounded bg-popover border border-border px-2 py-0.5 font-mono text-[10.5px] text-muted-foreground tabular-nums">
                        {edu.period}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-sm font-semibold text-primary leading-snug">
                        {edu.degree}
                      </h3>
                      <p className="text-xs font-mono text-emerald-400/90 mt-0.5">
                        {edu.field} · {edu.location}
                      </p>
                    </div>

                    <p className="text-xs leading-snug text-muted-foreground">
                      {edu.cvLine}
                    </p>
                  </div>
                </article>
              </MotionWrapper>
            );
          })}
        </div>
      </div>
    </Section>
  );
};
