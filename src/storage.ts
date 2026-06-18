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

/** Lädt ALLE Highscores über alle Scheiben-/Stapel-Kombinationen hinweg. */
export function loadAllHighscores(): HighscoreEntry[] {
  try {
    const all: HighscoreEntry[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (!key || !key.startsWith(`${HS_PREFIX}.`)) continue;
      const raw = localStorage.getItem(key);
      if (!raw) continue;
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) all.push(...parsed);
    }
    return all;
  } catch {
    return [];
  }
}

/** Aktualisiert einen vorhandenen Highscore-Eintrag. */
export function updateHighscore(
  oldEntry: HighscoreEntry,
  newEntry: HighscoreEntry,
): HighscoreEntry[] {
  // Wenn sich disc/peg geändert haben, lösche aus altem Bucket und füge in neuem ein.
  if (oldEntry.discCount !== newEntry.discCount || oldEntry.pegCount !== newEntry.pegCount) {
    deleteHighscore(oldEntry);
    return saveHighscore(newEntry);
  }
  const list = loadHighscores(oldEntry.discCount, oldEntry.pegCount);
  const idx = list.findIndex((e) => e.id === oldEntry.id);
  if (idx === -1) {
    return saveHighscore(newEntry);
  }
  list[idx] = newEntry;
  list.sort((a, b) => a.moves - b.moves);
  const trimmed = list.slice(0, MAX_ENTRIES);
  try {
    localStorage.setItem(
      keyFor(newEntry.discCount, newEntry.pegCount),
      JSON.stringify(trimmed),
    );
  } catch {
    /* noop */
  }
  return trimmed;
}

/** Löscht einen einzelnen Highscore-Eintrag. */
export function deleteHighscore(entry: HighscoreEntry): void {
  const list = loadHighscores(entry.discCount, entry.pegCount);
  const filtered = list.filter((e) => e.id !== entry.id);
  try {
    localStorage.setItem(
      keyFor(entry.discCount, entry.pegCount),
      JSON.stringify(filtered),
    );
  } catch {
    /* noop */
  }
}

/** Löscht ALLE Highscore-Einträge (alle Kombinationen). */
export function clearAllHighscores(): void {
  try {
    const toRemove: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith(`${HS_PREFIX}.`)) toRemove.push(key);
    }
    for (const key of toRemove) localStorage.removeItem(key);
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

// ===== Admin-PIN =====
const ADMIN_PIN_KEY = "hanoi.adminPin";
export const DEFAULT_ADMIN_PIN = "1234";

export function loadAdminPin(): string {
  try {
    return localStorage.getItem(ADMIN_PIN_KEY) ?? DEFAULT_ADMIN_PIN;
  } catch {
    return DEFAULT_ADMIN_PIN;
  }
}

export function saveAdminPin(pin: string): void {
  try {
    if (pin) localStorage.setItem(ADMIN_PIN_KEY, pin);
  } catch {
    /* noop */
  }
}

export function resetAdminPin(): void {
  try {
    localStorage.removeItem(ADMIN_PIN_KEY);
  } catch {
    /* noop */
  }
}

// ===== Volle Datenrücksetzung =====
/** Entfernt alle hanoi.*-Schlüssel aus dem localStorage. */
export function clearAllAppData(): void {
  try {
    const toRemove: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith("hanoi.")) toRemove.push(key);
    }
    for (const key of toRemove) localStorage.removeItem(key);
  } catch {
    /* noop */
  }
}

// ===== Fokus-Modus (UI-Präferenz) =====
const FOCUS_KEY = "hanoi.focusMode";

export function loadFocusMode(): boolean {
  try {
    return localStorage.getItem(FOCUS_KEY) === "1";
  } catch {
    return false;
  }
}

export function saveFocusMode(on: boolean): void {
  try {
    if (on) localStorage.setItem(FOCUS_KEY, "1");
    else localStorage.removeItem(FOCUS_KEY);
  } catch {
    /* noop */
  }
}
