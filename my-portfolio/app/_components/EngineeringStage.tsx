"use client";

import { useState } from "react";
import type { Locale } from "@/app/_context/LanguageContext";
import { cn } from "@/lib/utils";

interface EngineeringStageProps {
  activeIndex: number;
  locale: Locale;
}

const EVIDENCE_STEPS = [
  {
    id: "observed",
    fr: "Symptôme isolé : cache portefeuille partagé après switch de compte.",
    en: "Symptom isolated: stale portfolio cache shown after switching accounts.",
    agentAllowed: false,
  },
  {
    id: "inferred",
    fr: "Hypothèse : queryKey sans accountId ni périmètre actif.",
    en: "Hypothesis: queryKey missing active accountId scope.",
    agentAllowed: false,
  },
  {
    id: "fixed",
    fr: "Correctif : clé scopée ['portfolio', accountId, locale] + reset.",
    en: "Fix applied: scoped key ['portfolio', accountId, locale] + reset.",
    agentAllowed: false,
  },
  {
    id: "tested",
    fr: "Test Vitest de non-régression multi-comptes au vert.",
    en: "Multi-account Vitest regression test passing.",
    agentAllowed: true,
  },
  {
    id: "confirmed",
    fr: "Vérifié en préprod : réutilisable automatiquement par les agents.",
    en: "Verified in preprod: unlocked for automatic AI agent reuse.",
    agentAllowed: true,
  },
];

