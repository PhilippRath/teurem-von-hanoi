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
  /** Fokus-Modus: Stapel wird größer dargestellt. */
  focused?: boolean;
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
  focused = false,
}: PegProps) {
  // Höhe skaliert mit Scheibenanzahl; Minimum für leere/kaum bestückte Stapel.
  const stackHeight = Math.max(peg.length, 1);
  const minStackHeight = focused ? 4 : 3; // im Fokus-Modus etwas mehr Platz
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

  // Höhe pro Slot: im Fokus-Modus dynamisch (viewport-basiert),
  // sonst fester rem-Wert.
  const slotHeightRem = focused ? 2.4 : 1.85;
  const pegMinHeight = focused ? "min(60vh, 520px)" : "180px";

  return (
    <div
      className="flex flex-col items-center justify-end flex-1 min-w-0 px-1 sm:px-2"
    >
      {/* Drop-Indikator über dem Stapel */}
      <div className={focused ? "h-7" : "h-6"}>
        <div className="h-full flex items-end justify-center w-full">
          {canDrop && !isSelected && (
            <div className="w-3/4 h-1 rounded-full bg-emerald-400/80 animate-float" />
          )}
        </div>
      </div>

      {/* Stapel-Bereich (Scheiben + Stange) */}
      <button
        type="button"
        onClick={() => onClick(pegId)}
        className={[
          "relative w-full rounded-2xl",
          "flex flex-col-reverse items-center justify-start",
          focused ? "pt-1.5 pb-2.5" : "pt-1 pb-2",
          "bg-gradient-to-b from-[var(--color-bg-muted)] to-[var(--color-bg-elevated)]",
          "border border-[var(--color-border)]",
          "transition-all",
          "hover:brightness-[1.04]",
          ringClasses,
        ].join(" ")}
        style={{
          height: `${visibleSlots * slotHeightRem}rem`,
          minHeight: focused ? pegMinHeight : "180px",
        }}
        aria-label={`Stapel ${label}${isTarget ? " (Ziel)" : ""}`}
      >
        {/* Stange */}
        <div
          className={[
            "absolute top-0 bottom-2 left-1/2 -translate-x-1/2 rounded-full",
            "bg-gradient-to-b from-slate-500 to-slate-700",
            "dark:from-slate-300 dark:to-slate-500 peg-shadow",
            focused ? "w-2.5 sm:w-3" : "w-2 sm:w-2.5",
          ].join(" ")}
          aria-hidden
        />

        {/* Scheiben */}
        <div
          className={[
            "relative z-10 w-full flex flex-col-reverse items-center",
            focused ? "gap-1.5" : "gap-1",
            "px-1",
          ].join(" ")}
        >
          {peg.length === 0 ? (
            <div
              className={[
                "flex items-center justify-center w-full",
                focused ? "h-7" : "h-6",
              ].join(" ")}
            >
              <span
                className={[
                  "uppercase tracking-widest text-[var(--color-fg-muted)]",
                  focused ? "text-[11px]" : "text-[10px]",
                ].join(" ")}
              >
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
                  focused={focused}
                  isSelected={isSelected && isTop}
                  isMovable={isTop && hasMovableTop && !isSelected}
                />
              );
            })
          )}
        </div>

        {/* Sockel */}
        <div
          className={[
            "absolute -bottom-1 left-3 right-3 h-2 rounded-full",
            "bg-gradient-to-b from-slate-700/60 to-slate-900/60",
            "dark:from-slate-500/50 dark:to-slate-300/40",
            "blur-[2px]",
          ].join(" ")}
          aria-hidden
        />
      </button>

      {/* Label */}
      <div
        className={[
          "mt-2 font-semibold tracking-wider",
          focused ? "text-sm sm:text-base" : "text-xs sm:text-sm",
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
