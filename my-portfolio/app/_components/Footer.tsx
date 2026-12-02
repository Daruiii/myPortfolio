"use client";

import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/app/_context/LanguageContext";
import { PORTFOLIO_DATA } from "@/app/_data/portfolio";
import {
  ArrowUpRightIcon,
  CheckStrokeIcon,
  CopyStrokeIcon,
} from "@/app/_components/StrokeIcons";

export const Footer = () => {
  const { locale } = useLanguage();
  const t = PORTFOLIO_DATA[locale];
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(t.profile.email).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer id="contact" className="rule-row scroll-mt-16">
      <div className="spine bg-muted/65">
        <div className="px-4 sm:px-6 py-4 border-b border-border flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            {locale === "fr" ? "Travailler ensemble" : "Work together"}
          </h2>
          <span className="font-mono text-xs text-muted-foreground">
            {locale === "fr"
              ? "Réponse rapide par e-mail ou LinkedIn"
              : "Direct reply via email or LinkedIn"}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 border-b border-border divide-y sm:divide-y-0 sm:divide-x divide-border">
          <div className="px-4 sm:px-6 py-4 space-y-1.5">
            <span className="font-mono text-[11px] text-[hsl(var(--accent))] block">
              {locale === "fr" ? "01 · Missions choisies" : "01 · Select freelance work"}
            </span>
            <h3 className="text-sm font-semibold text-foreground">
              {locale === "fr"
                ? "Un produit ou une interface à sortir proprement"
                : "A product or interface to ship cleanly"}
            </h3>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {locale === "fr"
                ? "Dispo sur quelques créneaux à côté pour construire un MVP web ou mobile complet, reprendre un front React / Next.js exigeant ou produire une vidéo de démo en code (60 fps)."
                : "Available on select slots alongside my role to build a complete web or mobile MVP, overhaul a demanding React / Next.js frontend, or render a 60fps code-driven product film."}
            </p>
          </div>

          <div className="px-4 sm:px-6 py-4 space-y-1.5">
            <span className="font-mono text-[11px] text-[hsl(var(--accent))] block">
              02 · MathsManager
            </span>
            <h3 className="text-sm font-semibold text-foreground">
              {locale === "fr"
                ? "Enseignants, prépas & organismes"
                : "Teachers, prep classes & institutions"}
            </h3>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {locale === "fr"
                ? "Essai direct de la plateforme sur mathsmanager.fr, ou déploiement d’un portail dédié en marque blanche sous le nom de votre établissement."
                : "Try the platform directly on mathsmanager.fr, or deploy a dedicated white-label partner portal under your institution’s own brand."}
            </p>
          </div>
        </div>

        <div className="px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 rounded-lg border border-foreground bg-foreground px-3 py-2 text-xs font-semibold text-card hover:bg-foreground/90 transition-colors"
            >
              {copied ? <CheckStrokeIcon /> : <CopyStrokeIcon />}
              <span>
                {copied
                  ? locale === "fr"
                    ? "Adresse copiée"
                    : "Email copied"
                  : `${locale === "fr" ? "Copier" : "Copy"} ${t.profile.email}`}
              </span>
            </button>

            <Link
              href={t.profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-border bg-popover px-3 py-2 text-xs font-medium text-foreground hover:border-foreground transition-colors"
            >
              <span>LinkedIn</span>
            </Link>

            <Link
              href="https://mathsmanager.fr/home"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-popover px-3 py-2 text-xs font-medium text-foreground hover:border-foreground transition-colors"
            >
              <span>mathsmanager.fr</span>
              <ArrowUpRightIcon />
            </Link>

            <Link
              href={t.profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-border bg-popover px-3 py-2 text-xs font-medium text-foreground hover:border-foreground transition-colors"
            >
              <span>GitHub</span>
            </Link>
          </div>

          <Link
            href="/cv"
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-popover px-3 py-2 text-xs font-medium text-muted-foreground hover:text-foreground hover:border-foreground transition-colors"
          >
            <span>{locale === "fr" ? "CV A4 (PDF)" : "A4 Resume"}</span>
            <ArrowUpRightIcon />
          </Link>
        </div>
      </div>
    </footer>
  );
};