export function EngineeringStage({ activeIndex, locale }: EngineeringStageProps) {
  const [cleanMode, setCleanMode] = useState(true);
  const [ratchetCeiling, setRatchetCeiling] = useState(9);
  const [ratchetBlocked, setRatchetBlocked] = useState(false);
  const [isolatedClient, setIsolatedClient] = useState(true);
  const [evidenceIdx, setEvidenceIdx] = useState(4);

  if (activeIndex === 0) {
    return (
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] text-muted-foreground">
            SeizureStepView.tsx
          </span>
          <div
            className="inline-flex rounded-md border border-border bg-card p-0.5 text-[11px] font-mono"
            role="group"
            aria-label="Code mode"
          >
            <button
              type="button"
              onClick={() => setCleanMode(false)}
              aria-pressed={!cleanMode}
              className={cn(
                "px-2.5 py-1 rounded-sm transition-colors",
                !cleanMode
                  ? "bg-rose-500/20 text-rose-300 font-semibold"
                  : "text-muted-foreground hover:text-primary"
              )}
            >
              {locale === "fr" ? "Ternaires imbriqués" : "Nested ternaries"}
            </button>
            <button
              type="button"
              onClick={() => setCleanMode(true)}
              aria-pressed={cleanMode}
              className={cn(
                "px-2.5 py-1 rounded-sm transition-colors",
                cleanMode
                  ? "bg-emerald-500/20 text-emerald-300 font-semibold"
                  : "text-muted-foreground hover:text-primary"
              )}
            >
              matchQueryStatus
            </button>
          </div>
        </div>

        <pre className="overflow-x-auto rounded-lg border border-border bg-[#0d1117] p-3.5 font-mono text-[11.5px] leading-relaxed text-foreground">
          {cleanMode ? (
            <code>
              <span className="text-sky-300">return</span>{" "}
              <span className="text-amber-200">matchQueryStatus</span>(seizureQuery, {"{\n"}
              {"  "}loading: () =&gt; &lt;<span className="text-emerald-300">SeizureSkeleton</span> /&gt;,{"\n"}
              {"  "}error: (err) =&gt; &lt;<span className="text-emerald-300">SeizureErrorBanner</span> error={"{"}err{"}"} /&gt;,{"\n"}
              {"  "}empty: () =&gt; &lt;<span className="text-emerald-300">EmptySeizureState</span> /&gt;,{"\n"}
              {"  "}success: (items) =&gt; &lt;<span className="text-emerald-300">SeizureTable</span> items={"{"}items{"}"} /&gt;,{"\n"}
              {"}"});
            </code>
          ) : (
            <code>
              <span className="text-sky-300">return</span> isLoading ? &lt;Spinner /&gt; : error ? ({"\n"}
              {"  "}isRetryable ? &lt;RetryBox /&gt; : &lt;Alert /&gt;{"\n"}
              ) : data?.items?.length ? ({"\n"}
              {"  "}data.items.map((x) =&gt; x.active ? &lt;Row .../&gt; : null){"\n"}
              ) : &lt;Empty /&gt;;
            </code>
          )}
        </pre>

        <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-border/80 bg-card/80 px-3 py-2 font-mono text-[11px] tabular-nums">
          <span>
            {cleanMode
              ? locale === "fr"
                ? "118 lignes / max 200 · Common / Features / Utils séparés"
                : "118 lines / 200 max · Common / Features / Utils split"
              : locale === "fr"
                ? "314 lignes (> 200) · eslint no-nested-ternary"
                : "314 lines (> 200) · eslint no-nested-ternary"}
          </span>
          <span className={cleanMode ? "text-emerald-400 font-semibold" : "text-rose-400 font-semibold"}>
            {cleanMode ? "ESLint : 0 warning" : "CI : 2 errors"}
          </span>
        </div>
      </div>
    );
  }

  if (activeIndex === 1) {
    const pct = Math.round((ratchetCeiling / 14) * 100);
    return (
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] text-muted-foreground">
            vitest · styleRatchet.test.ts
          </span>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => {
                setRatchetBlocked(false);
                setRatchetCeiling((c) => Math.max(0, c - 1));
              }}
              className="rounded border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-1 font-mono text-[11px] text-emerald-300 hover:bg-emerald-500/25 transition-colors"
            >
              {locale === "fr" ? "Nettoyer 1 fichier (-1)" : "Clean 1 legacy file (-1)"}
            </button>
            <button
              type="button"
              onClick={() => setRatchetBlocked(true)}
              className="rounded border border-rose-500/40 bg-rose-500/15 px-2.5 py-1 font-mono text-[11px] text-rose-300 hover:bg-rose-500/25 transition-colors"
            >
              {locale === "fr" ? "Tester un écart (+1)" : "Try new exception (+1)"}
            </button>
          </div>
        </div>

        <div className="rounded-lg border border-border bg-[#0d1117] p-3.5 space-y-2.5">
          <div className="flex items-center justify-between font-mono text-xs tabular-nums">
            <span className="text-muted-foreground">
              {locale === "fr" ? "Plafond d’exceptions autorisé" : "Allowed legacy ceiling"}
            </span>
            <span className="text-primary font-semibold">{ratchetCeiling} / 14</span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-card overflow-hidden border border-border">
            <div
              className={cn(
                "h-full transition-all duration-300",
                ratchetBlocked ? "bg-rose-500" : "bg-emerald-400"
              )}
              style={{ width: `${pct}%` }}
            />
          </div>
          <p
            className={cn(
              "font-mono text-[11px]",
              ratchetBlocked ? "text-rose-300" : "text-emerald-300"
            )}
          >
            {ratchetBlocked
              ? locale === "fr"
                ? `CI BLOQUÉE : ${ratchetCeiling + 1} exceptions détectées pour un plafond verrouillé à ${ratchetCeiling}.`
                : `CI BLOCKED: ${ratchetCeiling + 1} exceptions found against locked ceiling ${ratchetCeiling}.`
              : ratchetCeiling === 0
                ? locale === "fr"
                  ? " Dette résorbée : 0 exception restante, verrouillée en CI."
                  : "Debt cleared: 0 exceptions remaining, locked in CI."
                : locale === "fr"
                  ? `Plafond abaissé automatiquement à ${ratchetCeiling} : retour en arrière impossible.`
                  : `Ceiling ratcheted down to ${ratchetCeiling}: regressions cannot merge.`}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2 font-mono text-[11px] tabular-nums">
          <div className="rounded-md border border-border bg-card/80 px-2.5 py-1.5 text-center">
            <span className="text-emerald-400 block font-semibold">≥ 4.5:1</span>
            <span className="text-muted-foreground text-[10px]">WCAG AA axe</span>
          </div>
          <div className="rounded-md border border-border bg-card/80 px-2.5 py-1.5 text-center">
            <span className="text-emerald-400 block font-semibold">≥ 44 px</span>
            <span className="text-muted-foreground text-[10px]">Tap targets</span>
          </div>
          <div className="rounded-md border border-border bg-card/80 px-2.5 py-1.5 text-center">
            <span className="text-emerald-400 block font-semibold">0 px</span>
            <span className="text-muted-foreground text-[10px]">Overflow X</span>
          </div>
        </div>
      </div>
    );
  }

  if (activeIndex === 2) {
    return (
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] text-muted-foreground">
            Orval OpenAPI + TanStack Query
          </span>
          <div className="inline-flex rounded-md border border-border bg-card p-0.5 font-mono text-[11px]">
            <button
              type="button"
              onClick={() => setIsolatedClient(false)}
              aria-pressed={!isolatedClient}
              className={cn(
                "px-2.5 py-1 rounded-sm transition-colors",
                !isolatedClient
                  ? "bg-rose-500/20 text-rose-300 font-semibold"
                  : "text-muted-foreground hover:text-primary"
              )}
            >
              {locale === "fr" ? "Client partagé (risque)" : "Shared client (risk)"}
            </button>
            <button
              type="button"
              onClick={() => setIsolatedClient(true)}
              aria-pressed={isolatedClient}
              className={cn(
                "px-2.5 py-1 rounded-sm transition-colors",
                isolatedClient
                  ? "bg-emerald-500/20 text-emerald-300 font-semibold"
                  : "text-muted-foreground hover:text-primary"
              )}
            >
              {locale === "fr" ? "Clients isolés" : "Scoped clients"}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 rounded-lg border border-border bg-[#0d1117] p-3.5 font-mono text-[11px]">
          <div className="rounded-md border border-border bg-card/80 p-2.5 space-y-1">
            <span className="text-sky-300 font-semibold block">adminHttpClient</span>
            <span className="text-muted-foreground block">
              {locale === "fr" ? "Périmètre : supervision globale" : "Scope: global backoffice"}
            </span>
            <span className="text-primary block">{'["seizures", "list", filters]'}</span>
          </div>

          <div
            className={cn(
              "rounded-md border p-2.5 space-y-1",
              isolatedClient
                ? "border-emerald-500/40 bg-emerald-500/10"
                : "border-rose-500/50 bg-rose-500/10"
            )}
          >
            <span
              className={cn(
                "font-semibold block",
                isolatedClient ? "text-emerald-300" : "text-rose-300"
              )}
            >
              {isolatedClient ? "scopedUserClient(userId)" : "adminHttpClient (pollué)"}
            </span>
            <span className="text-muted-foreground block">
              {isolatedClient
                ? locale === "fr"
                  ? "Périmètre : isolé par compte"
                  : "Scope: strict per-user instance"
                : locale === "fr"
                  ? "Fuite possible vers l’appel suivant"
                  : "Context bleeds into next call"}
            </span>
            <span className="text-primary block">
              {isolatedClient ? '["portfolio", userId, locale]' : '["portfolio"]'}
            </span>
          </div>
        </div>

        <p
          className={cn(
            "rounded-md border px-3 py-2 font-mono text-[11px]",
            isolatedClient
              ? "border-border/80 bg-card/80 text-emerald-300"
              : "border-rose-500/40 bg-rose-500/10 text-rose-300"
          )}
        >
          {isolatedClient
            ? locale === "fr"
              ? "Aucun contexte utilisateur ne persiste sur le client global ; retries bornés sur mutations."
              : "Zero user context persists on the global client; bounded retries on mutations."
            : locale === "fr"
              ? "Sans séparation d’instance et de clé de cache, un changement de fiche peut lire l’ancien compte."
              : "Without split instances and scoped keys, switching profiles risks stale cross-account reads."}
        </p>
      </div>
    );
  }

  const step = EVIDENCE_STEPS[evidenceIdx];
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] text-muted-foreground">
          .exclude/experiences/INDEX.md
        </span>
        <span
          className={cn(
            "rounded px-2 py-0.5 font-mono text-[10.5px] font-semibold",
            step.agentAllowed
              ? "bg-emerald-500/20 text-emerald-300"
              : "bg-amber-500/20 text-amber-300"
          )}
        >
          {step.agentAllowed
            ? locale === "fr"
              ? "Réutilisable par l’IA"
              : "AI reuse unlocked"
            : locale === "fr"
              ? "Vérification requise"
              : "Verification required"}
        </span>
      </div>

      <div className="grid grid-cols-5 gap-1" role="tablist" aria-label="Evidence level">
        {EVIDENCE_STEPS.map((s, idx) => {
          const active = idx === evidenceIdx;
          const passed = idx <= evidenceIdx;
          return (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setEvidenceIdx(idx)}
              className={cn(
                "rounded-md border px-1.5 py-2 font-mono text-[10.5px] transition-colors truncate",
                active
                  ? "border-primary bg-primary text-primary-foreground font-semibold"
                  : passed
                    ? "border-emerald-500/35 bg-emerald-500/10 text-emerald-300"
                    : "border-border bg-card text-muted-foreground hover:text-primary"
              )}
            >
              {s.id}
            </button>
          );
        })}
      </div>

      <div className="rounded-lg border border-border bg-[#0d1117] p-3.5 space-y-1.5">
        <p className="font-mono text-[11px] text-primary font-semibold">
          status: {step.id}
        </p>
        <p className="text-xs text-foreground leading-relaxed">{step[locale]}</p>
      </div>
    </div>
  );
}
