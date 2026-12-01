"use client";

import { useRef, useState } from "react";
import { getTechIcon } from "@/app/_components/TechBadge";
import { useLanguage } from "@/app/_context/LanguageContext";
import { PORTFOLIO_DATA, type SkillRealm } from "@/app/_data/portfolio";
import { cn } from "@/lib/utils";

function getSkillProjectLinks(usedIn: string): { label: string; href: string }[] {
  const links: { label: string; href: string }[] = [];
  if (/Lydia|Sumeria/i.test(usedIn)) links.push({ label: "Lydia Solutions", href: "#experience" });
  if (/Officéo/i.test(usedIn)) links.push({ label: "Officéo", href: "#experience" });
  if (/Tessi/i.test(usedIn)) links.push({ label: "Tessi GED", href: "#experience" });
  if (/MathsManager/i.test(usedIn)) links.push({ label: "MathsManager", href: "#maths-manager" });
  if (/MatchDay/i.test(usedIn)) links.push({ label: "MatchDay", href: "#matchday" });
  if (/HESTIA/i.test(usedIn)) links.push({ label: "HESTIA", href: "#hestia" });
  if (/david-video-motor/i.test(usedIn)) {
    links.push({ label: "david-video-motor", href: "#david-video-motor" });
  }
  if (/david-agent-skills/i.test(usedIn)) {
    links.push({ label: "david-agent-skills", href: "#david-agent-skills" });
  }
  if (/Akai Ito/i.test(usedIn)) links.push({ label: "Akai Ito", href: "#akai-ito" });
  return links;
}

export const Skills = () => {
  const { locale } = useLanguage();
  const t = PORTFOLIO_DATA[locale];
  const [activeRealm, setActiveRealm] = useState<"all" | SkillRealm>("all");
  const [selectedName, setSelectedName] = useState<string>("React 19");
  const usageRef = useRef<HTMLDivElement>(null);

  const handleSelectSkill = (name: string) => {
    setSelectedName(name);

    // Measure after React renders the selected skill’s explanation.
    requestAnimationFrame(() => {
      const usage = usageRef.current;
      if (!usage) return;

      const { top, bottom } = usage.getBoundingClientRect();
      const topInset = Number.parseFloat(getComputedStyle(usage).scrollMarginTop);
      if (top < topInset || bottom > window.innerHeight) {
        usage.scrollIntoView({ block: "start" });
      }
    });
  };

  const flatSkills = t.skillGroups.flatMap((group) =>
    group.items.map((item) => ({ ...item, category: group.category }))
  );

  const activeSkill =
    flatSkills.find((s) => s.name === selectedName) ?? flatSkills[0];
  const relatedLinks = getSkillProjectLinks(activeSkill.usedIn);

  const handleSelectRealm = (realm: "all" | SkillRealm) => {
    setActiveRealm(realm);
    if (realm !== "all" && !activeSkill.realms.includes(realm)) {
      const firstMatch = flatSkills.find((s) => s.realms.includes(realm));
      if (firstMatch) setSelectedName(firstMatch.name);
    }
  };

  return (
    <div id="skills" className="rule-row scroll-mt-16">
      <section className="spine" aria-labelledby="skills-heading">
        <div className="px-4 sm:px-6 py-4 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2
            id="skills-heading"
            className="text-lg font-semibold tracking-tight text-foreground"
          >
            {locale === "fr" ? "Stack & Qualité" : "Stack & Quality"}
          </h2>

          <div
            className="flex flex-wrap gap-1"
            role="group"
            aria-label={locale === "fr" ? "Filtrer les compétences" : "Filter skills by realm"}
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
                    "min-h-11 whitespace-nowrap rounded-md border px-2.5 py-1 text-xs font-mono transition-colors sm:min-h-8",
                    isActive
                      ? "border-foreground bg-foreground text-card font-medium"
                      : "border-border bg-popover text-muted-foreground hover:text-foreground"
                  )}
                >
                  {realm.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Structured 01..04 Table */}
        <div className="divide-y divide-border/70">
          {t.skillGroups.map((group, idx) => (
            <div
              key={group.category}
              className="grid grid-cols-1 sm:grid-cols-[184px_1fr]"
            >
              <div className="px-4 sm:px-6 py-3 font-mono text-xs text-muted-foreground sm:border-r border-border/70">
                0{idx + 1} · {group.category}
              </div>

              <div
                className="px-4 py-3 flex flex-wrap gap-1.5"
                role="group"
                aria-label={group.category}
              >
                {group.items.map((item) => {
                  const isSelected = activeSkill.name === item.name;
                  const matchesRealm =
                    activeRealm === "all" || item.realms.includes(activeRealm);

                  return (
                    <button
                      key={item.name}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => handleSelectSkill(item.name)}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded px-2 py-1 font-mono text-xs transition-colors",
                        isSelected
                          ? "bg-foreground text-card font-medium"
                          : matchesRealm
                            ? "bg-muted text-foreground hover:bg-border/70"
                            : "bg-muted/40 text-muted-foreground opacity-40 hover:opacity-80"
                      )}
                    >
                      <span
                        className={cn(
                          "inline-flex",
                          isSelected && "[&_*]:!text-card"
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

        {/* Contextual Usage Readout Bar */}
        <div
          ref={usageRef}
          aria-live="polite"
          className="scroll-mt-16 px-4 sm:px-6 py-3.5 border-t border-border bg-muted/55 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <div className="text-xs leading-relaxed text-muted-foreground">
            <strong className="font-mono font-semibold text-foreground mr-2">
              {activeSkill.name} :
            </strong>
            <span>{activeSkill.usedIn}</span>
          </div>

          {relatedLinks.length > 0 && (
            <div className="flex flex-wrap gap-1.5 shrink-0">
              {relatedLinks.map((link) => (
                <a
                  key={`${activeSkill.name}-${link.label}`}
                  href={link.href}
                  className="inline-flex items-center gap-1 rounded border border-border bg-popover px-2 py-0.5 font-mono text-[11px] text-foreground hover:border-foreground transition-colors"
                >
                  <span>{link.label}</span>
                  <span aria-hidden="true">→</span>
                </a>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
