"use client";

import { useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { Section } from "@/app/_components/Section";
import { getTechIcon } from "@/app/_components/TechBadge";
import { useLanguage } from "@/app/_context/LanguageContext";
import { PORTFOLIO_DATA, type SkillRealm } from "@/app/_data/portfolio";
import { cn } from "@/lib/utils";

function getSkillProjectLinks(usedIn: string): { label: string; href: string }[] {
  const links: { label: string; href: string }[] = [];
  if (/Lydia|Sumeria/i.test(usedIn)) links.push({ label: "Lydia / Sumeria", href: "#experience" });
  if (/Officéo/i.test(usedIn)) links.push({ label: "Officéo", href: "#experience" });
  if (/Tessi/i.test(usedIn)) links.push({ label: "Tessi GED", href: "#experience" });
  if (/MathsManager/i.test(usedIn)) links.push({ label: "MathsManager", href: "#maths-manager" });
  if (/HESTIA/i.test(usedIn)) links.push({ label: "HESTIA", href: "#hestia" });
  if (/david-video-motor/i.test(usedIn)) {
    links.push({ label: "david-video-motor", href: "#david-video-motor" });
  }
  if (/david-agent-skills/i.test(usedIn)) {
    links.push({ label: "david-agent-skills", href: "#david-agent-skills" });
  }
  if (/MatchDay/i.test(usedIn)) links.push({ label: "MatchDay", href: "#matchday" });
  if (/Akai Ito/i.test(usedIn)) links.push({ label: "Akai Ito", href: "#akai-ito" });
  return links;
}

export const Skills = () => {
  const { locale } = useLanguage();
  const t = PORTFOLIO_DATA[locale];
  const [activeRealm, setActiveRealm] = useState<"all" | SkillRealm>("all");
  const [selectedName, setSelectedName] = useState<string>("React 19");

  const flatSkills = t.skillGroups.flatMap((group) =>
    group.items.map((item) => ({ ...item, category: group.category }))
  );

  const visibleSkills =
    activeRealm === "all"
      ? flatSkills
      : flatSkills.filter((s) => s.realms.includes(activeRealm));

  const activeSkill =
    flatSkills.find((s) => s.name === selectedName) ?? flatSkills[0];
  const activeIdx = visibleSkills.findIndex((s) => s.name === activeSkill.name);
  const relatedLinks = getSkillProjectLinks(activeSkill.usedIn);

  const handleSelectRealm = (realm: "all" | SkillRealm) => {
    setActiveRealm(realm);
    if (realm !== "all" && !activeSkill.realms.includes(realm)) {
      const firstMatch = flatSkills.find((s) => s.realms.includes(realm));
      if (firstMatch) setSelectedName(firstMatch.name);
    }
  };

  const stepSkill = (delta: number) => {
    if (visibleSkills.length === 0) return;
    const base = activeIdx >= 0 ? activeIdx : 0;
    const next = (base + delta + visibleSkills.length) % visibleSkills.length;
    setSelectedName(visibleSkills[next].name);
  };

  return (
    <Section className="flex flex-col items-start space-y-5">
      <div className="w-full flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <h2 className="font-caption font-bold text-3xl sm:text-4xl text-primary">
            {t.sections.skillsTitle}
          </h2>
          <p className="text-sm text-muted-foreground max-w-xl">
            {t.sections.skillsSubtitle}
          </p>
        </div>

        {/* Domain Filter Pills */}
        <div
          className="flex flex-wrap gap-1.5"
          role="group"
          aria-label="Filter skills by product realm"
        >
          {t.sections.skillRealms.map((realm) => {
            const isActive = activeRealm === realm.id;
            return (
              <button
                key={realm.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => handleSelectRealm(realm.id)}
                className={cn(
                  "rounded-full border px-3 py-1 text-xs font-medium transition-colors min-h-[32px]",
                  isActive
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-foreground hover:border-primary/50 hover:text-primary"
                )}
              >
                {realm.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Unified Split Console: Categorized Matrix (Left) + Contextual Inspector (Right) */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-[1.45fr_1fr] gap-5 items-start">
        {/* Matrix Board */}
        <div className="order-2 lg:order-1 rounded-xl border border-border bg-card divide-y divide-border/80 overflow-hidden">
          {t.skillGroups.map((group) => (
            <div
              key={group.category}
              className="p-4 grid grid-cols-1 sm:grid-cols-[156px_1fr] gap-3 items-start"
            >
              <h3 className="text-xs font-mono font-semibold text-muted-foreground pt-1.5">
                {group.category}
              </h3>

              <div className="flex flex-wrap gap-1.5" role="group" aria-label={group.category}>
                {group.items.map((item) => {
                  const isSelected = activeSkill.name === item.name;
                  const matchesRealm =
                    activeRealm === "all" || item.realms.includes(activeRealm);

                  return (
                    <button
                      key={item.name}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSelectedName(item.name)}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 font-mono text-xs transition-all min-h-[32px]",
                        isSelected
                          ? "border-primary bg-primary text-primary-foreground font-semibold shadow-sm"
                          : matchesRealm
                            ? "border-border bg-popover text-foreground hover:border-primary/55 hover:text-primary"
                            : "border-border/50 bg-popover/30 text-muted-foreground opacity-35 hover:opacity-80"
                      )}
                    >
                      <span
                        className={cn(
                          "inline-flex",
                          isSelected && "[&_*]:!text-primary-foreground"
                        )}
                      >
                        {getTechIcon(item.name)}
                      </span>
                      <span>{item.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Sticky Contextual Inspector Card */}
        <aside
          aria-live="polite"
          className="order-1 lg:order-2 lg:sticky lg:top-24 rounded-xl border border-primary/35 bg-popover/95 p-5 shadow-md space-y-4"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-lg border border-border bg-card flex items-center justify-center shrink-0 [&>svg]:size-5">
                {getTechIcon(activeSkill.name)}
              </div>
              <div>
                <span className="font-mono text-[11px] text-muted-foreground block">
                  {activeSkill.category}
                </span>
                <h3 className="font-caption font-bold text-xl text-primary leading-tight">
                  {activeSkill.name}
                </h3>
              </div>
            </div>

            <div className="inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground tabular-nums">
              <button
                type="button"
                aria-label={locale === "fr" ? "Compétence précédente" : "Previous skill"}
                onClick={() => stepSkill(-1)}
                className="size-7 rounded border border-border bg-card hover:text-primary inline-flex items-center justify-center transition-colors"
              >
                <FaChevronLeft size={10} />
              </button>
              <button
                type="button"
                aria-label={locale === "fr" ? "Compétence suivante" : "Next skill"}
                onClick={() => stepSkill(1)}
                className="size-7 rounded border border-border bg-card hover:text-primary inline-flex items-center justify-center transition-colors"
              >
                <FaChevronRight size={10} />
              </button>
            </div>
          </div>

          <p className="text-sm leading-relaxed text-foreground">{activeSkill.usedIn}</p>

          {relatedLinks.length > 0 && (
            <div className="pt-3 border-t border-border/80 space-y-2">
              <span className="font-mono text-[11px] text-muted-foreground block">
                {locale === "fr" ? "Voir en production / projet :" : "Jump to related work:"}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {relatedLinks.map((link) => (
                  <a
                    key={`${activeSkill.name}-${link.label}`}
                    href={link.href}
                    className="inline-flex items-center gap-1 rounded-md border border-border bg-card hover:border-primary/50 px-2.5 py-1 font-mono text-[11px] text-primary transition-colors"
                  >
                    <span>{link.label}</span>
                    <span aria-hidden="true">→</span>
                  </a>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>
    </Section>
  );
};
