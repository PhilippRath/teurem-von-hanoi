# State: Hanoi

**Last updated:** 2026-06-17 after Phase 2 completion

## Project Reference

See: `.planning/PROJECT.md` (updated 2026-06-17)

**Core value:** Spieler:innen können das klassische Türme-von-Hanoi-Puzzle mit beliebiger Scheiben- und Stapelanzahl spielen und ihre Bestleistungen in einer Highscore-Liste festhalten.

**Current focus:** Phase 2 abgeschlossen — Projekt vollständig ausgeliefert.

## Current Phase

### Phase 2: Erweiterungen (Admin, 3D-Scheiben, Info)

**Status:** ✓ Complete (2026-06-17)

**Goal:** Drei vom Nutzer angefragte Erweiterungen: PIN-geschützter Admin-Bereich zur Highscore-Verwaltung, optionale "echte" 3D-Holzscheiben als Render-Stil, und ein Spielinfo-Modal.

**Delivered:**
- `AdminPanel.tsx` – PIN-Eingabe + 3 Tabs: Highscores (CRUD), PIN ändern, Daten zurücksetzen
- Lockout-Mechanik: 3 Fehlversuche → 30s Sperre
- Storage erweitert: `loadAllHighscores`, `updateHighscore`, `deleteHighscore`, `clearAllHighscores`, `loadAdminPin`, `saveAdminPin`, `resetAdminPin`, `clearAllAppData`
- `Disc.tsx` – zweiter Stil "real" mit Holz-Palette (3-Stop-Gradienten), Inset-Highlights, scaleY-Perspektive
- `ConfigPanel.tsx` – Disc-Stil-Toggle (Flach / Echt (3D))
- `GameInfo.tsx` – Info-Modal mit Regeln, Geschichte, Mathematik-Tabelle (2^n−1), Strategie-Tipps, Über-die-App-Sektion
- `HighscoreList.tsx` – Admin-Bereich-Trigger
- `App.tsx` – Admin- und Info-Modale integriert, discStyle durchgereicht
- `types.ts` – `DiscStyle = 'flat' | 'real'` zu `GameConfig` hinzugefügt
- README mit allen neuen Features aktualisiert

**Verification:** `npm run typecheck` ✓ · `npm run build` ✓ (248 KB JS, 58 KB CSS) · `npx tsx src/__tests__/hanoi.test.ts` ✓ (18/18) · Dev-Server liefert HTTP 200 ✓

## Decisions Log

- Vite als Build-Tool - Standard im Repo
- localStorage für Highscores (kein Backend in v1)
- Score = Anzahl Züge (einfach, intuitiv)
- Deutsche UI
- PIN-Schutz mit 30s Lockout nach 3 Fehlversuchen - guter Kompromiss aus Sicherheit und UX für lokale Single-User-App
- PIN im Klartext in localStorage (kein Hashing) - akzeptabel für lokale App ohne Mehrnutzer
- 3D-Holzscheiben via CSS (Gradient + Box-Shadow + scaleY) statt SVG/Canvas - einfacher, kein zusätzlicher Build-Schritt
- Disc-Stil als Default "flat" beibehalten, "real" als opt-in - neue Nutzer sehen den vertrauten Stil zuerst
- 31 v1-Requirements (19 aus Phase 1 + 12 aus Phase 2)

## Open Questions

(none)
