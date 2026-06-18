import { useEffect, useMemo, useRef, useState } from "react";
import { AdminPanel } from "./components/AdminPanel";
import { Board } from "./components/Board";
import { ConfigPanel } from "./components/ConfigPanel";
import { FocusToggle } from "./components/FocusToggle";
import { GameInfo } from "./components/GameInfo";
import { HighscoreList } from "./components/HighscoreList";
import { ThemeToggle } from "./components/ThemeToggle";
import { WinDialog } from "./components/WinDialog";
import { useHanoiGame } from "./hooks/useHanoiGame";
import {
  type HighscoreEntry,
  loadFocusMode,
  loadHighscores,
  loadLastConfig,
  loadLastPlayerName,
  saveFocusMode,
  saveHighscore,
  saveLastConfig,
  saveLastPlayerName,
} from "./storage";
import { DEFAULT_CONFIG, type GameConfig, optimalMoveCount } from "./types";

type WinInfo = {
  open: boolean;
  moves: number;
  discCount: number;
  pegCount: number;
  playerName: string;
  rank: number | null;
};

function makeId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function App() {
  // Initiale Konfiguration aus localStorage oder Default.
  const initialConfig = useMemo<GameConfig>(() => {
    const stored = loadLastConfig();
    const lastName = loadLastPlayerName();
    return {
      ...DEFAULT_CONFIG,
      ...(stored ?? {}),
      playerName: stored?.playerName ?? lastName ?? "",
    };
  }, []);

  const [config, setConfig] = useState<GameConfig>(initialConfig);
  const [win, setWin] = useState<WinInfo | null>(null);
  const [highscoreRefresh, setHighscoreRefresh] = useState(0);
  const [adminOpen, setAdminOpen] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);
  const [focusMode, setFocusMode] = useState<boolean>(() => loadFocusMode());
  const lastSavedConfigRef = useRef<string>(JSON.stringify(initialConfig));

  const game = useHanoiGame(config);

  // Konfiguration in localStorage sichern, wenn sie sich ändert.
  useEffect(() => {
    const serialized = JSON.stringify(config);
    if (serialized !== lastSavedConfigRef.current) {
      lastSavedConfigRef.current = serialized;
      saveLastConfig(config);
      saveLastPlayerName(config.playerName);
    }
  }, [config]);

  // Fokus-Modus persistieren
  useEffect(() => {
    saveFocusMode(focusMode);
  }, [focusMode]);

  // Tastenkürzel: 'F' schaltet Fokus-Modus um
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "f" || e.key === "F") {
        // Nicht auslösen, wenn User gerade in einem Input tippt
        const target = e.target as HTMLElement | null;
        const tag = target?.tagName?.toLowerCase();
        if (tag === "input" || tag === "textarea" || target?.isContentEditable) {
          return;
        }
        if (e.metaKey || e.ctrlKey || e.altKey) return;
        e.preventDefault();
        setFocusMode((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Gewinn-Erkennung: Score speichern und Dialog zeigen.
  useEffect(() => {
    if (!game.isWon) return;
    // Mehrfaches Triggern verhindern: moves === 0 heißt frisches Spiel, gewinnen
    // ist nur möglich, wenn moves > 0.
    if (game.moves === 0) return;
    if (win?.open) return; // Dialog ist bereits offen

    const entry: HighscoreEntry = {
      id: makeId(),
      playerName: config.playerName.trim() || "Anonym",
      moves: game.moves,
      discCount: config.discCount,
      pegCount: config.pegCount,
      date: new Date().toISOString(),
    };
    const updated = saveHighscore(entry);
    const rank = updated.findIndex((e) => e.id === entry.id) + 1;
    setHighscoreRefresh((n) => n + 1);
    setWin({
      open: true,
      moves: game.moves,
      discCount: config.discCount,
      pegCount: config.pegCount,
      playerName: entry.playerName,
      rank: rank > 0 ? rank : null,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [game.isWon, game.moves]);

  const handleStartNewGame = () => {
    game.reset(config);
    setWin(null);
  };

  const handleResetCurrent = () => {
    game.reset();
    setWin(null);
  };

  const handleConfigChange = (next: GameConfig) => {
    setConfig(next);
  };

  const canStart = config.playerName.trim().length > 0;

  // Beim ersten Render: Highscores-Liste einmalig anstoßen,
  // damit die richtigen Einträge sichtbar sind.
  useEffect(() => {
    setHighscoreRefresh((n) => n + 1);
  }, []);

  // Aktuelle Highscores für die Sidebar (nicht zwingend nötig, da eigene Komponente).
  const _initialScores = useMemo(
    () => loadHighscores(config.discCount, config.pegCount),
    [config.discCount, config.pegCount, highscoreRefresh],
  );
  void _initialScores;

  return (
    <div className="min-h-full flex flex-col">
      {/* Header */}
      <header className="px-4 sm:px-6 lg:px-10 py-4 sm:py-6">
        <div className="mx-auto max-w-6xl flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className="h-10 w-10 sm:h-12 sm:w-12 rounded-2xl
                         bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500
                         shadow-[var(--shadow-pop)]
                         flex items-center justify-center text-white font-bold text-lg sm:text-xl"
              aria-hidden
            >
              H
            </div>
            <div>
              <h1 className="text-lg sm:text-2xl font-bold tracking-tight">
                Türme von Hanoi
              </h1>
              <p className="text-xs sm:text-sm text-[var(--color-fg-muted)]">
                Klassisches Logikspiel mit anpassbarer Schwierigkeit
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <FocusToggle focused={focusMode} onToggle={() => setFocusMode((v) => !v)} />
            <button
              type="button"
              onClick={() => setInfoOpen(true)}
              aria-label="Spielinfo öffnen"
              title="Über das Spiel"
              className="relative inline-flex h-10 w-10 items-center justify-center
                         rounded-2xl border border-[var(--color-border)]
                         bg-gradient-to-br from-[var(--color-bg-elevated)] to-[var(--color-bg-muted)]
                         hover:brightness-110
                         shadow-[var(--shadow-soft)]
                         focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
            >
              <span className="text-lg" aria-hidden>ℹ️</span>
            </button>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main
        className={[
          "flex-1 px-4 sm:px-6 lg:px-10",
          focusMode
            ? "flex flex-col pb-3 sm:pb-5"
            : "pb-10",
        ].join(" ")}
      >
        {focusMode ? (
          // Fokus-Modus: Brett füllt die gesamte verfügbare Höhe,
          // Einstellungen und Highscore sind ausgeblendet.
          <div className="mx-auto w-full max-w-7xl flex-1 flex flex-col gap-3 sm:gap-4">
            <Board
              board={game.board}
              selectedPeg={game.selectedPeg}
              moves={game.moves}
              onSelectPeg={game.selectPeg}
              canMoveFrom={game.canMoveFrom}
              canMoveTo={game.canMoveTo}
              discStyle={config.discStyle}
              focused
            />
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs sm:text-sm text-[var(--color-fg-muted)]">
              <span>
                <strong className="text-[var(--color-fg-base)]">
                  {config.discCount}
                </strong>{" "}
                Scheibe{config.discCount === 1 ? "" : "n"}
              </span>
              <span aria-hidden>·</span>
              <span>
                <strong className="text-[var(--color-fg-base)]">
                  {config.pegCount}
                </strong>{" "}
                Stapel
              </span>
              <span aria-hidden>·</span>
              <span>
                <strong className="text-[var(--color-fg-base)] tabular-nums">
                  {game.moves}
                </strong>{" "}
                Zug{game.moves === 1 ? "" : "e"}
              </span>
              <span aria-hidden>·</span>
              <span>
                Optimal:{" "}
                <strong className="text-[var(--color-fg-base)] tabular-nums">
                  {optimalMoveCount(config.discCount)}
                </strong>
              </span>
              <span aria-hidden>·</span>
              <span className="opacity-70">Tipp: Taste F verlässt den Fokus-Modus</span>
            </div>
          </div>
        ) : (
          // Normalansicht: 2-spaltiges Grid mit Sidebar
          <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
            {/* Linke Spalte: Einstellungen */}
            <div className="lg:col-span-1 order-2 lg:order-1 space-y-4 sm:space-y-6">
              <ConfigPanel
                config={config}
                onChange={handleConfigChange}
                onStartNewGame={handleStartNewGame}
                onResetCurrent={handleResetCurrent}
                canStart={canStart}
              />
              <HighscoreList
                discCount={config.discCount}
                pegCount={config.pegCount}
                refreshKey={highscoreRefresh}
                onOpenAdmin={() => setAdminOpen(true)}
              />
            </div>

            {/* Rechte Spalte: Spielfeld */}
            <div className="lg:col-span-2 order-1 lg:order-2">
              <Board
                board={game.board}
                selectedPeg={game.selectedPeg}
                moves={game.moves}
                onSelectPeg={game.selectPeg}
                canMoveFrom={game.canMoveFrom}
                canMoveTo={game.canMoveTo}
                discStyle={config.discStyle}
              />
              <p className="mt-3 text-xs text-center text-[var(--color-fg-muted)]">
                Tipp: Klicke zuerst auf den Stapel mit der obersten Scheibe, die
                du bewegen möchtest, und anschließend auf den Ziel-Stapel. Drücke
                F für den Fokus-Modus.
              </p>
            </div>
          </div>
        )}
      </main>

      {!focusMode && (
        <footer className="px-4 sm:px-6 lg:px-10 py-4 text-center text-xs text-[var(--color-fg-muted)]">
          <p>Reagiert auf Theme-Wechsel · Highscores lokal gespeichert</p>
        </footer>
      )}

      {/* Win Dialog */}
      {win && (
        <WinDialog
          open={win.open}
          moves={win.moves}
          discCount={win.discCount}
          pegCount={win.pegCount}
          playerName={win.playerName}
          rank={win.rank}
          onPlayAgain={handleStartNewGame}
          onClose={() => setWin((w) => (w ? { ...w, open: false } : w))}
        />
      )}

      {/* Admin-Bereich (PIN-geschützt) */}
      <AdminPanel
        open={adminOpen}
        onClose={() => setAdminOpen(false)}
        onDataChanged={() => setHighscoreRefresh((n) => n + 1)}
      />

      {/* Spielinfo */}
      <GameInfo open={infoOpen} onClose={() => setInfoOpen(false)} />
    </div>
  );
}
