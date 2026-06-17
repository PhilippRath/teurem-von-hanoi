/**
 * LocalStorage-Persistenz für Highscores und Spielername.
 *
 * - Highscores werden pro Scheiben+Stapel-Kombination gespeichert.
 * - Sortierung: wenigste Züge zuerst.
 * - Pro Kombination werden max. 10 Einträge behalten.
 */

import type { GameConfig } from "./types";

export type HighscoreEntry = {
  id: string;
  playerName: string;
  moves: number;
  discCount: number;
  pegCount: number;
  date: string; // ISO-String
};

const HS_PREFIX = "hanoi.highscores";
const NAME_KEY = "hanoi.lastPlayerName";
const CONFIG_KEY = "hanoi.lastConfig";
const THEME_KEY = "hanoi.theme";
const MAX_ENTRIES = 10;

function keyFor(discCount: number, pegCount: number): string {
  return `${HS_PREFIX}.${discCount}.${pegCount}`;
}

export function loadHighscores(discCount: number, pegCount: number): HighscoreEntry[] {
  try {
    const raw = localStorage.getItem(keyFor(discCount, pegCount));
    if (!raw) return [];
    const parsed = JSON.parse(raw) as HighscoreEntry[];
    if (!Array.isArray(parsed)) return [];
    return parsed.slice(0, MAX_ENTRIES);
  } catch {
    return [];
  }
}

export function saveHighscore(entry: HighscoreEntry): HighscoreEntry[] {
  const list = loadHighscores(entry.discCount, entry.pegCount);
  list.push(entry);
  list.sort((a, b) => a.moves - b.moves);
  const trimmed = list.slice(0, MAX_ENTRIES);
  try {
    localStorage.setItem(
      keyFor(entry.discCount, entry.pegCount),
      JSON.stringify(trimmed),
    );
  } catch {
    /* Quota überschritten o.ä. – still ignorieren */
  }
  return trimmed;
}

export function clearHighscores(discCount: number, pegCount: number): void {
  try {
    localStorage.removeItem(keyFor(discCount, pegCount));
  } catch {
    /* noop */
  }
}

export function loadLastPlayerName(): string {
  try {
    return localStorage.getItem(NAME_KEY) ?? "";
  } catch {
    return "";
  }
}

export function saveLastPlayerName(name: string): void {
  try {
    if (name) localStorage.setItem(NAME_KEY, name);
    else localStorage.removeItem(NAME_KEY);
  } catch {
    /* noop */
  }
}

export function loadLastConfig(): Partial<GameConfig> | null {
  try {
    const raw = localStorage.getItem(CONFIG_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as Partial<GameConfig>;
  } catch {
    return null;
  }
}

export function saveLastConfig(config: GameConfig): void {
  try {
    localStorage.setItem(CONFIG_KEY, JSON.stringify(config));
  } catch {
    /* noop */
  }
}

export type Theme = "light" | "dark";
export function loadTheme(): Theme | null {
  try {
    const v = localStorage.getItem(THEME_KEY);
    return v === "light" || v === "dark" ? v : null;
  } catch {
    return null;
  }
}

export function saveTheme(theme: Theme): void {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    /* noop */
  }
}
