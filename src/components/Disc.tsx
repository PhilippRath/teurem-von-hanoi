import { memo } from "react";
import type { DiscId } from "../types";

/**
 * Visuell ansprechende Farbpalette für Scheiben.
 * Kleinere Scheibe = kühler Ton, größere = wärmerer Ton.
 */
const DISC_PALETTE: string[] = [
  "from-sky-400 to-sky-600",
  "from-teal-400 to-teal-600",
  "from-emerald-400 to-emerald-600",
  "from-amber-400 to-amber-600",
  "from-orange-400 to-orange-600",
  "from-rose-400 to-rose-600",
  "from-fuchsia-400 to-fuchsia-600",
  "from-violet-400 to-violet-600",
  "from-indigo-400 to-indigo-600",
  "from-blue-400 to-blue-600",
];

type DiscProps = {
  size: DiscId;
  maxDisc: number;
  isSelected?: boolean;
  isMovable?: boolean;
};

function colorFor(size: DiscId): string {
  // Index 1 -> erste Farbe; Größte Scheibe -> letzte Farbe.
  // Wir nutzen size-1 als Index, ggf. wrap-around.
  const idx = (size - 1) % DISC_PALETTE.length;
  return DISC_PALETTE[idx];
}

export const Disc = memo(function Disc({
  size,
  maxDisc,
  isSelected = false,
  isMovable = false,
}: DiscProps) {
  const minWidthPct = 18;
  const maxWidthPct = 92;
  const widthPct =
    maxDisc <= 1
      ? maxWidthPct
      : minWidthPct +
        ((size - 1) / (maxDisc - 1)) * (maxWidthPct - minWidthPct);

  const gradient = colorFor(size);
  const ringColor = isSelected
    ? "ring-4 ring-amber-300/80 dark:ring-amber-200/80"
    : isMovable
      ? "ring-2 ring-white/40"
      : "";

  return (
    <div
      className={[
        "disc-shadow",
        "rounded-full",
        "h-6 sm:h-7",
        `bg-gradient-to-b ${gradient}`,
        "text-white text-[10px] sm:text-xs font-bold",
        "flex items-center justify-center",
        "select-none",
        "transition-all duration-200",
        "animate-pop",
        ringColor,
        isSelected ? "scale-[1.03]" : "",
        isMovable && !isSelected ? "hover:brightness-110" : "",
      ].join(" ")}
      style={{ width: `${widthPct}%` }}
      aria-label={`Scheibe ${size}`}
    >
      <span
        className="opacity-100"
        style={{
          // Starker dunkler Text-Shadow sorgt für gute Lesbarkeit der weißen
          // Zahl auf jedem Farbverlauf (WCAG AA in beiden Modi).
          textShadow:
            "0 1px 2px rgba(0, 0, 0, 0.75), 0 0 1px rgba(0, 0, 0, 0.5)",
        }}
      >
        {size}
      </span>
    </div>
  );
});
