"use client";

import Image from "next/image";
import { ChapterBreak } from "@/app/_components/Section";
import { TechBadge } from "@/app/_components/TechBadge";
import { ChevronDownStrokeIcon } from "@/app/_components/StrokeIcons";
import { useLanguage } from "@/app/_context/LanguageContext";
import { PORTFOLIO_DATA } from "@/app/_data/portfolio";

function ScannableBullet({ text }: { text: string }) {
  const colonIdx = text.indexOf(":");
  if (colonIdx > 0 && colonIdx < 36) {
    const head = text.slice(0, colonIdx).trim();
    const tail = text.slice(colonIdx + 1).trim();
    return (
      <span>
        <strong className="font-semibold text-foreground">{head} :</strong> {tail}
      </span>
    );
  }
  return <span>{text}</span>;
}

export const EducationAndExperiences = () => {
  const { locale } = useLanguage();
  const t = PORTFOLIO_DATA[locale];

  return (
    <>
      {/* 1. Professional Experience Spine (Lydia Solutions, Officéo, Tessi GED) */}
      <div id="experience" className="rule-row scroll-mt-16">
        <section className="spine" aria-labelledby="experience-heading">
          <div className="px-4 sm:px-6 py-4 border-b border-border flex items-baseline justify-between gap-3">
            <h2
              id="experience-heading"
              className="text-lg font-semibold tracking-tight text-foreground"
            >
              {t.sections.experienceTitle}
            </h2>
            <span className="font-mono text-xs text-muted-foreground">2022 – 2027</span>
          </div>

          <div className="divide-y divide-border/70">
            {t.experiences.map((exp) => {
              const quickBullets = exp.shortHighlights ?? exp.highlights;
              return (
                <article key={exp.id} className="px-4 sm:px-6 py-5 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="size-6 rounded-md border border-border bg-popover p-0.5 inline-flex items-center justify-center shrink-0 overflow-hidden">
                        <Image
                          src={exp.logo}
                          alt=""
                          width={22}
                          height={22}
                          className="size-full object-contain rounded-[3px]"
                        />
                      </span>
                      <h3 className="text-sm font-semibold text-foreground">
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
                        )}{" "}
                        <span className="font-normal text-muted-foreground">
                          · {exp.role}
                        </span>
                      </h3>
                    </div>

                    <span className="font-mono text-xs text-muted-foreground">
                      {exp.period}
                    </span>
                  </div>

                  <ul className="space-y-1.5 pl-5 list-disc text-sm text-muted-foreground leading-relaxed">
                    {quickBullets.map((item, idx) => (
                      <li key={idx}>
                        <ScannableBullet text={item} />
                      </li>
                    ))}
                  </ul>

                  <details className="group text-xs pt-0.5">
                    <summary className="list-none cursor-pointer inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground hover:text-foreground transition-colors [&::-webkit-details-marker]:hidden">
                      <ChevronDownStrokeIcon className="size-3.5 transition-transform duration-200 group-open:rotate-180 shrink-0" />
                      <span>
                        {locale === "fr"
                          ? "Détail technique des chantiers"
                          : "Detailed engineering scope"}
                      </span>
                    </summary>
                    <ul className="mt-2 pl-5 list-disc space-y-1 text-xs text-muted-foreground leading-relaxed">
                      {exp.highlights.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </details>

                  <ul
                    className="flex flex-wrap gap-1 pt-1"
                    aria-label={t.sections.technologiesUsed}
                  >
                    {exp.technologies.map((tech) => (
                      <li key={tech}>
                        <TechBadge name={tech} />
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </section>
      </div>

      <ChapterBreak />

      {/* 2. Education Spine with Official ESGI & ETNA Logos */}
      <div id="education" className="rule-row scroll-mt-16">
        <section className="spine" aria-labelledby="education-heading">
          <div className="px-4 sm:px-6 py-4 border-b border-border flex items-baseline justify-between gap-3">
            <h2
              id="education-heading"
              className="text-lg font-semibold tracking-tight text-foreground"
            >
              {t.sections.educationTitle}
            </h2>
            <span className="font-mono text-xs text-muted-foreground">2021 – 2027</span>
          </div>

          <div className="divide-y divide-border/70">
            {t.educations.map((edu) => (
              <article
                key={edu.id}
                className="px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2.5">
                    {edu.logo && (
                      <span
                        className={
                          edu.id === "etna"
                            ? "h-6 w-10 rounded-md border border-border bg-white inline-flex items-center justify-center shrink-0 overflow-hidden"
                            : "size-6 rounded-md border border-border bg-popover p-0.5 inline-flex items-center justify-center shrink-0 overflow-hidden"
                        }
                      >
                        <Image
                          src={edu.logo}
                          alt=""
                          width={22}
                          height={22}
                          className={
                            edu.id === "etna"
                              ? "size-9 max-w-none shrink-0 object-contain"
                              : "size-full object-contain"
                          }
                        />
                      </span>
                    )}
                    <h3 className="text-sm font-semibold text-foreground">
                      {edu.degree}{" "}
                      <span className="font-normal text-muted-foreground">
                        · {edu.institution}
                      </span>
                    </h3>
                  </div>
                  <p className="text-xs text-muted-foreground sm:pl-[34px]">
                    {edu.cvLine}
                  </p>
                </div>

                <span className="font-mono text-xs text-muted-foreground shrink-0 sm:pl-4">
                  {edu.period}
                </span>
              </article>
            ))}
          </div>
        </section>
      </div>
    </>
  );
};
