/**
 * useHanoiGame – Zentrale Spiellogik als React-Hook.
 *
 * Verantwortlich für:
 *  - Aktuellen Brettzustand
 *  - Auswahl einer Scheibe
 *  - Validierung und Anwendung von Zügen
 *  - Zähler für Züge
 *  - Gewinn-Erkennung
 *  - Reset
 */

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  type BoardState,
  type GameConfig,
  type Move,
  type PegId,
  applyMove,
  createInitialBoard,
  isLegalMove,
  isWon,
} from "../types";
import { saveLastConfig } from "../storage";

export type HanoiGameApi = {
  board: BoardState;
  moves: number;
  selectedPeg: PegId | null;
  status: "playing" | "won";
  isWon: boolean;
  selectPeg: (pegId: PegId) => void;
  reset: (newConfig?: Partial<GameConfig>) => void;
  canMoveFrom: (pegId: PegId) => boolean;
  canMoveTo: (pegId: PegId) => boolean;
};

export function useHanoiGame(config: GameConfig): HanoiGameApi {
  const [board, setBoard] = useState<BoardState>(() =>
    createInitialBoard(config.discCount, config.pegCount),
  );
  const [moves, setMoves] = useState<number>(0);
  const [selectedPeg, setSelectedPeg] = useState<PegId | null>(null);
  const won = useMemo(() => isWon(board), [board]);

  // Reset, wenn sich die Konfiguration (Scheiben/Stapel) ändert.
  useEffect(() => {
    setBoard(createInitialBoard(config.discCount, config.pegCount));
    setMoves(0);
    setSelectedPeg(null);
  }, [config.discCount, config.pegCount]);

  const selectPeg = useCallback(
    (pegId: PegId) => {
      if (won) return;

      // Erste Auswahl: Quelle
      if (selectedPeg === null) {
        if (board.pegs[pegId].length === 0) return; // leerer Stapel
        setSelectedPeg(pegId);
        return;
      }

      // Zweite Auswahl: Ziel
      if (selectedPeg === pegId) {
        // Klick auf gleichen Stapel hebt Auswahl auf
        setSelectedPeg(null);
        return;
      }

      const move: Move = { from: selectedPeg, to: pegId };
      if (isLegalMove(board, move)) {
        setBoard((prev) => applyMove(prev, move));
        setMoves((m) => m + 1);
        setSelectedPeg(null);
      } else {
        // Ungültiger Zug – wenn Zielscheibe legal als Quelle wählbar ist,
        // neu auswählen; sonst Auswahl aufheben.
        if (board.pegs[pegId].length > 0) {
          setSelectedPeg(pegId);
        } else {
          setSelectedPeg(null);
        }
      }
    },
    [board, selectedPeg, won],
  );

  const reset = useCallback(
    (newConfig?: Partial<GameConfig>) => {
      const merged: GameConfig = {
        ...config,
        ...newConfig,
      };
      saveLastConfig(merged);
      setBoard(createInitialBoard(merged.discCount, merged.pegCount));
      setMoves(0);
      setSelectedPeg(null);
    },
    [config],
  );

  const canMoveFrom = useCallback(
    (pegId: PegId) => {
      if (won) return false;
      return board.pegs[pegId].length > 0;
    },
    [board, won],
  );

  const canMoveTo = useCallback(
    (pegId: PegId) => {
      if (won) return false;
      if (selectedPeg === null) return false;
      if (selectedPeg === pegId) return true; // Abwählen ist erlaubt
      return isLegalMove(board, { from: selectedPeg, to: pegId });
    },
    [board, selectedPeg, won],
  );

  return {
    board,
    moves,
    selectedPeg,
    status: won ? "won" : "playing",
    isWon: won,
    selectPeg,
    reset,
    canMoveFrom,
    canMoveTo,
  };
}
