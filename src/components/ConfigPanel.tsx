import {
  MAX_DISCS,
  MAX_PEGS,
  MIN_DISCS,
  MIN_PEGS,
  type GameConfig,
} from "../types";

type ConfigPanelProps = {
  config: GameConfig;
  onChange: (next: GameConfig) => void;
  onStartNewGame: () => void;
  onResetCurrent: () => void;
  canStart: boolean;
};

function clamp(value: number, min: number, max: number): number {
  if (Number.isNaN(value)) return min;
  return Math.min(max, Math.max(min, Math.floor(value)));
}

export function ConfigPanel({
  config,
  onChange,
  onStartNewGame,
  onResetCurrent,
  canStart,
}: ConfigPanelProps) {
  return (
    <section
      className="w-full rounded-3xl p-4 sm:p-6
                 bg-gradient-to-br from-[var(--color-bg-elevated)] to-[var(--color-bg-muted)]
                 border border-[var(--color-border)]
                 shadow-[var(--shadow-soft)]"
      aria-label="Spielkonfiguration"
    >
      <h2 className="text-lg sm:text-xl font-bold tracking-tight mb-4">
        Einstellungen
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="player-name"
            className="block text-xs uppercase tracking-wider text-[var(--color-fg-muted)] mb-1.5"
          >
            Spielername
          </label>
          <input
            id="player-name"
            type="text"
            value={config.playerName}
            onChange={(e) =>
              onChange({ ...config, playerName: e.target.value })
            }
            maxLength={24}
            placeholder="Dein Name"
            className="w-full rounded-xl border border-[var(--color-border)]
                       bg-[var(--color-bg-base)] text-[var(--color-fg-base)]
                       px-3 py-2
                       focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]
                       placeholder:text-[var(--color-fg-muted)]"
            autoComplete="off"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label
              htmlFor="disc-count"
              className="block text-xs uppercase tracking-wider text-[var(--color-fg-muted)] mb-1.5"
            >
              Scheiben
            </label>
            <div className="flex items-center gap-1">
              <button
                type="button"
                aria-label="Scheibe weniger"
                onClick={() =>
                  onChange({
                    ...config,
                    discCount: clamp(config.discCount - 1, MIN_DISCS, MAX_DISCS),
                  })
                }
                className="h-9 w-9 rounded-xl border border-[var(--color-border)]
                           bg-[var(--color-bg-base)] text-[var(--color-fg-base)]
                           hover:bg-[var(--color-bg-muted)]
                           font-bold text-lg"
              >
                −
              </button>
              <input
                id="disc-count"
                type="number"
                min={MIN_DISCS}
                max={MAX_DISCS}
                value={config.discCount}
                onChange={(e) =>
                  onChange({
                    ...config,
                    discCount: clamp(
                      Number(e.target.value),
                      MIN_DISCS,
                      MAX_DISCS,
                    ),
                  })
                }
                className="w-full text-center rounded-xl border border-[var(--color-border)]
                           bg-[var(--color-bg-base)] text-[var(--color-fg-base)]
                           px-2 py-2 [appearance:textfield]
                           focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
              />
              <button
                type="button"
                aria-label="Scheibe mehr"
                onClick={() =>
                  onChange({
                    ...config,
                    discCount: clamp(config.discCount + 1, MIN_DISCS, MAX_DISCS),
                  })
                }
                className="h-9 w-9 rounded-xl border border-[var(--color-border)]
                           bg-[var(--color-bg-base)] text-[var(--color-fg-base)]
                           hover:bg-[var(--color-bg-muted)]
                           font-bold text-lg"
              >
                +
              </button>
            </div>
            <p className="mt-1 text-[10px] text-[var(--color-fg-muted)]">
              {MIN_DISCS}–{MAX_DISCS}
            </p>
          </div>

          <div>
            <label
              htmlFor="peg-count"
              className="block text-xs uppercase tracking-wider text-[var(--color-fg-muted)] mb-1.5"
            >
              Stapel
            </label>
            <div className="flex items-center gap-1">
              <button
                type="button"
                aria-label="Stapel weniger"
                onClick={() =>
                  onChange({
                    ...config,
                    pegCount: clamp(config.pegCount - 1, MIN_PEGS, MAX_PEGS),
                  })
                }
                className="h-9 w-9 rounded-xl border border-[var(--color-border)]
                           bg-[var(--color-bg-base)] text-[var(--color-fg-base)]
                           hover:bg-[var(--color-bg-muted)]
                           font-bold text-lg"
              >
                −
              </button>
              <input
                id="peg-count"
                type="number"
                min={MIN_PEGS}
                max={MAX_PEGS}
                value={config.pegCount}
                onChange={(e) =>
                  onChange({
                    ...config,
                    pegCount: clamp(
                      Number(e.target.value),
                      MIN_PEGS,
                      MAX_PEGS,
                    ),
                  })
                }
                className="w-full text-center rounded-xl border border-[var(--color-border)]
                           bg-[var(--color-bg-base)] text-[var(--color-fg-base)]
                           px-2 py-2 [appearance:textfield]
                           focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
              />
              <button
                type="button"
                aria-label="Stapel mehr"
                onClick={() =>
                  onChange({
                    ...config,
                    pegCount: clamp(config.pegCount + 1, MIN_PEGS, MAX_PEGS),
                  })
                }
                className="h-9 w-9 rounded-xl border border-[var(--color-border)]
                           bg-[var(--color-bg-base)] text-[var(--color-fg-base)]
                           hover:bg-[var(--color-bg-muted)]
                           font-bold text-lg"
              >
                +
              </button>
            </div>
            <p className="mt-1 text-[10px] text-[var(--color-fg-muted)]">
              {MIN_PEGS}–{MAX_PEGS}
            </p>
          </div>
        </div>
      </div>

      {/* Disc-Stil: flach (Standard) vs. echte 3D-Holzscheiben */}
      <div className="mt-4">
        <span className="block text-xs uppercase tracking-wider text-[var(--color-fg-muted)] mb-1.5">
          Disc-Stil
        </span>
        <div
          className="grid grid-cols-2 gap-1 p-1 rounded-2xl
                     bg-[var(--color-bg-base)] border border-[var(--color-border)]"
          role="radiogroup"
          aria-label="Disc-Stil"
        >
          {(
            [
              { value: "flat" as const, label: "Flach" },
              { value: "real" as const, label: "Echt (3D)" },
            ]
          ).map((opt) => {
            const selected = config.discStyle === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => onChange({ ...config, discStyle: opt.value })}
                className={[
                  "px-3 py-2 rounded-xl text-sm font-semibold transition-colors",
                  selected
                    ? "bg-gradient-to-r from-indigo-500 to-fuchsia-500 text-white shadow-[var(--shadow-soft)]"
                    : "text-[var(--color-fg-muted)] hover:text-[var(--color-fg-base)]",
                ].join(" ")}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={onStartNewGame}
          disabled={!canStart}
          className="inline-flex items-center justify-center gap-2
                     px-4 py-2.5 rounded-2xl font-semibold text-white
                     bg-gradient-to-r from-indigo-500 to-fuchsia-500
                     hover:from-indigo-400 hover:to-fuchsia-400
                     disabled:opacity-50 disabled:cursor-not-allowed
                     shadow-[var(--shadow-pop)]
                     focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
        >
          Neues Spiel starten
        </button>
        <button
          type="button"
          onClick={onResetCurrent}
          className="inline-flex items-center justify-center
                     px-4 py-2.5 rounded-2xl font-semibold
                     bg-[var(--color-bg-base)] text-[var(--color-fg-base)]
                     border border-[var(--color-border)]
                     hover:bg-[var(--color-bg-muted)]
                     focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
        >
          Brett zurücksetzen
        </button>
      </div>

      {!canStart && (
        <p className="mt-3 text-xs text-[var(--color-fg-muted)]">
          Bitte gib einen Spielernamen ein, um zu starten.
        </p>
      )}
    </section>
  );
}
