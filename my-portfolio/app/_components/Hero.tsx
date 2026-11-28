"use client";

import { Section } from "@/app/_components/Section";
import { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { buttonVariants } from "@/components/ui/button";
import Link from "next/link";
import { useLanguage } from "@/app/_context/LanguageContext";
import { PORTFOLIO_DATA } from "@/app/_data/portfolio";

const InlineBadge = ({ className, ...props }: ComponentPropsWithoutRef<"span">) => (
  <span
    className={cn(
      "bg-card hover:bg-accent/40 border border-border font-mono text-xs transition-colors rounded px-1.5 py-0.5 text-primary mx-1 inline-flex items-center gap-1.5 align-baseline whitespace-nowrap",
      className
    )}
    {...props}
  />
);

export const Hero = () => {
  const { locale } = useLanguage();
  const t = PORTFOLIO_DATA[locale];

  return (
    <Section className="flex flex-col gap-6 pt-4">
      <div className="flex max-md:flex-col-reverse items-center md:items-start justify-between gap-8">
        <div className="flex-[2.4] flex flex-col gap-3">
          <p className="inline-flex items-center gap-2 self-start font-mono text-xs text-muted-foreground tabular-nums">
            <span className="size-2 rounded-full bg-emerald-400 shrink-0" aria-hidden="true" />
            <span>{t.hero.eyebrow}</span>
          </p>

          <div className="space-y-1">
            <h1 className="font-caption font-bold text-4xl sm:text-5xl text-primary tracking-tight">
              {t.hero.name}
            </h1>
            <p className="text-xl sm:text-2xl font-caption font-semibold text-foreground/95">
              {t.hero.role}
            </p>
          </div>

          <p className="text-sm sm:text-base leading-relaxed text-foreground max-w-2xl">
            {t.hero.intro}
          </p>

          <p className="text-sm leading-7 text-muted-foreground">
            {t.hero.currentContext.prefix}{" "}
            <strong className="text-primary font-medium">{t.hero.currentContext.degree}</strong>{" "}
            <Link href="https://www.esgi.fr/" target="_blank" rel="noopener noreferrer">
              <InlineBadge>
                <Image
                  src="/images/logo/esgiLogo.png"
                  alt=""
                  width={13}
                  height={13}
                  className="rounded-sm"
                />
                <span>{t.hero.currentContext.school}</span>
              </InlineBadge>
            </Link>
            {t.hero.currentContext.middle}
            <Link href="https://www.sumeria.eu/" target="_blank" rel="noopener noreferrer">
              <InlineBadge>
                <Image
                  src="/images/logo/lydiaXsumeria.png"
                  alt=""
                  width={13}
                  height={13}
                  className="rounded-sm"
                />
                <span>{t.hero.currentContext.company}</span>
              </InlineBadge>
            </Link>{" "}
            <span className="tabular-nums">{t.hero.currentContext.suffix}</span>
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#projects"
              className={cn(buttonVariants({ variant: "default" }), "h-10 px-4 text-sm font-medium")}
            >
              {t.hero.exploreProjectsLabel}
            </a>
            <Link
              href="/cv"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "h-10 px-4 text-sm font-medium gap-1.5"
              )}
            >
              <span>{t.hero.viewCvLabel}</span>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M7 17L17 7M17 7H8M17 7V16"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>
        </div>

        <div className="shrink-0">
          <Image
            src="/images/HeroPics2.JPEG"
            alt="David Meguira"
            width={184}
            height={184}
            priority
            fetchPriority="high"
            className="rounded-full object-cover border-2 border-border shadow-md size-36 sm:size-44"
          />
        </div>
      </div>

      {/* Above-the-fold Quick Jump Index (NN/g 74% first-screen attention) */}
      <nav
        aria-label={locale === "fr" ? "Accès rapide" : "Quick jump"}
        className="flex flex-wrap items-center gap-1.5 pt-3 border-t border-border/60 text-xs"
      >
        <span className="font-mono text-[11px] text-muted-foreground mr-1">
          {locale === "fr" ? "Accès direct :" : "Quick jump:"}
        </span>
        <a
          href="#experience"
          className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/35 bg-card px-2.5 py-1 font-medium text-primary hover:border-primary/60 transition-colors"
        >
          <Image
            src="/images/logo/lydiaXsumeria.png"
            alt=""
            width={14}
            height={14}
            className="rounded-sm"
          />
          <span>Lydia Solutions</span>
        </a>
        {t.projects.map((p) => (
          <a
            key={p.id}
            href={`#${p.id}`}
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-card/70 hover:bg-card hover:border-primary/50 px-2.5 py-1 text-foreground hover:text-primary transition-colors"
          >
            {p.logo && (
              <Image
                src={p.logo}
                alt=""
                width={14}
                height={14}
                className="size-3.5 rounded-sm object-contain"
              />
            )}
            <span>{p.id === "hestia" ? "HESTIA (NASA)" : p.name}</span>
          </a>
        ))}
      </nav>
    </Section>
  );
};
