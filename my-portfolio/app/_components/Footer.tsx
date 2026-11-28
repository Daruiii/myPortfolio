"use client";

import { Section } from "@/app/_components/Section";
import { GithubIcon } from "@/app/_components/icons/GithubIcon";
import { LinkedinIcon } from "@/app/_components/icons/LinkedinIcon";
import { EmailIcon } from "@/app/_components/icons/EmailIcon";
import Link from "next/link";
import { useLanguage } from "@/app/_context/LanguageContext";
import { PORTFOLIO_DATA } from "@/app/_data/portfolio";

export const Footer = () => {
  const { locale } = useLanguage();
  const t = PORTFOLIO_DATA[locale];

  return (
    <footer className="border-t border-border/60 bg-popover/40 py-8 mt-12">
      <Section className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
        <div className="text-center sm:text-left space-y-0.5">
          <p className="text-primary font-medium">David Meguira · davidmgr.fr</p>
          <p>
            {locale === "fr"
              ? "Construit avec Next.js, TypeScript et Tailwind CSS"
              : "Built with Next.js, TypeScript, and Tailwind CSS"}
          </p>
        </div>

        <div className="flex items-center gap-4">
          <Link href="/cv" className="text-foreground hover:text-primary transition-colors font-medium">
            {t.nav.cv}
          </Link>
          <Link
            href={t.profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-foreground hover:text-primary transition-colors"
          >
            <GithubIcon size={18} />
          </Link>
          <Link
            href={t.profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-foreground hover:text-primary transition-colors"
          >
            <LinkedinIcon size={18} />
          </Link>
          <a
            href={`mailto:${t.profile.email}`}
            aria-label="Email"
            className="text-foreground hover:text-primary transition-colors"
          >
            <EmailIcon size={18} />
          </a>
        </div>
      </Section>
    </footer>
  );
};
