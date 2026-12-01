"use client";

import { useState } from "react";
import { useLanguage } from "@/app/_context/LanguageContext";
import { cn } from "@/lib/utils";

interface Scenario {
  id: string;
  tabLabel: { fr: string; en: string };
  activeAgent: "claude" | "codex" | "gemini";
  workspacePath: string;
  skills: string[];
  memoryLine: { fr: string; en: string };
  gate: { fr: string; en: string };
}

const SCENARIOS: Scenario[] = [
  {
    id: "fintech",
    tabLabel: { fr: "Fintech", en: "Fintech" },
    activeAgent: "codex",
    workspacePath: "~/Workspace/repos/front-*",
    skills: ["lydia-start-ticket", "lydia-frontend-code-review", "lydia-before-commit"],
    memoryLine: {
      fr: "experience-log · conserve les solutions déjà vérifiées",
      en: "experience-log · keeps verified solutions",
    },
    gate: {
      fr: "0 warning TS/ESLint · diff validé",
      en: "0 TS/ESLint warning · approved diff",
    },
  },
  {
    id: "mathsmanager",
    tabLabel: { fr: "MathsManager", en: "MathsManager" },
    activeAgent: "claude",
    workspacePath: "~/Perso/repos/maths-manager",
    skills: ["mathsmanager-react-ui", "anti-vibecode", "self-attack", "mathsmanager-release"],
    memoryLine: {
      fr: "experience-log · retrouve les correctifs des bugs passés",
      en: "experience-log · retrieves fixes for past bugs",
    },
    gate: {
      fr: "styleRatchet + Playwright ui:check",
      en: "styleRatchet + Playwright ui:check",
    },
  },
  {
    id: "video",
    tabLabel: { fr: "Vidéo", en: "Video" },
    activeAgent: "claude",
    workspacePath: "~/Perso/repos/david-video-motor",
    skills: ["video-motion-lab", "motion-art-direction"],
    memoryLine: {
      fr: "boxes.json DOM -> planches d’images clés",
      en: "DOM boxes.json -> keyframe contact sheets",
    },
    gate: {
      fr: "contrôle planche avant rendu · -16 LUFS",
      en: "contact-sheet gate · -16 LUFS",
    },
  },
  {
    id: "veille",
    tabLabel: { fr: "Veille · david-veille", en: "Watch · david-veille" },
    activeAgent: "gemini",
    workspacePath: "~/Perso/repos/david-veille",
    skills: ["veille", "research-deep-dive", "motion-art-direction"],
    memoryLine: {
      fr: "rapports ce-qu-on-sait.md : wording cible (MathsManager), formats viraux & veille techno",
      en: "ce-qu-on-sait.md briefs: target copy (MathsManager), viral hooks & tech watch",
    },
    gate: {
      fr: "Apify plafonné · whisper.cpp local · RGPD",
      en: "capped Apify · local whisper.cpp · GDPR",
    },
  },
];

export function AgentSkillsFlow() {
  const { locale } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const current = SCENARIOS[activeIndex];

  const agents: { id: Scenario["activeAgent"]; name: string; x: number }[] = [
    { id: "claude", name: "Claude", x: 60 },
    { id: "codex", name: "Codex", x: 180 },
    { id: "gemini", name: "Gemini", x: 300 },
  ];

  return (
    <div className="w-full rounded-xl border border-border bg-muted/70 p-3 text-left select-none space-y-2.5">
      <div
        className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 pb-2 border-b border-border"
        role="group"
        aria-label={locale === "fr" ? "Exemples de projets" : "Project examples"}
      >
        {SCENARIOS.map((sc, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <button
              key={sc.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setActiveIndex(idx)}
              className={cn(
                "min-h-10 px-2 py-1 rounded-md text-xs transition-colors",
                isSelected
                  ? "bg-foreground text-card font-medium"
                  : "bg-card text-muted-foreground hover:text-foreground border border-border"
              )}
            >
              {sc.tabLabel[locale]}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-3 gap-1.5">
        {agents.map((agent) => {
          const isActive = agent.id === current.activeAgent;
          return (
            <div
              key={agent.id}
              className={cn(
                "flex items-center justify-center gap-1.5 rounded-md border px-2 py-1 font-mono text-xs",
                isActive
                  ? "border-[hsl(var(--accent))] bg-card text-foreground font-medium"
                  : "border-border bg-card/60 text-muted-foreground"
              )}
            >
              <span>{agent.name}</span>
              {isActive && (
                <span className="size-1.5 rounded-full bg-[hsl(var(--accent))] shrink-0" />
              )}
            </div>
          );
        })}
      </div>

      <svg viewBox="0 0 360 56" className="w-full h-12" aria-hidden="true">
        {agents.map((agent) => {
          const isActive = agent.id === current.activeAgent;
          return (
            <path
              key={agent.id}
              d={`M ${agent.x} 2 C ${agent.x} 18, 180 12, 180 22`}
              fill="none"
              stroke={isActive ? "#C8431F" : "#D5CFC2"}
              strokeWidth={isActive ? 1.6 : 1.1}
            />
          );
        })}
        <rect x="122" y="20" width="116" height="22" rx="5" fill="#161514" />
        <text
          x="180"
          y="34.5"
          textAnchor="middle"
          fill="#FAF8F3"
          className="font-mono text-[10px] font-medium"
        >
          agent-router
        </text>
        <line x1="180" y1="42" x2="180" y2="54" stroke="#C8431F" strokeWidth="1.5" />
      </svg>

      <div className="rounded-lg border border-border bg-card p-2.5 space-y-1.5 font-mono text-[11px]">
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-muted-foreground">
          <span className="text-foreground font-medium">{current.workspacePath}</span>
          <span>{current.gate[locale]}</span>
        </div>
        <div className="flex flex-wrap gap-1">
          {current.skills.map((sk) => (
            <span
              key={sk}
              className="rounded bg-muted px-1.5 py-0.5 text-[10.5px] text-foreground"
            >
              {sk}
            </span>
          ))}
        </div>
        <p className="text-muted-foreground text-[10.5px]">{current.memoryLine[locale]}</p>
      </div>
    </div>
  );
}
