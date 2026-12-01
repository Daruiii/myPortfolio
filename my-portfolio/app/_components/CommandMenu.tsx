"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/app/_context/LanguageContext";
import { PORTFOLIO_DATA } from "@/app/_data/portfolio";
import {
  ArrowUpRightIcon,
  CheckStrokeIcon,
  CloseStrokeIcon,
  CopyStrokeIcon,
  SearchStrokeIcon,
} from "@/app/_components/StrokeIcons";

export const OPEN_PROJECT_EVENT = "portfolio:open-project";

type CommandAction =
  | { kind: "copy-email" }
  | { kind: "open-cv" }
  | { kind: "toggle-lang" }
  | { kind: "jump"; targetId: string; projectId?: string };

interface CommandItem {
  id: string;
  group: string;
  label: string;
  hint: string;
  action: CommandAction;
}

export function CommandMenu({
  openSignal,
  onResetSignal,
}: {
  openSignal: number;
  onResetSignal: () => void;
}) {
  const { locale, setLocale } = useLanguage();
  const t = PORTFOLIO_DATA[locale];
  const router = useRouter();
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (openSignal <= 0) return;
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
      requestAnimationFrame(() => inputRef.current?.focus());
    }
    onResetSignal();
  }, [openSignal, onResetSignal]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        const dialog = dialogRef.current;
        if (!dialog) return;
        if (dialog.open) {
          dialog.close();
        } else {
          setQuery("");
          dialog.showModal();
          requestAnimationFrame(() => inputRef.current?.focus());
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Fallback for <dialog closedby="any"> in Safari (modern-web-guidance: light-dismiss-a-dialog)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const outside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onDown = (e: PointerEvent) => {
      pressedOutside = outside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && outside(e)) {
        dialog.close();
      }
    };

    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  const items: CommandItem[] = useMemo(() => {
    const actionsGroup = locale === "fr" ? "Actions rapides" : "Quick actions";
    const navGroup = "Sections";
    const projGroup = locale === "fr" ? "Réalisations" : "Projects";

    let copyHint = "Enter";
    if (copied && locale === "fr") copyHint = "Copiée";
    else if (copied) copyHint = "Copied";

    return [
      {
        id: "copy-email",
        group: actionsGroup,
        label:
          locale === "fr"
            ? "Copier l’adresse e-mail (davidmeguira6@gmail.com)"
            : "Copy email address (davidmeguira6@gmail.com)",
        hint: copyHint,
        action: { kind: "copy-email" },
      },
      {
        id: "open-cv",
        group: actionsGroup,
        label:
          locale === "fr"
            ? "Ouvrir le CV A4 imprimable (PDF)"
            : "Open printable A4 Resume (PDF)",
        hint: "/cv",
        action: { kind: "open-cv" },
      },
      {
        id: "switch-lang",
        group: actionsGroup,
        label:
          locale === "fr"
            ? "Passer le site en anglais (EN)"
            : "Switch language to French (FR)",
        hint: locale === "fr" ? "EN" : "FR",
        action: { kind: "toggle-lang" },
      },
      {
        id: "sec-hero",
        group: navGroup,
        label: locale === "fr" ? "Profil & En bref" : "Profile & Summary",
        hint: "#hero",
        action: { kind: "jump", targetId: "hero" },
      },
      {
        id: "sec-projects",
        group: navGroup,
        label: t.sections.projectsTitle,
        hint: "#projects",
        action: { kind: "jump", targetId: "projects" },
      },
      {
        id: "sec-exp",
        group: navGroup,
        label: `${t.sections.experienceTitle} (Lydia Solutions)`,
        hint: "#experience",
        action: { kind: "jump", targetId: "experience" },
      },
      {
        id: "sec-stack",
        group: navGroup,
        label: "Stack & Clean Code",
        hint: "#skills",
        action: { kind: "jump", targetId: "skills" },
      },
      ...t.projects.map((p) => ({
        id: `proj-${p.id}`,
        group: projGroup,
        label: p.name,
        hint: p.statusText ?? p.period,
        action: { kind: "jump" as const, targetId: p.id, projectId: p.id },
      })),
    ];
  }, [locale, copied, t]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  const executeItem = useCallback(
    (dialogEl: HTMLDialogElement | null, item: CommandItem) => {
      const act = item.action;
      if (act.kind === "copy-email") {
        navigator.clipboard?.writeText(t.profile.email).catch(() => {});
        setCopied(true);
        setTimeout(() => {
          setCopied(false);
          dialogEl?.close();
        }, 550);
        return;
      }

      dialogEl?.close();
      if (act.kind === "open-cv") {
        router.push("/cv");
        return;
      }
      if (act.kind === "toggle-lang") {
        setLocale(locale === "fr" ? "en" : "fr");
        return;
      }
      if (act.projectId) {
        window.dispatchEvent(
          new CustomEvent(OPEN_PROJECT_EVENT, { detail: { projectId: act.projectId } })
        );
      }
      const el = document.getElementById(act.targetId);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    },
    [locale, router, setLocale, t.profile.email]
  );

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={() => {
        setQuery("");
        if (dialogRef.current) dialogRef.current.returnValue = "";
      }}
      {...({ closedby: "any" } as Record<string, string>)}
      className="m-auto w-[92vw] max-w-lg rounded-xl border border-border bg-card p-0 text-foreground shadow-2xl"
    >
      <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-border bg-muted/60">
        <h1 id={titleId} className="font-mono text-xs font-medium text-muted-foreground">
          {locale === "fr"
            ? "Accès rapide · Navigation & Actions"
            : "Quick jump · Navigation & Actions"}
        </h1>
        <form method="dialog">
          <button
            type="submit"
            aria-label={locale === "fr" ? "Fermer la palette" : "Close command menu"}
            className="inline-flex items-center justify-center size-7 rounded-md border border-border bg-popover text-foreground hover:border-foreground transition-colors"
          >
            <CloseStrokeIcon />
          </button>
        </form>
      </div>

      <div className="flex items-center gap-2.5 px-4 py-3 border-b border-border bg-popover">
        <SearchStrokeIcon className="text-muted-foreground shrink-0" />
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && filtered.length > 0) {
              e.preventDefault();
              executeItem(e.currentTarget.closest("dialog"), filtered[0]);
            }
          }}
          placeholder={
            locale === "fr"
              ? "Rechercher un projet, Lydia, CV, e-mail..."
              : "Search a project, Lydia, resume, email..."
          }
          className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
        />
      </div>

      <div className="max-h-[58vh] overflow-y-auto p-2 space-y-1">
        {filtered.length === 0 ? (
          <p className="px-3 py-6 text-center text-xs text-muted-foreground">
            {locale === "fr" ? "Aucun résultat." : "No matching action."}
          </p>
        ) : (
          filtered.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={(e) => executeItem(e.currentTarget.closest("dialog"), item)}
              className="w-full flex items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-sm text-foreground hover:bg-muted transition-colors"
            >
              <span className="inline-flex items-center gap-2 min-w-0">
                {item.id === "copy-email" &&
                  (copied ? (
                    <CheckStrokeIcon className="text-[hsl(var(--accent))] shrink-0" />
                  ) : (
                    <CopyStrokeIcon className="text-muted-foreground shrink-0" />
                  ))}
                <span className="truncate">{item.label}</span>
              </span>
              <span className="font-mono text-xs text-muted-foreground shrink-0 inline-flex items-center gap-1">
                <span>{item.hint}</span>
                {item.id === "open-cv" && <ArrowUpRightIcon />}
              </span>
            </button>
          ))
        )}
      </div>
    </dialog>
  );
}
