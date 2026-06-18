import { memo } from "react";
import type { DiscId, DiscStyle } from "../types";

/**
 * Flache Farbpalette (wie bisher).
 * Kleinere Scheibe = kühler Ton, größere = wärmerer Ton.
 */
const DISC_FLAT_PALETTE: string[] = [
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

/**
 * "Echte" Holzpalette mit 3-Stop-Gradients für mehr Tiefe.
 * Jede Scheibe sieht aus wie ein gedrechselter Holzring.
 */
const DISC_REAL_PALETTE: string[] = [
  "from-yellow-200 via-amber-400 to-amber-800",   // 1: Kiefer hell
  "from-orange-300 via-orange-500 to-orange-800", // 2: Kirsche
  "from-yellow-400 via-amber-500 to-amber-800",   // 3: Ahorn
  "from-amber-400 via-amber-600 to-amber-900",    // 4: Eiche
  "from-orange-400 via-red-500 to-red-900",       // 5: Mahagoni
  "from-amber-500 via-amber-700 to-amber-950",    // 6: Nussbaum
  "from-red-400 via-red-600 to-red-900",          // 7: Rosenholz
  "from-amber-700 via-amber-800 to-amber-950",    // 8: dunkler Nussbaum
  "from-stone-500 via-stone-700 to-stone-900",    // 9: Esche dunkel
  "from-stone-700 via-stone-800 to-black",        // 10: Ebenholz
];

type DiscProps = {
  size: DiscId;
  maxDisc: number;
  isSelected?: boolean;
  isMovable?: boolean;
  style?: DiscStyle;
  /** Fokus-Modus: Scheibe wird größer dargestellt. */
  focused?: boolean;
};

function colorFor(size: DiscId, style: DiscStyle): string {
  const palette = style === "real" ? DISC_REAL_PALETTE : DISC_FLAT_PALETTE;
  const idx = (size - 1) % palette.length;
  return palette[idx];
}

export const Disc = memo(function Disc({
  size,
  maxDisc,
  isSelected = false,
  isMovable = false,
  style = "flat",
  focused = false,
}: DiscProps) {
  const minWidthPct = 18;
  const maxWidthPct = 92;
  const widthPct =
    maxDisc <= 1
      ? maxWidthPct
      : minWidthPct +
        ((size - 1) / (maxDisc - 1)) * (maxWidthPct - minWidthPct);

  const gradient = colorFor(size, style);
  const isReal = style === "real";

  const ringColor = isSelected
    ? "ring-4 ring-amber-300/80 dark:ring-amber-200/80"
    : isMovable
      ? isReal
        ? "ring-2 ring-amber-200/60"
        : "ring-2 ring-white/40"
      : "";

  // 3D-Schatten für Echt-Modus: stärkere Inset-Highlights + Drop-Shadow,
  // damit die Scheibe wie ein gedrechselter Holzring wirkt.
  const shadowStyle = isReal
    ? {
        boxShadow:
          "0 10px 18px -6px rgba(0, 0, 0, 0.55), " +
          "inset 0 4px 0 0 rgba(255, 255, 255, 0.35), " +
          "inset 0 -5px 0 0 rgba(0, 0, 0, 0.35), " +
          "inset 0 0 0 1px rgba(0, 0, 0, 0.15)",
        // leichte vertikale Stauchung simuliert Perspektive
        transform: "scaleY(0.78)",
      }
    : {
        boxShadow:
          "0 6px 14px -4px rgba(0, 0, 0, 0.35), " +
          "inset 0 -3px 0 0 rgba(0, 0, 0, 0.15), " +
          "inset 0 2px 0 0 rgba(255, 255, 255, 0.25)",
      };

  const textShadow =
    "0 1px 2px rgba(0, 0, 0, 0.85), 0 0 2px rgba(0, 0, 0, 0.6)";

  // Höhe der Scheibe: im Fokus-Modus größer.
  const heightClass = isReal
    ? focused
      ? "h-5 sm:h-6"
      : "h-4 sm:h-5"
    : focused
      ? "h-8 sm:h-10"
      : "h-6 sm:h-7";

  // Text-Größe: im Fokus-Modus größer.
  const textSizeClass = focused ? "text-xs sm:text-sm" : "text-[10px] sm:text-xs";

  return (
    <div
      className={[
        isReal ? "rounded-[50%/40%]" : "rounded-full",
        heightClass,
        `bg-gradient-to-b ${gradient}`,
        "text-white font-bold",
        textSizeClass,
        "flex items-center justify-center",
        "select-none",
        "transition-all duration-200",
        "animate-pop",
        ringColor,
        isSelected ? "scale-[1.03]" : "",
        isMovable && !isSelected ? "hover:brightness-110" : "",
      ].join(" ")}
      style={{
        width: `${widthPct}%`,
        ...shadowStyle,
      }}
      aria-label={`Scheibe ${size}`}
    >
      <span
        className="opacity-100"
        style={{
          textShadow,
          // Text im Echt-Modus entgegen der scaleY-Stauchung wieder strecken,
          // damit er normal proportioniert bleibt.
          transform: isReal ? "scaleY(1.28)" : "none",
        }}
      >
        {size}
      </span>
    </div>
  );
});
