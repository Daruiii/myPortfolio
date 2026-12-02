"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/app/_context/LanguageContext";
import { PORTFOLIO_DATA } from "@/app/_data/portfolio";
import { ChapterBreak } from "@/app/_components/Section";
import { MindWorkflowBanner } from "@/app/_components/MindWorkflowBanner";
import {
  ArrowUpRightIcon,
  CheckStrokeIcon,
  CopyStrokeIcon,
  MailStrokeIcon,
} from "@/app/_components/StrokeIcons";

export const Hero = () => {
  const { locale } = useLanguage();
  const t = PORTFOLIO_DATA[locale];
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(t.profile.email).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      {/* 1. Profile Banner + Overlapping Portrait + 2x2 Overview */}
      <div id="hero" className="rule-row scroll-mt-16">
        <section className="spine" aria-label={t.hero.name}>
          <MindWorkflowBanner />

          <div className="px-4 sm:px-6 pb-5">
            <div className="-mt-[52px] mb-3 flex items-end justify-between gap-3 flex-wrap">
              <div className="relative z-20 size-[104px] rounded-full p-1 bg-card border border-border shadow-sm shrink-0">
                <Image
                  src="/images/HeroPics2.JPEG"
                  alt="David Meguira"
                  width={192}
                  height={192}
                  priority
                  fetchPriority="high"
                  className="size-full rounded-full object-cover"
                />
              </div>

              <div className="relative z-20 flex flex-wrap items-center gap-2 pb-1">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-foreground bg-foreground px-3 py-2 text-xs font-semibold text-card hover:bg-foreground/90 transition-colors"
                >
                  {copied ? <CheckStrokeIcon /> : <CopyStrokeIcon />}
                  <span>
                    {copied
                      ? locale === "fr"
                        ? "Adresse copiée"
                        : "Email copied"
                      : locale === "fr"
                        ? "Copier l’e-mail"
                        : "Copy email"}
                  </span>
                </button>

                <Link
                  href="/cv"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-popover px-3 py-2 text-xs font-medium text-foreground hover:border-foreground transition-colors"
                >
                  <span>{locale === "fr" ? "CV A4 (PDF)" : "A4 Resume"}</span>
                  <ArrowUpRightIcon />
                </Link>

                <Link
                  href={t.profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-lg border border-border bg-popover px-3 py-2 text-xs font-medium text-foreground hover:border-foreground transition-colors"
                >
                  GitHub
                </Link>

                <Link
                  href={t.profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-lg border border-border bg-popover px-3 py-2 text-xs font-medium text-foreground hover:border-foreground transition-colors"
                >
                  LinkedIn
                </Link>
              </div>
            </div>

            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h1 className="text-[28px] font-semibold tracking-tight text-foreground leading-tight">
                {t.hero.name}
              </h1>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                <span
                  className="size-2 rounded-full bg-[hsl(var(--accent))] shrink-0"
                  aria-hidden="true"
                />
                <span>
                  {locale === "fr"
                    ? "En poste chez Lydia Solutions"
                    : "Front-End at Lydia Solutions"}
                </span>
              </span>
            </div>

            <p className="mt-1 text-sm text-muted-foreground">
              {locale === "fr"
                ? "Ingénieur Full-Stack · Front-End, Architecture & Produit"
                : "Full-Stack Engineer · Front-End, Architecture & Product"}
            </p>
          </div>

          {/* 2x2 Scannable Overview Grid with Official Logos */}
          <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-border">
            <a
              href="#experience"
              className="px-4 sm:px-6 py-3 flex items-center gap-3 text-sm text-foreground border-b border-border/70 sm:border-r hover:bg-muted/60 transition-colors"
            >
              <span className="size-6 rounded-md border border-border bg-popover p-0.5 inline-flex items-center justify-center shrink-0 overflow-hidden">
                <Image
                  src="/images/logo/lydiaXsumeria.png"
                  alt=""
                  width={22}
                  height={22}
                  className="size-full object-contain rounded-[3px]"
                />
              </span>
              <span>
                {locale === "fr" ? (
                  <>
                    Développeur Front-End chez{" "}
                    <strong className="font-semibold">Lydia Solutions</strong>
                  </>
                ) : (
                  <>
                    Front-End Developer at{" "}
                    <strong className="font-semibold">Lydia Solutions</strong>
                  </>
                )}
              </span>
            </a>

            <a
              href="#maths-manager"
              className="px-4 sm:px-6 py-3 flex items-center gap-3 text-sm text-foreground border-b border-border/70 hover:bg-muted/60 transition-colors"
            >
              <span className="size-6 rounded-md border border-foreground bg-foreground p-0.5 inline-flex items-center justify-center shrink-0 overflow-hidden">
                <Image
                  src="/images/logo/mathsManagerIconV2.svg"
                  alt=""
                  width={20}
                  height={20}
                  className="size-full object-contain"
                />
              </span>
              <span>
                {locale === "fr" ? (
                  <>
                    Co-créateur de <strong className="font-semibold">MathsManager</strong>{" "}
                    <span className="text-muted-foreground">(14 000+ exercices)</span>
                  </>
                ) : (
                  <>
                    Co-creator of <strong className="font-semibold">MathsManager</strong>{" "}
                    <span className="text-muted-foreground">(14,000+ exercises)</span>
                  </>
                )}
              </span>
            </a>

            <a
              href="#education"
              className="px-4 sm:px-6 py-3 flex items-center gap-3 text-sm text-foreground border-b sm:border-b-0 border-border/70 sm:border-r hover:bg-muted/60 transition-colors"
            >
              <span className="size-6 rounded-md border border-border bg-popover p-0.5 inline-flex items-center justify-center shrink-0 overflow-hidden">
                <Image
                  src="/images/logo/esgiLogo.png"
                  alt=""
                  width={22}
                  height={22}
                  className="size-full object-contain"
                />
              </span>
              <span>
                {locale === "fr" ? (
                  <>
                    Master 2 Ingénierie du Web ·{" "}
                    <strong className="font-semibold">ESGI Paris</strong>
                  </>
                ) : (
                  <>
                    M.Sc. in Web Engineering ·{" "}
                    <strong className="font-semibold">ESGI Paris</strong>
                  </>
                )}
              </span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="px-4 sm:px-6 py-3 flex items-center justify-between gap-3 text-left text-sm text-foreground hover:bg-muted/60 transition-colors"
            >
              <span className="inline-flex items-center gap-3 min-w-0">
                <span className="size-6 rounded-md border border-border bg-popover inline-flex items-center justify-center shrink-0 text-muted-foreground">
                  <MailStrokeIcon />
                </span>
                <span className="font-mono text-xs truncate">{t.profile.email}</span>
              </span>
              <span className="font-mono text-[11px] text-muted-foreground shrink-0">
                {copied
                  ? locale === "fr"
                    ? "Copiée"
                    : "Copied"
                  : locale === "fr"
                    ? "Copier"
                    : "Copy"}
              </span>
            </button>
          </div>
        </section>
      </div>

      <ChapterBreak />

      {/* 2. Concise Non-Redundant Summary ("En bref") */}
      <div className="rule-row">
        <section
          className="spine"
          aria-labelledby="summary-heading"
        >
          <div className="px-4 sm:px-6 py-4 border-b border-border flex items-baseline justify-between gap-3">
            <h2 id="summary-heading" className="text-lg font-semibold tracking-tight text-foreground">
              {locale === "fr" ? "En bref" : "Overview"}
            </h2>
            <span className="font-mono text-xs text-muted-foreground">
              {locale === "fr" ? "4 ans d’expérience" : "4 years of experience"}
            </span>
          </div>

          <div className="px-4 sm:px-6 py-4 space-y-2 text-sm text-muted-foreground leading-relaxed">
            {locale === "fr" ? (
              <>
                <p>
                  La semaine, je développe des parcours bancaires sur{" "}
                  <strong className="font-semibold text-foreground">Sumeria Web</strong> et le
                  backoffice interne de Lydia Solutions (React 19, TypeScript strict, tests de
                  résilience et mises en production Helm / ArgoCD).
                </p>
                <p>
                  À côté, je développe mes propres produits comme{" "}
                  <strong className="font-semibold text-foreground">MathsManager</strong> et je
                  prends quelques missions sur mesure. L’IA a une vraie place dans mon workflow,
                  cadrée par mes propres outils, mes revues et des tests automatiques : ça me
                  permet d’avancer vite tout en gardant un code propre et fiable.
                </p>
              </>
            ) : (
              <>
                <p>
                  During the week, I build banking flows on{" "}
                  <strong className="font-semibold text-foreground">Sumeria Web</strong> and
                  Lydia Solutions’ internal backoffice (strict React 19 / TypeScript, resilience
                  testing, and Helm / ArgoCD releases).
                </p>
                <p>
                  Alongside my role, I run my own products like{" "}
                  <strong className="font-semibold text-foreground">MathsManager</strong> and take
                  on select custom projects. AI plays a central role in my workflow, bounded by my
                  own tooling, strict reviews, and automated tests so I can ship fast without
                  fragile code.
                </p>
              </>
            )}
          </div>
        </section>
      </div>
    </>
  );
};
