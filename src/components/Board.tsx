import type { BoardState, DiscStyle, PegId } from "../types";
import { Peg } from "./Peg";
import { optimalMoveCount } from "../types";

type BoardProps = {
  board: BoardState;
  selectedPeg: PegId | null;
  moves: number;
  onSelectPeg: (pegId: PegId) => void;
  canMoveFrom: (pegId: PegId) => boolean;
  canMoveTo: (pegId: PegId) => boolean;
  discStyle?: DiscStyle;
  /** Fokus-Modus: Brett füllt die verfügbare Höhe, größere Scheiben/Stapel. */
  focused?: boolean;
};

export function Board({
  board,
  selectedPeg,
  moves,
  onSelectPeg,
  canMoveFrom,
  canMoveTo,
  discStyle = "flat",
  focused = false,
}: BoardProps) {
  const optimal = optimalMoveCount(board.discCount);
  const won = moves > 0 && board.pegs[board.pegCount - 1].length === board.discCount;

  return (
    <section
      className={[
        "w-full rounded-3xl",
        focused
          ? "h-full flex flex-col p-3 sm:p-5"
          : "p-4 sm:p-6 lg:p-8",
        "bg-gradient-to-br from-[var(--color-bg-elevated)] to-[var(--color-bg-muted)]",
        "border border-[var(--color-border)]",
        "shadow-[var(--shadow-soft)]",
      ].join(" ")}
      aria-label="Spielfeld"
    >
      <div
        className={[
          "flex flex-wrap items-baseline justify-between gap-3",
          focused ? "mb-2 sm:mb-3" : "mb-4 sm:mb-6",
        ].join(" ")}
      >
        <h2
          className={[
            "font-bold tracking-tight",
            focused ? "text-base sm:text-lg" : "text-lg sm:text-xl",
          ].join(" ")}
        >
          Spielfeld
        </h2>
        <div className="flex flex-wrap gap-2 text-xs sm:text-sm">
          <span
            className={[
              "px-3 py-1 rounded-full bg-[var(--color-bg-muted)] border border-[var(--color-border)]",
              focused ? "text-sm" : "",
            ].join(" ")}
          >
            <strong>{moves}</strong> Zug{moves === 1 ? "" : "e"}
          </span>
          <span
            className={[
              "px-3 py-1 rounded-full bg-[var(--color-bg-muted)] border border-[var(--color-border)]",
              focused ? "text-sm" : "",
            ].join(" ")}
          >
            Optimal: <strong>{optimal}</strong>
          </span>
          {won && (
            <span className="px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 text-sm font-semibold">
              ✓ Gewonnen
            </span>
          )}
        </div>
      </div>

      <div
        className={[
          "rounded-2xl p-3 sm:p-5 flex-1 flex flex-col",
          "bg-gradient-to-b from-[var(--color-bg-base)] to-[var(--color-bg-elevated)]",
          "border border-[var(--color-border)]",
        ].join(" ")}
      >
        <div
          className="flex items-end justify-center gap-1 sm:gap-2 w-full flex-1"
          style={{
            minHeight: focused ? "min(60vh, 520px)" : "260px",
          }}
        >
          {board.pegs.map((peg, idx) => {
            const pegId = idx as PegId;
            return (
              <Peg
                key={pegId}
                pegId={pegId}
                peg={peg}
                maxDisc={board.discCount}
                isSelected={selectedPeg === pegId}
                canDrop={canMoveTo(pegId) && selectedPeg !== null}
                hasMovableTop={canMoveFrom(pegId)}
                onClick={onSelectPeg}
                index={idx}
                totalPegs={board.pegCount}
                discStyle={discStyle}
                focused={focused}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
