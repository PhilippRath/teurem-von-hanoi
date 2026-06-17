# Roadmap: Hanoi

**Defined:** 2026-06-17
**Last updated:** 2026-06-17 after Phase 2 completion
**Granularity:** Coarse (3-5 Phasen)

## Overview

Da das Projekt überschaubar ist (Greenfield, einzelne Spiel-Logik, kein Backend), wird es in zwei Phasen umgesetzt: das Grundspiel (Phase 1) und drei Erweiterungen (Phase 2).

## Phases

### Phase 1: Vollständige Implementierung v1

**Status:** ✓ Complete (2026-06-17)

**Goal:** Ein lauffähiges Türme-von-Hanoi-Spiel mit konfigurierbarer Scheiben-/Stapelanzahl, Highscore-Liste, Dark-/Light-Mode und modernem UI.

**Requirements:** CONF-01..02, GAME-01..06, HSCR-01..04, UI-01..04, STACK-01..03 (19 Requirements, alle ✓)

### Phase 2: Erweiterungen (Admin, 3D-Scheiben, Info)

**Status:** ✓ Complete (2026-06-17)

**Goal:** Drei vom Nutzer angefragte Erweiterungen: PIN-geschützter Admin-Bereich zur Highscore-Verwaltung, optionale "echte" 3D-Holzscheiben als Render-Stil, und ein Spielinfo-Modal.

**Requirements:**
- ADMN-01..08 (PIN-geschützter Admin-Bereich: Highscores anzeigen, bearbeiten, löschen, hinzufügen; PIN ändern; App-Daten zurücksetzen; Lockout nach Fehlversuchen)
- STYL-01..02 (Disc-Stile: flach vs. echte 3D-Holzscheiben)
- INFO-01..02 (Spielinfo-Modal: Regeln, Geschichte, Mathematik, Tipps)

**Success Criteria:**
1. Admin-Bereich öffnet sich mit PIN-Eingabe; Standard-PIN 1234 funktioniert
2. Nach 3 Fehlversuchen wird für 30s gesperrt
3. Admin kann Highscores aller Konfigurationen sehen, bearbeiten, löschen, neu anlegen
4. Admin kann PIN ändern und auf Standard zurücksetzen
5. Admin kann alle Highscores oder alle App-Daten löschen
6. Disc-Stil-Toggle schaltet sichtbar zwischen flach (Standard) und 3D-Holz um
7. 3D-Holz-Scheiben haben sichtbare Holzmaserung, Inset-Highlights und Perspektive
8. Info-Modal öffnet sich vom Header und enthält Regeln, Geschichte, Mathematik-Tabelle und Tipps
9. TypeScript und Build sind weiterhin fehlerfrei

**UI hint:** yes (frontend-only)

---
*Roadmap defined: 2026-06-17*
*Last updated: 2026-06-17 after Phase 2*
