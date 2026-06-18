# Requirements: Hanoi

**Defined:** 2026-06-17
**Core Value:** Spieler:innen können das klassische Türme-von-Hanoi-Puzzle mit beliebiger Scheiben- und Stapelanzahl spielen und ihre Bestleistungen in einer Highscore-Liste festhalten.

## v1 Requirements

### Konfiguration

- [ ] **CONF-01**: Spieler:in kann Anzahl der Scheiben vor Spielstart konfigurieren (Default: 4, Bereich 2-10)
- [ ] **CONF-02**: Spieler:in kann Anzahl der Ablegestapel vor Spielstart konfigurieren (Default: 3, Minimum 3, Maximum 8)

### Spielmechanik

- [ ] **GAME-01**: Spiel zeigt N Stapel (pegs) und M Scheiben (discs) gemäß Konfiguration
- [ ] **GAME-02**: Größere Scheibe darf nicht auf kleinerer Scheibe liegen (Regel wird durchgesetzt)
- [ ] **GAME-03**: Nur oberste Scheibe eines Stapels darf verschoben werden
- [ ] **GAME-04**: Spiel zählt Züge mit und zeigt aktuellen Zähler
- [ ] **GAME-05**: Spiel erkennt Gewinnzustand (alle Scheiben auf dem letzten Stapel) und zeigt Gewinn-Dialog
- [ ] **GAME-06**: Spieler:in kann jederzeit zurücksetzen oder ein neues Spiel starten

### Highscore

- [ ] **HSCR-01**: Spieler:in gibt zu Spielbeginn einen Namen ein (Pflichtfeld, wird gespeichert)
- [ ] **HSCR-02**: Bei Gewinn wird Score (Anzahl Züge) zur Highscore-Liste hinzugefügt
- [ ] **HSCR-03**: Highscores werden in localStorage persistiert und in sortierter Liste (beste zuerst) angezeigt
- [ ] **HSCR-04**: Highscore-Liste zeigt Top 10 und ist jederzeit einsehbar

### Benutzeroberfläche

- [ ] **UI-01**: Layout unterstützt Light Mode und Dark Mode mit Umschalter (Toggle)
- [ ] **UI-02**: Layout nutzt Farbverläufe (gradients) und abgerundete Ecken (rounded corners) für moderne Optik
- [ ] **UI-03**: Layout ist responsiv für Desktop und Mobile
- [ ] **UI-04**: Spielstand (Scheiben, Stapel) ist visuell klar erkennbar; aktive Scheibe wird hervorgehoben

### Technik

- [ ] **STACK-01**: Implementierung in React + TypeScript
- [ ] **STACK-02**: Styling mit Tailwind CSS
- [ ] **STACK-03**: Build- und Dev-Tooling über Vite

### Admin-Bereich (PIN-geschützt)

- [ ] **ADMN-01**: Admin-Bereich ist durch einen PIN geschützt (Standard: 1234)
- [ ] **ADMN-02**: Admin kann Highscore-Einträge aller Konfigurationen anzeigen
- [ ] **ADMN-03**: Admin kann Einträge bearbeiten (Name, Züge, Scheiben, Stapel)
- [ ] **ADMN-04**: Admin kann Einträge löschen
- [ ] **ADMN-05**: Admin kann neue Einträge manuell hinzufügen
- [ ] **ADMN-06**: Admin kann den PIN ändern und auf Standard zurücksetzen
- [ ] **ADMN-07**: Admin kann alle Highscores oder alle App-Daten zurücksetzen
- [ ] **ADMN-08**: Falsche PIN-Eingaben werden nach 3 Versuchen für 30s gesperrt

### Disc-Stile

- [ ] **STYL-01**: Spieler:in kann zwischen "Flach" und "Echt (3D)" umschalten
- [ ] **STYL-02**: Echt-Modus nutzt Holzmaserung, 3D-Schatten und leichte Perspektive

### Spielinfo

- [ ] **INFO-01**: Eigener Info-Bereich (Modal) mit Regeln, Geschichte, Mathematik, Tipps
- [ ] **INFO-02**: Info-Bereich ist vom Header aus erreichbar

### Fokus-Modus

