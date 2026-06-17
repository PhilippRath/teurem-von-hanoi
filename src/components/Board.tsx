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
};

export function Board({
  board,
  selectedPeg,
  moves,
  onSelectPeg,
  canMoveFrom,
  canMoveTo,
  discStyle = "flat",
}: BoardProps) {
  const optimal = optimalMoveCount(board.discCount);

  return (
    <section
      className="w-full rounded-3xl p-4 sm:p-6 lg:p-8
                 bg-gradient-to-br from-[var(--color-bg-elevated)] to-[var(--color-bg-muted)]
                 border border-[var(--color-border)]
                 shadow-[var(--shadow-soft)]"
      aria-label="Spielfeld"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-3 mb-4 sm:mb-6">
        <h2 className="text-lg sm:text-xl font-bold tracking-tight">
          Spielfeld
        </h2>
        <div className="flex flex-wrap gap-2 text-xs sm:text-sm">
          <span className="px-3 py-1 rounded-full bg-[var(--color-bg-muted)] border border-[var(--color-border)]">
            <strong>{moves}</strong> Zug{moves === 1 ? "" : "e"}
          </span>
          <span className="px-3 py-1 rounded-full bg-[var(--color-bg-muted)] border border-[var(--color-border)]">
            Optimal: <strong>{optimal}</strong>
          </span>
        </div>
      </div>

      <div
        className="rounded-2xl p-3 sm:p-5
                   bg-gradient-to-b from-[var(--color-bg-base)] to-[var(--color-bg-elevated)]
                   border border-[var(--color-border)]"
      >
        <div
          className="flex items-end justify-center gap-1 sm:gap-2 w-full"
          style={{ minHeight: "260px" }}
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
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
