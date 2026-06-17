import { useEffect, useState } from "react";
import {
  type HighscoreEntry,
  clearHighscores,
  loadHighscores,
} from "../storage";
import { optimalMoveCount } from "../types";

type HighscoreListProps = {
  discCount: number;
  pegCount: number;
  /** Ändert sich, wenn ein neuer Score gespeichert wurde (Trigger-Reload). */
  refreshKey: number;
  /** Öffnet den PIN-geschützten Admin-Bereich. */
  onOpenAdmin: () => void;
};

export function HighscoreList({
  discCount,
  pegCount,
  refreshKey,
  onOpenAdmin,
}: HighscoreListProps) {
  const [entries, setEntries] = useState<HighscoreEntry[]>([]);

  useEffect(() => {
    setEntries(loadHighscores(discCount, pegCount));
  }, [discCount, pegCount, refreshKey]);

  const optimal = optimalMoveCount(discCount);

  const handleClear = () => {
    if (
      window.confirm(
        "Highscores für diese Scheiben-/Stapel-Kombination wirklich löschen?",
      )
    ) {
      clearHighscores(discCount, pegCount);
      setEntries([]);
    }
  };

  return (
    <section
      className="w-full rounded-3xl p-4 sm:p-6
                 bg-gradient-to-br from-[var(--color-bg-elevated)] to-[var(--color-bg-muted)]
                 border border-[var(--color-border)]
                 shadow-[var(--shadow-soft)]"
      aria-label="Bestenliste"
    >
      <div className="flex items-baseline justify-between gap-3 mb-4">
        <div>
          <h2 className="text-lg sm:text-xl font-bold tracking-tight">
            Bestenliste
          </h2>
          <p className="text-xs text-[var(--color-fg-muted)]">
            {discCount} Scheiben · {pegCount} Stapel · Optimal: {optimal} Züge
          </p>
        </div>
        {entries.length > 0 && (
          <button
            type="button"
            onClick={handleClear}
            className="text-xs text-[var(--color-fg-muted)] hover:text-[var(--color-danger)]
                       underline underline-offset-2"
          >
            leeren
          </button>
        )}
      </div>
      <div className="-mt-2 mb-4">
        <button
          type="button"
          onClick={onOpenAdmin}
          aria-label="Admin-Bereich öffnen"
          className="inline-flex items-center gap-1.5 text-xs
                     text-[var(--color-fg-muted)] hover:text-[var(--color-fg-base)]
                     underline underline-offset-2"
        >
          <span aria-hidden>🔐</span>
          Admin-Bereich
        </button>
      </div>

      {entries.length === 0 ? (
        <div
          className="rounded-2xl border border-dashed border-[var(--color-border)]
                     p-6 text-center text-sm text-[var(--color-fg-muted)]"
        >
          Noch keine Einträge. Löse das Puzzle, um den ersten Rekord
          aufzustellen!
        </div>
      ) : (
        <ol className="space-y-2">
          {entries.map((entry, idx) => {
            const isBest = idx === 0;
            const isOptimal = entry.moves === optimal;
            return (
              <li
                key={entry.id}
                className={[
                  "flex items-center gap-3 rounded-2xl px-3 py-2",
                  "border",
                  isBest
                    ? "bg-gradient-to-r from-amber-200/40 to-amber-100/30 border-amber-300/60 dark:from-amber-500/20 dark:to-amber-400/10 dark:border-amber-400/40"
                    : "bg-[var(--color-bg-base)] border-[var(--color-border)]",
                ].join(" ")}
              >
                <div
                  className={[
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold",
                    isBest
                      ? "bg-amber-400 text-amber-900"
                      : "bg-[var(--color-bg-muted)] text-[var(--color-fg-muted)]",
                  ].join(" ")}
                >
                  {idx + 1}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-semibold truncate">
                    {entry.playerName}
                  </div>
                  <div className="text-[11px] text-[var(--color-fg-muted)]">
                    {new Date(entry.date).toLocaleDateString("de-DE")}
                  </div>
                </div>
                <div className="text-right">
                  <div
                    className={[
                      "font-bold tabular-nums",
                      isOptimal
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "",
                    ].join(" ")}
                  >
                    {entry.moves}
                  </div>
                  <div className="text-[10px] uppercase tracking-wider text-[var(--color-fg-muted)]">
                    Züge
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}
