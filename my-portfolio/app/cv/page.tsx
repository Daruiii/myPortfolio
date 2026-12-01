"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/app/_context/LanguageContext";
import { PORTFOLIO_DATA } from "@/app/_data/portfolio";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

export default function CvPage() {
  const { locale, setLocale } = useLanguage();
  const t = PORTFOLIO_DATA[locale];
  const cvProjects = t.projects.filter((p) => p.showOnCv);

  return (
    <div className="min-h-screen bg-background print:bg-white py-6 px-3 sm:px-6 print:p-0">
      {/* Top interactive bar (hidden when printing to PDF) */}
      <div className="print:hidden max-w-[210mm] mx-auto mb-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-card px-4 py-2.5 text-foreground">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="text-xs sm:text-sm font-medium text-foreground hover:underline underline-offset-4"
          >
            ← {t.nav.backToPortfolio}
          </Link>
          <span className="text-xs text-muted-foreground hidden md:inline">
            {t.cvLabels.toolbarHint}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div
            className="inline-flex items-center rounded-md border border-border bg-popover p-0.5"
            role="group"
            aria-label="CV language"
          >
            <button
              type="button"
              onClick={() => setLocale("fr")}
              aria-pressed={locale === "fr"}
              className={cn(
                "px-2.5 py-1 text-xs font-mono rounded-sm transition-colors",
                locale === "fr"
                  ? "bg-primary text-primary-foreground font-semibold"
                  : "text-muted-foreground hover:text-primary"
              )}
            >
              FR
            </button>
            <button
              type="button"
              onClick={() => setLocale("en")}
              aria-pressed={locale === "en"}
              className={cn(
                "px-2.5 py-1 text-xs font-mono rounded-sm transition-colors",
                locale === "en"
                  ? "bg-primary text-primary-foreground font-semibold"
                  : "text-muted-foreground hover:text-primary"
              )}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className={cn(buttonVariants({ variant: "default" }), "h-8 px-3 text-xs font-semibold")}
          >
            {t.nav.printCv}
          </button>
        </div>
      </div>

      {/*
        A4 Sheet : Visual 2-column Canva-inspired layout,
        ordered in DOM as Header -> Main (Experience + Projects) -> Sidebar (Skills + Education + Languages)
        so ATS parsers read Experience & Projects immediately after Name & Contact.
      */}
      <article className="mx-auto w-full max-w-[210mm] md:min-h-[297mm] print:w-[210mm] print:h-[297mm] print:overflow-hidden bg-white text-slate-800 shadow-2xl print:shadow-none rounded-sm print:rounded-none relative">
        {/* Decorative top-left navy corner inspired by David's Canva design */}
        <div
          aria-hidden="true"
          className="hidden sm:block print:block absolute top-0 left-0 w-[68mm] h-[34mm] bg-[#1e2d3d]"
        />

        <div className="relative z-10 p-6 sm:p-[9mm] print:p-[8.5mm] flex flex-col gap-3.5 h-full">
          {/* 1. HEADER (First in DOM for ATS) */}
          <header className="grid grid-cols-1 sm:grid-cols-[62mm_1fr] print:grid-cols-[62mm_1fr] gap-5 items-center">
            <div className="flex justify-center sm:justify-start print:justify-start pl-1">
              <Image
                src="/images/HeroPics2.JPEG"
                alt="David Meguira"
                width={132}
                height={132}
                priority
                className="size-[31mm] rounded-full object-cover border-[3px] border-white shadow-md bg-slate-200"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h1 className="text-[26px] leading-none font-extrabold tracking-tight text-[#1e2d3d]">
                    David MEGUIRA
                  </h1>
                  <p className="text-[13.5px] font-semibold text-slate-700 mt-1">
                    {t.cvLabels.roleTitle}
                  </p>
                </div>

                <Image
                  src="/images/logo/esgiLogo.png"
                  alt="ESGI"
                  width={48}
                  height={20}
                  className="h-5 w-auto object-contain opacity-90 shrink-0"
                />
              </div>

              <p className="text-[10.5px] font-medium text-slate-600">
                {t.cvLabels.availabilityNote}
              </p>

              {/* Contact bar in header : clean linear links for ATS */}
              <div className="flex flex-wrap gap-x-3 gap-y-1 pt-1 text-[10px] text-slate-700 tabular-nums">
                <a
                  href={t.profile.websiteUrl}
                  className="font-semibold text-[#1e2d3d] hover:underline"
                >
                  {t.profile.websiteLabel}
                </a>
                <span aria-hidden="true">·</span>
                <a href={`mailto:${t.profile.email}`} className="hover:underline">
                  {t.profile.email}
                </a>
                <span aria-hidden="true">·</span>
                <span>{t.profile.phone}</span>
                <span aria-hidden="true">·</span>
                <span>{t.profile.location}</span>
                <span aria-hidden="true">·</span>
                <a href={t.profile.githubUrl} className="hover:underline">
                  {t.profile.githubLabel}
                </a>
                <span aria-hidden="true">·</span>
                <a href={t.profile.linkedinUrl} className="hover:underline">
                  {t.profile.linkedinLabel}
                </a>
              </div>
            </div>
          </header>

          {/* 2-COLUMN BODY: Main first in DOM, Sidebar placed in col 1 via CSS Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-[62mm_1fr] print:grid-cols-[62mm_1fr] gap-5 items-start flex-1">
            {/* 2. MAIN COLUMN (Second in DOM -> read right after Header by ATS; visually right column) */}
            <div className="sm:col-start-2 print:col-start-2 sm:row-start-1 print:row-start-1 flex flex-col gap-3">
              {/* Experiences */}
              <section aria-labelledby="cv-exp-heading" className="space-y-2">
                <h2
                  id="cv-exp-heading"
                  className="rounded-full bg-[#1e2d3d] text-white text-[11px] font-bold px-3.5 py-1 tracking-wide"
                >
                  {t.cvLabels.experiences}
                </h2>

                <div className="space-y-2">
                  {t.experiences.map((exp) => (
                    <div
                      key={exp.id}
                      className="rounded-lg bg-[#f6f4f0] border border-slate-200/80 px-3 py-2"
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <Image
                            src={exp.logo}
                            alt=""
                            width={18}
                            height={18}
                            className="size-4 rounded-sm object-contain shrink-0 self-center"
                          />
                          <h3 className="text-[11.2px] font-bold text-slate-900">
                            {exp.id === "lydia" ? "Lydia Solutions" : exp.company} ·{" "}
                            <span className="text-[#1e2d3d]">{exp.role}</span>
                          </h3>
                        </div>
                        <span className="text-[9.8px] font-medium text-slate-600 tabular-nums shrink-0">
                          {exp.period}
                        </span>
                      </div>

                      <ul className="mt-1 list-disc pl-4 space-y-0.5 text-[10px] leading-[1.36] text-slate-700">
                        {exp.cvHighlights.map((bullet, idx) => (
                          <li key={idx}>{bullet}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              {/* Selected Projects */}
              <section aria-labelledby="cv-proj-heading" className="space-y-2">
                <h2
                  id="cv-proj-heading"
                  className="rounded-full bg-[#1e2d3d] text-white text-[11px] font-bold px-3.5 py-1 tracking-wide"
                >
                  {t.cvLabels.projects}
                </h2>

                <div className="space-y-1.5">
                  {cvProjects.map((proj) => (
                    <div
                      key={proj.id}
                      className="rounded-lg bg-[#f6f4f0] border border-slate-200/80 px-3 py-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          {proj.logo && (
                            <Image
                              src={proj.logo}
                              alt=""
                              width={16}
                              height={16}
                              className="size-4 rounded-sm object-contain shrink-0"
                            />
                          )}
                          <h3 className="text-[11px] font-bold text-slate-900">
                            {proj.liveUrl ? (
                              <a href={proj.liveUrl} className="hover:underline">
                                {proj.name}
                              </a>
                            ) : (
                              proj.name
                            )}
                          </h3>
                          {proj.statusText && (
                            <span className="text-[9.5px] font-medium text-slate-500">
                              · {proj.statusText}
                            </span>
                          )}
                        </div>
                        <span className="text-[9.5px] font-medium text-slate-600 tabular-nums shrink-0">
                          {proj.period}
                        </span>
                      </div>

                      <ul className="mt-0.5 list-disc pl-4 space-y-0.5 text-[9.8px] leading-[1.34] text-slate-700">
                        {proj.cvSummary.map((line, idx) => (
                          <li key={idx}>{line}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* 3. LEFT SIDEBAR (Third in DOM for ATS; visually left column) */}
            <aside className="sm:col-start-1 print:col-start-1 sm:row-start-1 print:row-start-1 flex flex-col gap-3">
              {/* Skills */}
              <section aria-labelledby="cv-skills-heading" className="space-y-1.5">
                <h2
                  id="cv-skills-heading"
                  className="rounded-full bg-[#1e2d3d] text-white text-[11px] font-bold px-3.5 py-1 text-center tracking-wide"
                >
                  {t.cvLabels.skills}
                </h2>
                <div className="space-y-1.5 px-1">
                  {t.skillGroups.map((group) => (
                    <div key={group.category}>
                      <h3 className="text-[10px] font-bold text-[#1e2d3d]">
                        {group.category}
                      </h3>
                      <p className="text-[9.6px] leading-[1.35] text-slate-700">
                        {group.items.map((item) => item.name).join(" · ")}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Education */}
              <section aria-labelledby="cv-edu-heading" className="space-y-1.5">
                <h2
                  id="cv-edu-heading"
                  className="rounded-full bg-[#1e2d3d] text-white text-[11px] font-bold px-3.5 py-1 text-center tracking-wide"
                >
                  {t.cvLabels.education}
                </h2>
                <div className="space-y-2 px-1">
                  {t.educations.map((edu) => (
                    <div key={edu.id} className="space-y-0.5">
                      <h3 className="text-[10.2px] font-bold text-slate-900 leading-tight">
                        {edu.institution} · {edu.degree}
                      </h3>
                      <p className="text-[9.5px] font-medium text-slate-600 tabular-nums">
                        {edu.period} · {edu.location}
                      </p>
                      <p className="text-[9.3px] leading-[1.3] text-slate-600">
                        {edu.cvLine}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Languages */}
              <section aria-labelledby="cv-lang-heading" className="space-y-1">
                <h2
                  id="cv-lang-heading"
                  className="rounded-full bg-[#1e2d3d] text-white text-[11px] font-bold px-3.5 py-1 text-center tracking-wide"
                >
                  {t.cvLabels.languages}
                </h2>
                <ul className="space-y-0.5 px-1 text-[9.8px] text-slate-700">
                  {t.cvLabels.languagesList.map((lang) => (
                    <li key={lang.name} className="flex justify-between gap-2">
                      <span className="font-semibold text-slate-800">{lang.name}</span>
                      <span className="text-slate-600">{lang.level}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Interests */}
              <section aria-labelledby="cv-int-heading" className="space-y-1">
                <h2
                  id="cv-int-heading"
                  className="rounded-full bg-[#1e2d3d] text-white text-[11px] font-bold px-3.5 py-1 text-center tracking-wide"
                >
                  {t.cvLabels.interests}
                </h2>
                <p className="px-1 text-[9.8px] leading-snug text-slate-700">
                  {t.cvLabels.interestsList.join(" · ")}
                </p>
              </section>
            </aside>
          </div>
        </div>
      </article>
    </div>
  );
}
