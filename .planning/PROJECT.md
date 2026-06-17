# Hanoi

## What This Is

Ein webbasiertes Türme-von-Hanoi-Spiel mit dynamisch konfigurierbarer Anzahl an Scheiben und Ablegestapeln, integrierter Highscore-Liste sowie modernem UI mit Dark- und Light-Mode. Zielgruppe sind Gelegenheitsspieler:innen und Puzzle-Begeisterte, die das klassische Logikspiel mit individueller Schwierigkeitsstufe im Browser spielen möchten.

## Core Value

Spieler:innen können das klassische Türme-von-Hanoi-Puzzle mit beliebiger Scheiben- und Stapelanzahl spielen und ihre Bestleistungen mit persönlichen Namen in einer Highscore-Liste festhalten.

## Requirements

### Validated

- ✓ CONF-01: Spieler:in kann Anzahl der Scheiben vor Spielstart konfigurieren (Default: 4) - Phase 1
- ✓ CONF-02: Spieler:in kann Anzahl der Ablegestapel vor Spielstart konfigurieren (Default: 3, Minimum 3) - Phase 1
- ✓ GAME-01: Spiel zeigt N Stapel (pegs) und M Scheiben (discs) gemäß Konfiguration - Phase 1
- ✓ GAME-02: Größere Scheibe darf nicht auf kleinerer Scheibe liegen - Phase 1
- ✓ GAME-03: Nur oberste Scheibe eines Stapels darf verschoben werden - Phase 1
- ✓ GAME-04: Spiel zählt Züge mit - Phase 1
- ✓ GAME-05: Spiel erkennt Gewinnzustand (alle Scheiben auf Zielstapel) und zeigt Gewinn-Dialog - Phase 1
- ✓ GAME-06: Spieler:in kann jederzeit zurücksetzen/Neustart auslösen - Phase 1
- ✓ HSCR-01: Spieler:in gibt zu Spielbeginn einen Namen ein (Pflichtfeld) - Phase 1
- ✓ HSCR-02: Bei Gewinn wird Score (= Züge) zur Highscore-Liste hinzugefügt - Phase 1
- ✓ HSCR-03: Highscores werden lokal persistiert (localStorage) und in sortierter Liste angezeigt - Phase 1
- ✓ UI-01: Layout unterstützt Light Mode und Dark Mode (umschaltbar) - Phase 1
- ✓ UI-02: Layout nutzt Farbverläufe und abgerundete Ecken für modernes Aussehen - Phase 1
- ✓ UI-03: Layout ist responsiv für Desktop und Mobile - Phase 1
- ✓ STACK-01: Implementierung in React + TypeScript - Phase 1
- ✓ STACK-02: Styling mit Tailwind CSS - Phase 1

### Active

(None - alle v1-Anforderungen umgesetzt)

### Out of Scope

- Multiplayer / Online-Leaderboard - v1 ist single-player, lokal
- Animierte Lösung (Auto-Play) - nicht in v1 angefragt
- Sound-Effekte - nicht in v1 angefragt
- Tastatur-Steuerung - nicht angefragt, Maus/Touch genügt
- Account-System / Cloud-Sync - localStorage genügt für v1
- Mehrere parallele Spiele / Spielstände - ein laufendes Spiel pro Sitzung

## Context

- Greenfield-Projekt ohne bestehenden Code
- Verzeichnis `/Users/pr/Repositorys/Ausbildung_Apps/hanoi` ist leer
- Zielumgebung: Moderner Browser (Vite-Dev-Server für Entwicklung)
- Sprache der Nutzerführung: Deutsch (basierend auf Anfrage)
- Verwandte Projekte im Repo (`zieler`, `anw.new`) nutzen Vite + React + Tailwind v4

## Constraints

- **Tech Stack**: React + TypeScript + Tailwind CSS (Vite als Build-Tool) - vom Nutzer vorgegeben
- **Persistenz**: localStorage (kein Backend in v1)
- **Browser-Support**: Moderne Browser (ES2020+, CSS Grid/Flex)
- **Sprache**: Deutsche Benutzeroberfläche

## Key Decisions

| Decision | Rationale | Outcome |
| --- | --- | --- |
| Vite als Build-Tool | Schneller Dev-Server, Standard für React+TS+Tailwind-Projekte im Repo | ✓ Good |
| Tailwind v4 | Aktuellste Tailwind-Version, im Repo bereits etabliert | ✓ Good |
| localStorage für Highscores | Kein Backend in v1 angefragt, ausreichend für Single-Player | ✓ Good |
| 4 Scheiben / 3 Stapel als Default | Vom Nutzer explizit vorgegeben | ✓ Good |
| Score = Anzahl Züge | Einfach und intuitiv; Erweiterung um Zeit optional | ✓ Good |
| Deutsche UI-Sprache | Nutzeranfrage auf Deutsch | ✓ Good |

---
*Last updated: 2026-06-17 after Phase 1 completion*

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd-transition`):
1. Requirements invalidated? → Move to Out of Scope with reason
2. Requirements validated? → Move to Validated with phase reference
3. New requirements emerged? → Add to Active
4. Decisions to log? → Add to Key Decisions
5. "What This Is" still accurate? → Update if drifted

**After each milestone** (via `/gsd-complete-milestone`):
1. Full review of all sections
2. Core Value check - still the right priority?
3. Audit Out of Scope - reasons still valid?
4. Update Context with current state