- [ ] **FOCS-01**: Spieler:in kann in einen Fokus-Modus wechseln, in dem Einstellungen und Highscore ausgeblendet sind
- [ ] **FOCS-02**: Im Fokus-Modus nutzt das Spielfeld die volle verfügbare Seite und ist zentriert
- [ ] **FOCS-03**: Scheiben und Stapel werden im Fokus-Modus vergrößert dargestellt
- [ ] **FOCS-04**: Fokus-Modus ist per Header-Button und Tastenkürzel F umschaltbar
- [ ] **FOCS-05**: Fokus-Modus-Präferenz wird in localStorage persistiert
- [ ] **FOCS-06**: Im Fokus-Modus wird eine kompakte Statuszeile (Scheiben, Stapel, Züge, Optimal) angezeigt

## v2 Requirements

Deferred to future release. Tracked but not in current roadmap.

### Erweiterte Spielmodi

- **MODE-01**: Timer / Bestzeit-Modus
- **MODE-02**: Animierte Auto-Lösung (Step-by-Step)
- **MODE-03**: Mehrere Ziel-Stapel (z.B. alle Scheiben gleichmäßig verteilen)
- **MODE-04**: Schwierigkeitsgrade mit Sonderregeln

### Soziales / Konto

- **SOCL-01**: Online-Leaderboard
- **SOCL-02**: Account-System mit Profil
- **SOCL-03**: Spielstände teilen

### Komfort

- **CMPT-01**: Sound-Effekte und Musik
- **CMPT-02**: Tastatur-Steuerung
- **CMPT-03**: Undo-Funktion für letzten Zug
- **CMPT-04**: Verschiedene Farbpaletten / Themes

## Out of Scope

| Feature | Reason |
| --- | --- |
| Multiplayer / Online-Match | Nicht angefragt, hohe Komplexität |
| Account-System / Login | localStorage genügt für v1 |
| Mobile-App (iOS/Android) | Web-only in v1 |
| 3D-Grafik | Klassische 2D-Darstellung passt zur Aufgabe |
| Eigener Backend-Server | Kein Bedarf für v1 |
| Internationalisierung | Deutsche Oberfläche ausreichend für v1 |

## Traceability

| Requirement | Phase | Status |
| --- | --- | --- |
| CONF-01 | Phase 1 | ✓ Complete |
| CONF-02 | Phase 1 | ✓ Complete |
| GAME-01 | Phase 1 | ✓ Complete |
| GAME-02 | Phase 1 | ✓ Complete |
| GAME-03 | Phase 1 | ✓ Complete |
| GAME-04 | Phase 1 | ✓ Complete |
| GAME-05 | Phase 1 | ✓ Complete |
| GAME-06 | Phase 1 | ✓ Complete |
| HSCR-01 | Phase 1 | ✓ Complete |
| HSCR-02 | Phase 1 | ✓ Complete |
| HSCR-03 | Phase 1 | ✓ Complete |
| HSCR-04 | Phase 1 | ✓ Complete |
| UI-01 | Phase 1 | ✓ Complete |
| UI-02 | Phase 1 | ✓ Complete |
| UI-03 | Phase 1 | ✓ Complete |
| UI-04 | Phase 1 | ✓ Complete |
| STACK-01 | Phase 1 | ✓ Complete |
| STACK-02 | Phase 1 | ✓ Complete |
| STACK-03 | Phase 1 | ✓ Complete |
| ADMN-01 | Phase 2 | ✓ Complete |
| ADMN-02 | Phase 2 | ✓ Complete |
| ADMN-03 | Phase 2 | ✓ Complete |
| ADMN-04 | Phase 2 | ✓ Complete |
| ADMN-05 | Phase 2 | ✓ Complete |
| ADMN-06 | Phase 2 | ✓ Complete |
| ADMN-07 | Phase 2 | ✓ Complete |
| ADMN-08 | Phase 2 | ✓ Complete |
| STYL-01 | Phase 2 | ✓ Complete |
| STYL-02 | Phase 2 | ✓ Complete |
| INFO-01 | Phase 2 | ✓ Complete |
| INFO-02 | Phase 2 | ✓ Complete |
| FOCS-01 | Phase 3 | ✓ Complete |
| FOCS-02 | Phase 3 | ✓ Complete |
| FOCS-03 | Phase 3 | ✓ Complete |
| FOCS-04 | Phase 3 | ✓ Complete |
| FOCS-05 | Phase 3 | ✓ Complete |
| FOCS-06 | Phase 3 | ✓ Complete |

**Coverage:**
- v1 requirements: 37 total
- Mapped to phases: 37
- Complete: 37
- Unmapped: 0 ✓

---
*Requirements defined: 2026-06-17*
*Last updated: 2026-06-17 after initial definition*
