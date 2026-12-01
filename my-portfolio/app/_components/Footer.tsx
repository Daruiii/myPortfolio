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
    <footer className="rule-row">
      <div className="spine bg-muted/75 px-6 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-sm font-semibold text-foreground">
            {locale === "fr"
              ? "Échanger autour d’un produit ou de la suite"
              : "Get in touch about product engineering or future roles"}
          </p>
          <p className="text-xs text-muted-foreground">
            {locale === "fr"
              ? "Réponse directe par e-mail · CV A4 vectoriel imprimable en un clic."
              : "Direct email reply · Printable A4 vector resume in one click."}
          </p>
        </div>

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
            href="/cv"
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-popover px-3 py-2 text-xs font-medium text-foreground hover:border-foreground transition-colors"
          >
            <span>{locale === "fr" ? "Ouvrir le CV A4" : "Open A4 Resume"}</span>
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

          <Link
            href={t.profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-lg border border-border bg-popover px-3 py-2 text-xs font-medium text-foreground hover:border-foreground transition-colors"
          >
            <span>LinkedIn</span>
          </Link>
        </div>
      </div>
    </footer>
  );
};
