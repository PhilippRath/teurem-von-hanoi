/**
 * Türme-von-Hanoi – Typdefinitionen
 *
 * Modell:
 *  - Jeder Stapel (Peg) hält einen Array von Scheiben-Indizes.
 *  - Die kleinste Scheibe hat Index 1, die größte den Index `discCount`.
 *  - Innerhalb eines Stapels liegt die größte Scheibe unten (Index 0),
 *    die kleinste oben (letzter Index).
 */

export type PegId = number; // 0 .. pegCount - 1

/** Scheibe-Index; 1 ist die kleinste Scheibe, N die größte. */
export type DiscId = number;

export type Peg = DiscId[];

export type BoardState = {
  pegs: Peg[];
  discCount: number;
  pegCount: number;
};

export type Move = {
  from: PegId;
  to: PegId;
};

export type GameStatus = "idle" | "playing" | "won";

export type GameConfig = {
  discCount: number;
  pegCount: number;
  playerName: string;
  discStyle: DiscStyle;
};

export type DiscStyle = "flat" | "real";

export const DEFAULT_CONFIG: GameConfig = {
  discCount: 4,
  pegCount: 3,
  playerName: "",
  discStyle: "flat",
};

export const MIN_DISCS = 2;
export const MAX_DISCS = 10;
export const MIN_PEGS = 3;
export const MAX_PEGS = 8;

/** Erzeugt ein neues, frisches Board mit allen Scheiben auf dem ersten Stapel. */
export function createInitialBoard(discCount: number, pegCount: number): BoardState {
  const firstPeg: Peg = [];
  for (let i = discCount; i >= 1; i--) firstPeg.push(i);
  const pegs: Peg[] = [firstPeg];
  for (let i = 1; i < pegCount; i++) pegs.push([]);
  return { pegs, discCount, pegCount };
}

/** Prüft, ob ein Zug regelkonform ist. */
export function isLegalMove(board: BoardState, move: Move): boolean {
  const { from, to } = move;
  if (from === to) return false;
  if (from < 0 || from >= board.pegCount) return false;
  if (to < 0 || to >= board.pegCount) return false;

  const fromPeg = board.pegs[from];
  const toPeg = board.pegs[to];
  if (fromPeg.length === 0) return false;
  const movingDisc = fromPeg[fromPeg.length - 1];
  if (toPeg.length === 0) return true;
  const topDiscOnTarget = toPeg[toPeg.length - 1];
  // Kleinere Scheibe (niedrigerer Index) darf nicht auf größere gelegt werden.
  // Größere Scheibe (höherer Index) DARF auf kleinere gelegt werden.
  return movingDisc < topDiscOnTarget;
}

/** Wendet einen legalen Zug an und gibt ein neues Board zurück. */
export function applyMove(board: BoardState, move: Move): BoardState {
  if (!isLegalMove(board, move)) {
    throw new Error(`Illegal move: ${JSON.stringify(move)}`);
  }
  const pegs = board.pegs.map((peg) => peg.slice());
  const disc = pegs[move.from].pop()!;
  pegs[move.to].push(disc);
  return { ...board, pegs };
}

/** Prüft, ob das Board im Zielzustand ist (alle Scheiben auf dem letzten Stapel). */
export function isWon(board: BoardState): boolean {
  const last = board.pegs[board.pegCount - 1];
  if (last.length !== board.discCount) return false;
  for (let i = 0; i < board.discCount; i++) {
    if (last[i] !== board.discCount - i) return false;
  }
  return true;
}

/** Minimale Zuganzahl für klassisches 3-Peg-Hanoi. */
export function optimalMoveCount(discCount: number): number {
  return 2 ** discCount - 1;
}
