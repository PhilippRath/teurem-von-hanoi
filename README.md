# Türme von Hanoi

Ein modernes, webbasiertes Türme-von-Hanoi-Spiel mit konfigurierbarer
Scheiben- und Stapelanzahl, lokaler Highscore-Liste und Dark/Light-Mode.

## Features

- 🎚️ **Dynamische Konfiguration** – Scheiben (2–10) und Stapel (3–8) frei wählbar
- 🏆 **Highscore-Liste** – pro Scheiben-/Stapel-Kombination, Top 10, persistiert in `localStorage`
- 🎨 **Modernes UI** – Farbverläufe, abgerundete Ecken, sanfte Übergänge
- 🌗 **Dark & Light Mode** – automatische Erkennung des System-Themes + manueller Toggle
- 📱 **Responsive** – funktioniert auf Desktop, Tablet und Smartphone
- ⚡ **React 19 + TypeScript + Tailwind v4 + Vite 7**

## Schnellstart

```bash
npm install
npm run dev
```

Anschließend <http://localhost:5173> öffnen.

## Skripte

| Befehl              | Zweck                                       |
| ------------------- | ------------------------------------------- |
| `npm run dev`       | Entwicklungs-Server starten                 |
| `npm run build`     | Produktions-Build erstellen                 |
| `npm run preview`   | Produktions-Build lokal ansehen             |
| `npm run typecheck` | TypeScript-Validierung (ohne Ausgabe)       |

## Spielanleitung

1. **Name eingeben** – Pflichtfeld für die Highscore-Liste.
2. **Konfiguration wählen** – Scheiben und Stapel nach Wunsch einstellen.
   - Default: 4 Scheiben, 3 Stapel
3. **"Neues Spiel starten"** klicken.
4. Ziel: alle Scheiben vom ersten (A) auf den letzten Stapel (Ziel) bewegen.
   - Nur die **oberste** Scheibe darf bewegt werden.
   - Eine größere Scheibe darf **nicht** auf einer kleineren abgelegt werden.
5. Bei Gewinn wird der Score (Zuganzahl) automatisch in die Highscore-Liste
   aufgenommen.

## Bedienung

- **Stapel auswählen** → klicke zuerst auf den Quell-Stapel, dann auf das Ziel.
- **Auswahl aufheben** → klicke erneut auf den bereits ausgewählten Stapel.
- **Theme wechseln** → Klick auf den Mond/Sonne-Button oben rechts.

## Persistenz

Daten werden **ausschließlich lokal** im Browser gespeichert (`localStorage`):

- `hanoi.theme` – aktuelles Theme (`light` / `dark`)
- `hanoi.lastPlayerName` – zuletzt eingegebener Name
- `hanoi.lastConfig` – letzte Spieleinstellung
- `hanoi.highscores.<discs>.<pegs>` – Highscore-Liste pro Kombination

## Projektstruktur

```
hanoi/
├── .planning/                # GSD-Planungsartefakte (PROJECT, REQUIREMENTS, ROADMAP, STATE)
├── public/
│   └── favicon.svg           # Hanoi-Logo
├── src/
│   ├── components/
│   │   ├── Board.tsx         # Spielfeld-Container
│   │   ├── ConfigPanel.tsx   # Einstellungen (Name, Scheiben, Stapel)
│   │   ├── Disc.tsx          # Einzelne Scheibe
│   │   ├── HighscoreList.tsx # Bestenliste
│   │   ├── Peg.tsx           # Stapel
│   │   ├── ThemeToggle.tsx   # Light/Dark-Switch
│   │   └── WinDialog.tsx     # Gewinn-Modal
│   ├── hooks/
│   │   ├── useHanoiGame.ts   # Spielzustand + Logik
│   │   └── useTheme.tsx      # Theme-Provider
│   ├── __tests__/
│   │   └── hanoi.test.ts     # Smoke-Tests für die Logik
│   ├── App.tsx               # Hauptkomponente
│   ├── main.tsx              # Entry-Point
│   ├── index.css             # Tailwind v4 + Theme-Tokens
│   ├── storage.ts            # localStorage-Wrapper
│   ├── types.ts              # Spiellogik + Types
│   └── vite-env.d.ts
├── index.html                # Inkl. Pre-Hydration-Theme-Script
├── package.json
├── tsconfig.json / .app.json / .node.json
├── vite.config.ts
└── README.md
```

## Mathematischer Hintergrund

Die minimale Zuganzahl für das klassische 3-Stapel-Hanoi mit `n` Scheiben
beträgt `2ⁿ - 1`:

| Scheiben | Optimale Züge |
| -------- | ------------- |
| 1        | 1             |
| 2        | 3             |
| 3        | 7             |
| 4        | 15            |
| 5        | 31            |
| 6        | 63            |
| 7        | 127           |
| 8        | 255           |
| 9        | 511           |
| 10       | 1023          |

Mit mehr als 3 Stapeln ist das Problem deutlich komplexer (Frame-Stewart-
Vermutung) – die App rechnet hier nur die klassische 3-Stapel-Optimale aus und
zeigt sie als Referenz.

## Lizenz

Privat / Ausbildungsprojekt.
