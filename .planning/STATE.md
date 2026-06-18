# State: Hanoi

**Last updated:** 2026-06-17 after Phase 3 completion

## Project Reference

See: `.planning/PROJECT.md` (updated 2026-06-17)

**Core value:** Spieler:innen können das klassische Türme-von-Hanoi-Puzzle mit beliebiger Scheiben- und Stapelanzahl spielen und ihre Bestleistungen in einer Highscore-Liste festhalten.

**Current focus:** Phase 3 abgeschlossen — Projekt vollständig ausgeliefert.

## Current Phase

### Phase 3: Fokus-Modus

**Status:** ✓ Complete (2026-06-17)

**Goal:** Spieler:in kann das Spielfeld vergrößert auf der vollen verfügbaren Seite anzeigen lassen, indem Einstellungen und Highscore ausgeblendet werden.

**Delivered:**
- `FocusToggle.tsx` – SVG-Icon-Button im Header zum Umschalten
- `storage.ts` – `loadFocusMode` / `saveFocusMode` für localStorage-Persistenz
- `App.tsx` – `focusMode`-State, Header-Button, Tastenkürzel F (mit Input-Schutz), bedingtes Layout
- `Board.tsx` – `focused` Prop: größere Section, flex-1 Container, "Gewonnen"-Badge
- `Peg.tsx` – `focused` Prop: größere min-h (60vh cap), größere Slot-Höhe, größere Stange, größere Labels
- `Disc.tsx` – `focused` Prop: flach von h-6/h-7 auf h-8/h-10, echt von h-4/h-5 auf h-5/h-6, größere Text-Schrift
- Kompakte Statuszeile unter dem Brett im Fokus-Modus: Scheiben, Stapel, Züge, Optimal + Hinweis auf F-Taste
- Footer wird im Fokus-Modus ausgeblendet

**Verification:** `npm run typecheck` ✓ · `npm run build` ✓ (252 KB JS, 59 KB CSS) · `npx tsx src/__tests__/hanoi.test.ts` ✓ (18/18) · Dev-Server liefert HTTP 200 ✓

## Decisions Log

- Vite als Build-Tool - Standard im Repo
- localStorage für Highscores (kein Backend in v1)
- Score = Anzahl Züge (einfach, intuitiv)
- Deutsche UI
- PIN-Schutz mit 30s Lockout nach 3 Fehlversuchen
- PIN im Klartext in localStorage (akzeptabel für lokale App)
- 3D-Holzscheiben via CSS (Gradient + Box-Shadow + scaleY)
- Disc-Stil als Default "flat", "real" als opt-in
- **Fokus-Modus**: Tastenkürzel F mit Input-Feld-Schutz, persistiert in localStorage, Header-Toggle als primärer Trigger, große Slot-Höhe via `min(60vh, 520px)` für unterschiedliche Viewport-Höhen
- 37 v1-Requirements (19 aus Phase 1 + 12 aus Phase 2 + 6 aus Phase 3)

## Open Questions

(none)
