/**
 * Smoke-Tests für die Hanoi-Spiellogik.
 * Diese Tests werden mit Vitest ausgeführt, sind aber optional.
 * Hier als reine TypeScript-Smoke-Prüfung in einem Node-Skript.
 */

import {
  applyMove,
  createInitialBoard,
  isLegalMove,
  isWon,
  optimalMoveCount,
} from "../types";

function assert(condition: unknown, message: string): void {
  if (!condition) throw new Error("ASSERTION FAILED: " + message);
  // eslint-disable-next-line no-console
  console.log("  ✓ " + message);
}

// eslint-disable-next-line no-console
console.log("Initial Board (3 discs, 3 pegs):");
const board = createInitialBoard(3, 3);
assert(board.pegs[0].length === 3, "Peg A hat 3 Scheiben");
assert(board.pegs[1].length === 0, "Peg B ist leer");
assert(board.pegs[2].length === 0, "Peg C ist leer");
assert(!isWon(board), "Board ist noch nicht gewonnen");

// eslint-disable-next-line no-console
console.log("\nMove 1: A -> C (legale Bewegung, Scheibe 1 auf leeren Stapel)");
const m1 = applyMove(board, { from: 0, to: 2 });
assert(m1.pegs[0].length === 2, "Peg A hat noch 2 Scheiben");
assert(m1.pegs[2][0] === 1, "Peg C hat Scheibe 1 (kleinste)");

// eslint-disable-next-line no-console
console.log("\nIllegaler Move: Versuche Scheibe 2 -> C (auf Scheibe 1)");
assert(
  !isLegalMove(m1, { from: 0, to: 2 }),
  "Scheibe 2 darf nicht auf Scheibe 1",
);

const m2 = applyMove(m1, { from: 0, to: 1 });
assert(m2.pegs[1][0] === 2, "Peg B hat Scheibe 2");

const m3 = applyMove(m2, { from: 2, to: 1 });
assert(m3.pegs[1].length === 2, "Peg B hat 2 Scheiben (2 unten, 1 oben)");

const m4 = applyMove(m3, { from: 0, to: 2 });
const m5 = applyMove(m4, { from: 1, to: 0 });
const m6 = applyMove(m5, { from: 1, to: 2 });
const m7 = applyMove(m6, { from: 0, to: 2 });
assert(m7.pegs[0].length === 0, "Peg A ist leer");
assert(m7.pegs[1].length === 0, "Peg B ist leer");
assert(m7.pegs[2].length === 3, "Peg C hat 3 Scheiben");
assert(isWon(m7), "Board ist gewonnen!");
assert(optimalMoveCount(3) === 7, "3 Scheiben = 7 Züge (optimal)");

// eslint-disable-next-line no-console
console.log("\nOptimal-Move-Berechnung:");
assert(optimalMoveCount(1) === 1, "1 Scheibe = 1 Zug");
assert(optimalMoveCount(2) === 3, "2 Scheiben = 3 Züge");
assert(optimalMoveCount(3) === 7, "3 Scheiben = 7 Züge");
assert(optimalMoveCount(4) === 15, "4 Scheiben = 15 Züge");
assert(optimalMoveCount(10) === 1023, "10 Scheiben = 1023 Züge");

// eslint-disable-next-line no-console
console.log("\n✅ Alle Smoke-Tests bestanden.");
