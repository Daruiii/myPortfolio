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
    let statusSummary = "118 lines / 200 max · Common / Features / Utils split";
    if (cleanMode && locale === "fr") {
      statusSummary = "118 lignes / max 200 · Common / Features / Utils séparés";
    } else if (!cleanMode && locale === "fr") {
      statusSummary = "314 lignes (> 200) · eslint no-nested-ternary";
    } else if (!cleanMode) {
      statusSummary = "314 lines (> 200) · eslint no-nested-ternary";
    }

    return (
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs text-muted-foreground">
            SeizureStepView.tsx
          </span>
          <div
            className="inline-flex rounded-md border border-border bg-muted p-0.5 text-xs font-mono"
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
                  ? "bg-popover text-[hsl(var(--accent))] font-medium shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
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
                  ? "bg-foreground text-card font-medium"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              matchQueryStatus
            </button>
          </div>
        </div>

        <pre className="overflow-x-auto rounded-lg border border-foreground/90 bg-[#141518] p-3.5 font-mono text-xs leading-relaxed text-[#F5F2EA]">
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

        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-muted/60 px-3 py-2 font-mono text-xs">
          <span className="text-muted-foreground">{statusSummary}</span>
          <span
            className={cn(
              "font-medium",
              cleanMode ? "text-foreground" : "text-[hsl(var(--accent))]"
            )}
          >
            {cleanMode ? "ESLint : 0 warning" : "CI : 2 errors"}
          </span>
        </div>
      </div>
    );
  }

  if (activeIndex === 1) {
    const pct = Math.round((ratchetCeiling / 14) * 100);
    let ratchetMessage = `Ceiling ratcheted down to ${ratchetCeiling}: regressions cannot merge.`;
    if (ratchetBlocked) {
      ratchetMessage =
        locale === "fr"
          ? `CI bloquée : ${ratchetCeiling + 1} exceptions détectées pour un plafond verrouillé à ${ratchetCeiling}.`
          : `CI blocked: ${ratchetCeiling + 1} exceptions found against locked ceiling ${ratchetCeiling}.`;
    } else if (ratchetCeiling === 0) {
      ratchetMessage =
        locale === "fr"
          ? "Dette résorbée : 0 exception restante, verrouillée en CI."
          : "Debt cleared: 0 exceptions remaining, locked in CI.";
    } else if (locale === "fr") {
      ratchetMessage = `Plafond abaissé automatiquement à ${ratchetCeiling} : retour en arrière impossible.`;
    }

    return (
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs text-muted-foreground">
            vitest · styleRatchet.test.ts
          </span>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => {
                setRatchetBlocked(false);
                setRatchetCeiling((c) => Math.max(0, c - 1));
              }}
              className="rounded-md border border-border bg-muted px-2.5 py-1 font-mono text-xs text-foreground hover:border-foreground transition-colors"
            >
              {locale === "fr" ? "Nettoyer 1 fichier (-1)" : "Clean 1 legacy file (-1)"}
            </button>
            <button
              type="button"
              onClick={() => setRatchetBlocked(true)}
              className="rounded-md border border-border bg-muted px-2.5 py-1 font-mono text-xs text-[hsl(var(--accent))] hover:border-[hsl(var(--accent))] transition-colors"
            >
              {locale === "fr" ? "Tester un écart (+1)" : "Try new exception (+1)"}
            </button>
          </div>
        </div>

        <div className="rounded-lg border border-border bg-muted/60 p-3.5 space-y-2.5">
          <div className="flex items-center justify-between font-mono text-xs">
            <span className="text-muted-foreground">
              {locale === "fr" ? "Plafond d’exceptions autorisé" : "Allowed legacy ceiling"}
            </span>
            <span className="text-foreground font-semibold">{ratchetCeiling} / 14</span>
          </div>
          <div className="h-2 w-full rounded-full bg-card overflow-hidden border border-border">
            <div
              className={cn(
                "h-full transition-all duration-300",
                ratchetBlocked ? "bg-[hsl(var(--accent))]" : "bg-foreground"
              )}
              style={{ width: `${pct}%` }}
            />
          </div>
          <p
            className={cn(
              "font-mono text-xs",
              ratchetBlocked ? "text-[hsl(var(--accent))]" : "text-foreground"
            )}
          >
            {ratchetMessage}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2 font-mono text-xs">
          <div className="rounded-lg border border-border bg-muted/40 px-2.5 py-2 text-center">
            <span className="text-foreground block font-semibold">≥ 4.5:1</span>
            <span className="text-muted-foreground text-[11px]">WCAG AA axe</span>
          </div>
          <div className="rounded-lg border border-border bg-muted/40 px-2.5 py-2 text-center">
            <span className="text-foreground block font-semibold">≥ 44 px</span>
            <span className="text-muted-foreground text-[11px]">Tap targets</span>
          </div>
          <div className="rounded-lg border border-border bg-muted/40 px-2.5 py-2 text-center">
            <span className="text-foreground block font-semibold">0 px</span>
            <span className="text-muted-foreground text-[11px]">Overflow X</span>
          </div>
        </div>
      </div>
    );
  }

  if (activeIndex === 2) {
    let clientNote = "Zero user context persists on the global client; bounded retries on mutations.";
    if (isolatedClient && locale === "fr") {
      clientNote = "Aucun contexte utilisateur ne persiste sur le client global ; retries bornés sur mutations.";
    } else if (!isolatedClient && locale === "fr") {
      clientNote = "Sans séparation d’instance et de clé de cache, un changement de fiche peut lire l’ancien compte.";
    } else if (!isolatedClient) {
      clientNote = "Without split instances and scoped keys, switching profiles risks stale cross-account reads.";
    }

    return (
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs text-muted-foreground">
            Orval OpenAPI + TanStack Query
          </span>
          <div className="inline-flex rounded-md border border-border bg-muted p-0.5 font-mono text-xs">
            <button
              type="button"
              onClick={() => setIsolatedClient(false)}
              aria-pressed={!isolatedClient}
              className={cn(
                "px-2.5 py-1 rounded-sm transition-colors",
                !isolatedClient
                  ? "bg-popover text-[hsl(var(--accent))] font-medium shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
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
                  ? "bg-foreground text-card font-medium"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {locale === "fr" ? "Clients isolés" : "Scoped clients"}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-mono text-xs">
          <div className="rounded-lg border border-border bg-muted/60 p-3 space-y-1">
            <span className="text-foreground font-semibold block">adminHttpClient</span>
            <span className="text-muted-foreground block">
              {locale === "fr" ? "Périmètre : supervision globale" : "Scope: global backoffice"}
            </span>
            <span className="text-foreground block">{'["seizures", "list", filters]'}</span>
          </div>

          <div
            className={cn(
              "rounded-lg border p-3 space-y-1",
              isolatedClient
                ? "border-foreground/40 bg-muted/60"
                : "border-[hsl(var(--accent))] bg-[hsl(var(--accent))]/5"
            )}
          >
            <span
              className={cn(
                "font-semibold block",
                isolatedClient ? "text-foreground" : "text-[hsl(var(--accent))]"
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
            <span className="text-foreground block">
              {isolatedClient ? '["portfolio", userId, locale]' : '["portfolio"]'}
            </span>
          </div>
        </div>

        <p
          className={cn(
            "rounded-lg border px-3 py-2 font-mono text-xs",
            isolatedClient
              ? "border-border bg-muted/50 text-muted-foreground"
              : "border-[hsl(var(--accent))]/50 bg-[hsl(var(--accent))]/5 text-[hsl(var(--accent))]"
          )}
        >
          {clientNote}
        </p>
      </div>
    );
  }

  const step = EVIDENCE_STEPS[evidenceIdx];
  let badgeLabel = "Verification required";
  if (step.agentAllowed && locale === "fr") badgeLabel = "Réutilisable par l’IA";
  else if (step.agentAllowed) badgeLabel = "AI reuse unlocked";
  else if (locale === "fr") badgeLabel = "Vérification requise";

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-xs text-muted-foreground">
          .exclude/experiences/INDEX.md
        </span>
        <span
          className={cn(
            "rounded px-2 py-0.5 font-mono text-xs font-medium",
            step.agentAllowed
              ? "bg-foreground text-card"
              : "bg-muted text-[hsl(var(--accent))]"
          )}
        >
          {badgeLabel}
        </span>
      </div>

      <div className="grid grid-cols-5 gap-1" role="tablist" aria-label="Evidence level">
        {EVIDENCE_STEPS.map((s, idx) => {
          const active = idx === evidenceIdx;
          const passed = idx < evidenceIdx;
          return (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setEvidenceIdx(idx)}
              className={cn(
                "rounded-md border px-1.5 py-2 font-mono text-[11px] transition-colors truncate",
                active
                  ? "border-foreground bg-foreground text-card font-medium"
                  : passed
                    ? "border-foreground/30 bg-muted text-foreground"
                    : "border-border bg-popover text-muted-foreground hover:text-foreground"
              )}
            >
              {s.id}
            </button>
          );
        })}
      </div>

      <div className="rounded-lg border border-border bg-muted/60 p-3.5 space-y-1">
        <p className="font-mono text-xs text-foreground font-semibold">status: {step.id}</p>
        <p className="text-xs text-muted-foreground leading-relaxed">{step[locale]}</p>
      </div>
    </div>
  );
}
