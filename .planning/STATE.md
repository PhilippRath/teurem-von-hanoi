# State: Hanoi

**Last updated:** 2026-06-17 after initialization

## Project Reference

See: `.planning/PROJECT.md` (updated 2026-06-17)

**Core value:** Spieler:innen können das klassische Türme-von-Hanoi-Puzzle mit beliebiger Scheiben- und Stapelanzahl spielen und ihre Bestleistungen in einer Highscore-Liste festhalten.

**Current focus:** Phase 1 — Vollständige Implementierung v1

## Current Phase

### Phase 1: Vollständige Implementierung v1

**Status:** ✓ Complete (2026-06-17)

**Goal:** Ein lauffähiges Türme-von-Hanoi-Spiel mit konfigurierbarer Scheiben-/Stapelanzahl, Highscore-Liste, Dark-/Light-Mode und modernem UI.

**Delivered:**
- Vite + React 19 + TypeScript + Tailwind v4 Projekt-Setup
- Spiel-Logik (`useHanoiGame`): Board, Moves, Win-Erkennung
- UI-Komponenten: Board, Peg, Disc, ConfigPanel, HighscoreList, WinDialog, ThemeToggle
- Theme-Provider (`useTheme`) mit Light/Dark-Mode
- localStorage-Persistenz: Theme, Name, Config, Highscores (Top 10 pro Scheiben-/Stapel-Kombi)
- Smoke-Tests: 18/18 bestanden
- TypeScript-Validierung: ok
- Produktions-Build: ok (216 KB JS, 40 KB CSS)
- Dev-Server läuft auf Port 5173

**Verification:** `npm run typecheck` ✓ · `npm run build` ✓ · `npx tsx src/__tests__/hanoi.test.ts` ✓ (18/18) · Dev-Server liefert HTTP 200 ✓

## Decisions Log

- Vite als Build-Tool (vs. CRA/Next.js) - Standard im Repo
- localStorage für Highscores (kein Backend in v1)
- Score = Anzahl Züge (einfach, intuitiv)
- Deutsche UI

## Open Questions

(none — alle Anforderungen klar definiert)
