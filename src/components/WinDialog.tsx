import { useEffect } from "react";
import type { HighscoreEntry } from "../storage";
import { optimalMoveCount } from "../types";

type WinDialogProps = {
  open: boolean;
  moves: number;
  discCount: number;
  pegCount: number;
  playerName: string;
  rank: number | null; // Platzierung in der Highscore-Liste (1 = beste), null wenn nicht in Top 10
  onPlayAgain: () => void;
  onClose: () => void;
};

export function WinDialog({
  open,
  moves,
  discCount,
  pegCount,
  playerName,
  rank,
  onPlayAgain,
  onClose,
}: WinDialogProps) {
  // ESC schließt den Dialog
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const optimal = optimalMoveCount(discCount);
  const isOptimal = moves === optimal;
  const headline = isOptimal
    ? "Perfekt! 🎉"
    : rank === 1
      ? "Neuer Highscore! 🏆"
      : "Geschafft! 🎯";
  const subtitle = isOptimal
    ? `Du hast die optimale Zuganzahl (${optimal}) erreicht – das schafft kaum jemand!`
    : `Du hast ${moves} Züge gebraucht. Optimal wären ${optimal}.`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4
                 bg-slate-900/50 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="win-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-3xl p-6
                   bg-gradient-to-br from-[var(--color-bg-elevated)] to-[var(--color-bg-muted)]
                   border border-[var(--color-border)]
                   shadow-[var(--shadow-pop)]
                   animate-pop"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-center">
          <div
            className="mx-auto mb-3 h-16 w-16 rounded-2xl
                       bg-gradient-to-br from-amber-300 to-amber-500
                       flex items-center justify-center text-3xl shadow-[var(--shadow-soft)]"
            aria-hidden
          >
            🏆
          </div>
          <h3
            id="win-title"
            className="text-2xl font-bold tracking-tight mb-1"
          >
            {headline}
          </h3>
          <p className="text-sm text-[var(--color-fg-muted)] mb-4">
            {playerName}, du hast das Puzzle gelöst.
          </p>

          <div className="grid grid-cols-3 gap-2 mb-4">
            <div className="rounded-2xl bg-[var(--color-bg-base)] border border-[var(--color-border)] p-3">
              <div className="text-xl font-bold">{moves}</div>
              <div className="text-[10px] uppercase tracking-wider text-[var(--color-fg-muted)]">
                Züge
              </div>
            </div>
            <div className="rounded-2xl bg-[var(--color-bg-base)] border border-[var(--color-border)] p-3">
              <div className="text-xl font-bold">{discCount}</div>
              <div className="text-[10px] uppercase tracking-wider text-[var(--color-fg-muted)]">
                Scheiben
              </div>
            </div>
            <div className="rounded-2xl bg-[var(--color-bg-base)] border border-[var(--color-border)] p-3">
              <div className="text-xl font-bold">{pegCount}</div>
              <div className="text-[10px] uppercase tracking-wider text-[var(--color-fg-muted)]">
                Stapel
              </div>
            </div>
          </div>

          <p className="text-sm mb-5">{subtitle}</p>

          {rank !== null && (
            <div
              className="mb-5 inline-flex items-center gap-2 px-3 py-1.5 rounded-full
                         bg-emerald-500/15 text-emerald-700 dark:text-emerald-300
                         text-sm font-semibold"
            >
              Platz {rank} in der Bestenliste
            </div>
          )}

          <div className="flex gap-2 justify-center">
            <button
              type="button"
              onClick={onPlayAgain}
              className="px-4 py-2.5 rounded-2xl font-semibold text-white
                         bg-gradient-to-r from-indigo-500 to-fuchsia-500
                         hover:from-indigo-400 hover:to-fuchsia-400
                         shadow-[var(--shadow-pop)]
                         focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
            >
              Nochmal spielen
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-2xl font-semibold
                         bg-[var(--color-bg-base)] border border-[var(--color-border)]
                         hover:bg-[var(--color-bg-muted)]
                         focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
            >
              Schließen
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export type WinDialogInfo = {
  open: boolean;
  moves: number;
  discCount: number;
  pegCount: number;
  playerName: string;
  rank: number | null;
  entry: HighscoreEntry | null;
};
