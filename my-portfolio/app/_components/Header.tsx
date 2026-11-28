"use client";

import { Section } from "@/app/_components/Section";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { GithubIcon } from "@/app/_components/icons/GithubIcon";
import { LinkedinIcon } from "@/app/_components/icons/LinkedinIcon";
import { EmailIcon } from "@/app/_components/icons/EmailIcon";
import Link from "next/link";
import { useLanguage } from "@/app/_context/LanguageContext";
import { PORTFOLIO_DATA } from "@/app/_data/portfolio";

export const Header = () => {
  const { locale, setLocale } = useLanguage();
  const t = PORTFOLIO_DATA[locale];

  return (
    <header className="sticky top-0 py-3 bg-background/85 backdrop-blur-md border-b border-border/60 z-30">
      <Section className="flex items-center gap-3">
        <nav className="flex items-center gap-3 sm:gap-5 overflow-x-auto no-scrollbar">
          <a
            href="#projects"
            className="text-xs sm:text-sm text-foreground hover:text-primary transition-colors whitespace-nowrap py-1"
          >
            {t.nav.projects}
          </a>
          <a
            href="#experience"
            className="text-xs sm:text-sm text-foreground hover:text-primary transition-colors whitespace-nowrap py-1"
          >
            {t.nav.experience}
          </a>
          <a
            href="#engineering"
            className="text-xs sm:text-sm text-foreground hover:text-primary transition-colors whitespace-nowrap py-1 max-sm:hidden"
          >
            {t.nav.engineering}
          </a>
          <a
            href="#skills"
            className="text-xs sm:text-sm text-foreground hover:text-primary transition-colors whitespace-nowrap py-1 max-sm:hidden"
          >
            {t.nav.skills}
          </a>
          <Link
            href="/cv"
            className="text-xs sm:text-sm font-medium text-primary hover:underline underline-offset-4 whitespace-nowrap py-1"
          >
            {t.nav.cv}
          </Link>
        </nav>

        <div className="flex-1" />

        {/* Language toggle FR / EN */}
        <div
          className="inline-flex items-center rounded-md border border-border bg-card p-0.5"
          role="group"
          aria-label="Language selector"
        >
          <button
            type="button"
            onClick={() => setLocale("fr")}
            aria-pressed={locale === "fr"}
            className={cn(
              "px-2 py-1 text-xs font-mono rounded-sm transition-colors min-w-[30px]",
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
              "px-2 py-1 text-xs font-mono rounded-sm transition-colors min-w-[30px]",
              locale === "en"
                ? "bg-primary text-primary-foreground font-semibold"
                : "text-muted-foreground hover:text-primary"
            )}
          >
            EN
          </button>
        </div>

        <ul className="flex items-center gap-1.5">
          <li>
            <Link
              href={t.profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className={cn(buttonVariants({ variant: "outline" }), "size-8 p-0")}
            >
              <GithubIcon size={15} className="text-foreground" />
            </Link>
          </li>
          <li>
            <Link
              href={t.profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className={cn(buttonVariants({ variant: "outline" }), "size-8 p-0")}
            >
              <LinkedinIcon size={15} className="text-foreground" />
            </Link>
          </li>
          <li>
            <a
              href={`mailto:${t.profile.email}`}
              aria-label="Email"
              className={cn(buttonVariants({ variant: "outline" }), "size-8 p-0")}
            >
              <EmailIcon size={15} className="text-foreground" />
            </a>
          </li>
        </ul>
      </Section>
    </header>
  );
};
