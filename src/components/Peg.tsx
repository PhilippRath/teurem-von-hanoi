import { useMemo } from "react";
import type { DiscId, DiscStyle, Peg as PegData, PegId } from "../types";
import { Disc } from "./Disc";

type PegProps = {
  pegId: PegId;
  peg: PegData;
  maxDisc: number;
  isSelected: boolean;
  canDrop: boolean;
  hasMovableTop: boolean;
  onClick: (pegId: PegId) => void;
  index: number;
  totalPegs: number;
  discStyle?: DiscStyle;
};

export function Peg({
  pegId,
  peg,
  maxDisc,
  isSelected,
  canDrop,
  hasMovableTop,
  onClick,
  index,
  totalPegs,
  discStyle = "flat",
}: PegProps) {
  // Höhe skaliert mit Scheibenanzahl; Minimum für leere/kaum bestückte Stapel.
  const stackHeight = Math.max(peg.length, 1);
  const minStackHeight = 3; // mindestens Platz für 3 sichtbare Scheiben
  const visibleSlots = Math.max(stackHeight, minStackHeight);

  const topDisc: DiscId | null = peg.length > 0 ? peg[peg.length - 1] : null;

  // Bodenhöhe je nach Stapelanzahl: gleichmäßige Aufteilung mit etwas Padding.
  const label = useMemo(() => {
    const letters = ["A", "B", "C", "D", "E", "F", "G", "H"];
    return letters[index] ?? String(index + 1);
  }, [index]);

  const ringClasses = isSelected
    ? "ring-2 ring-amber-300/80"
    : canDrop
      ? "ring-2 ring-emerald-400/70"
      : "";

  // Indikator-Bereich (ob Stapel ein gültiges Ziel ist, leer ist, etc.)
  const isTarget = totalPegs - 1 === pegId;

  return (
    <div
      className="flex flex-col items-center justify-end flex-1 min-w-0 px-1 sm:px-2"
    >
      {/* Drop-Indikator über dem Stapel */}
      <div className="h-6 flex items-end justify-center w-full">
        {canDrop && !isSelected && (
          <div className="w-3/4 h-1 rounded-full bg-emerald-400/80 animate-float" />
        )}
      </div>

      {/* Stapel-Bereich (Scheiben + Stange) */}
      <button
        type="button"
        onClick={() => onClick(pegId)}
        className={[
          "relative w-full rounded-2xl",
          "flex flex-col-reverse items-center justify-start",
          "pt-1 pb-2",
          "min-h-[180px] sm:min-h-[260px]",
          "bg-gradient-to-b from-[var(--color-bg-muted)] to-[var(--color-bg-elevated)]",
          "border border-[var(--color-border)]",
          "transition-all",
          "hover:brightness-[1.04]",
          ringClasses,
        ].join(" ")}
        style={{ height: `${visibleSlots * 1.85}rem` }}
        aria-label={`Stapel ${label}${isTarget ? " (Ziel)" : ""}`}
      >
        {/* Stange */}
        <div
          className="absolute top-0 bottom-2 left-1/2 -translate-x-1/2 w-2 sm:w-2.5
                     rounded-full bg-gradient-to-b from-slate-500 to-slate-700
                     dark:from-slate-300 dark:to-slate-500 peg-shadow"
          aria-hidden
        />

        {/* Scheiben */}
        <div className="relative z-10 w-full flex flex-col-reverse items-center gap-1 px-1">
          {peg.length === 0 ? (
            <div className="h-6 flex items-center justify-center w-full">
              <span className="text-[10px] uppercase tracking-widest text-[var(--color-fg-muted)]">
                leer
              </span>
            </div>
          ) : (
            peg.map((discId) => {
              const isTop = discId === topDisc;
              return (
                <Disc
                  key={discId}
                  size={discId}
                  maxDisc={maxDisc}
                  style={discStyle}
                  isSelected={isSelected && isTop}
                  isMovable={isTop && hasMovableTop && !isSelected}
                />
              );
            })
          )}
        </div>

        {/* Sockel */}
        <div
          className="absolute -bottom-1 left-3 right-3 h-2 rounded-full
                     bg-gradient-to-b from-slate-700/60 to-slate-900/60
                     dark:from-slate-500/50 dark:to-slate-300/40
                     blur-[2px]"
          aria-hidden
        />
      </button>

      {/* Label */}
      <div
        className={[
          "mt-2 text-xs sm:text-sm font-semibold tracking-wider",
          isTarget
            ? "text-[var(--color-accent-strong)] dark:text-[var(--color-accent)]"
            : "text-[var(--color-fg-muted)]",
        ].join(" ")}
      >
        {label}
        {isTarget && (
          <span className="ml-1 text-[10px] font-normal opacity-70">
            (Ziel)
          </span>
        )}
      </div>
    </div>
  );
}
