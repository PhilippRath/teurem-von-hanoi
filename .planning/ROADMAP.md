# Roadmap: Hanoi

**Defined:** 2026-06-17
**Granularity:** Coarse (3-5 Phasen)

## Overview

Da das Projekt überschaubar ist (Greenfield, einzelne Spiel-Logik, kein Backend), wird es in einer einzigen umfassenden Implementierungsphase umgesetzt. Die Phasenstruktur reflektiert die saubere Trennung von Spiel-Logik, UI und Persistenz.

## Phases

### Phase 1: Vollständige Implementierung v1

**Goal:** Ein lauffähiges Türme-von-Hanoi-Spiel mit konfigurierbarer Scheiben-/Stapelanzahl, Highscore-Liste, Dark-/Light-Mode und modernem UI.

**Requirements:**
- CONF-01, CONF-02 (Konfiguration)
- GAME-01, GAME-02, GAME-03, GAME-04, GAME-05, GAME-06 (Spielmechanik)
- HSCR-01, HSCR-02, HSCR-03, HSCR-04 (Highscore)
- UI-01, UI-02, UI-03, UI-04 (Benutzeroberfläche)
- STACK-01, STACK-02, STACK-03 (Technik)

**Success Criteria:**
1. Vite-Projekt startet mit `npm run dev` ohne Fehler
2. Spieler:in kann Name eingeben und Spiel starten
3. Anzahl der Scheiben (2-10) und Stapel (3-8) sind konfigurierbar
4. Spielregeln werden durchgesetzt (nur kleinere auf größere Scheibe)
5. Zähler erhöht sich bei jedem Zug
6. Gewinn wird automatisch erkannt und Score in localStorage gespeichert
7. Highscore-Liste zeigt Top 10, sortiert nach wenigsten Zügen
8. Theme-Toggle wechselt zwischen Dark und Light Mode
9. Layout reagiert auf mobile und desktop Viewports
10. Visuelle Qualität: Gradients, rounded corners, weiche Übergänge

**UI hint:** yes (frontend-only)

**Estimated scope:**
- Plan A: Projekt-Setup (Vite + React + TS + Tailwind)
- Plan B: Spiel-Logik + Types (Hook für Spielzustand)
- Plan C: UI-Komponenten (Spielfeld, Konfiguration, Highscore, Theme)
- Plan D: Polish & Verifikation (Build, Smoke-Test, README)

---
*Roadmap defined: 2026-06-17*
