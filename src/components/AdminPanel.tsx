/**
 * AdminPanel – PIN-geschützter Bereich zur Highscore-Verwaltung.
 *
 * Inhalt:
 *  1. PIN-Eingabe (gespeichert in localStorage, Standard: 1234).
 *  2. Highscores anzeigen / bearbeiten / löschen / manuell hinzufügen.
 *  3. PIN ändern.
 *  4. Alle Daten zurücksetzen.
 */

import { useEffect, useMemo, useState } from "react";
import {
  DEFAULT_ADMIN_PIN,
  type HighscoreEntry,
  clearAllAppData,
  clearAllHighscores,
  deleteHighscore,
  loadAdminPin,
  loadAllHighscores,
  resetAdminPin,
  saveAdminPin,
  saveHighscore,
  updateHighscore,
} from "../storage";
import { MAX_DISCS, MAX_PEGS, MIN_DISCS, MIN_PEGS } from "../types";

type AdminTab = "scores" | "pin" | "data";

type AdminPanelProps = {
  open: boolean;
  onClose: () => void;
  /** Wird aufgerufen, wenn Highscores sich ändern, damit die Sidebar aktualisiert. */
  onDataChanged: () => void;
};

function makeId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function AdminPanel({ open, onClose, onDataChanged }: AdminPanelProps) {
  const [pinInput, setPinInput] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [pinError, setPinError] = useState<string | null>(null);
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [lockedUntil, setLockedUntil] = useState<number | null>(null);
  const [tab, setTab] = useState<AdminTab>("scores");
  const [allEntries, setAllEntries] = useState<HighscoreEntry[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editDraft, setEditDraft] = useState<HighscoreEntry | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [addDraft, setAddDraft] = useState<{
    playerName: string;
    moves: string;
    discCount: string;
    pegCount: string;
  }>({ playerName: "", moves: "", discCount: "4", pegCount: "3" });

  // Beim Öffnen zurücksetzen
  useEffect(() => {
    if (open) {
      setPinInput("");
      setUnlocked(false);
      setPinError(null);
      setFailedAttempts(0);
      setLockedUntil(null);
      setTab("scores");
      setEditingId(null);
      setEditDraft(null);
      setShowAddForm(false);
    }
  }, [open]);

  // Lockout-Timer
  useEffect(() => {
    if (lockedUntil === null) return;
    const id = setInterval(() => {
      if (Date.now() >= lockedUntil) {
        setLockedUntil(null);
        setFailedAttempts(0);
      }
    }, 500);
    return () => clearInterval(id);
  }, [lockedUntil]);

  // ESC schließt das Modal
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const reloadEntries = () => {
    setAllEntries(loadAllHighscores());
  };

  // Highscores nach Entsperren laden
  useEffect(() => {
    if (unlocked) reloadEntries();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [unlocked]);

  const handlePinSubmit = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (lockedUntil && Date.now() < lockedUntil) {
      const remaining = Math.ceil((lockedUntil - Date.now()) / 1000);
      setPinError(`Zu viele Fehlversuche. Bitte ${remaining}s warten.`);
      return;
    }
    const actualPin = loadAdminPin();
    if (pinInput === actualPin) {
      setUnlocked(true);
      setPinError(null);
      setFailedAttempts(0);
    } else {
      const next = failedAttempts + 1;
      setFailedAttempts(next);
      if (next >= 3) {
        const until = Date.now() + 30_000;
        setLockedUntil(until);
        setPinError("Zu viele Fehlversuche. 30 Sekunden Sperre.");
      } else {
        setPinError(`Falscher PIN. Noch ${3 - next} Versuch${3 - next === 1 ? "" : "e"}.`);
      }
      setPinInput("");
    }
  };

  const handleSaveEdit = () => {
    if (!editingId || !editDraft) return;
    const old = allEntries.find((e) => e.id === editingId);
    if (!old) return;
    const updated: HighscoreEntry = {
      ...editDraft,
      id: old.id,
      playerName: editDraft.playerName.trim() || "Anonym",
      moves: Math.max(1, Math.floor(editDraft.moves)),
      discCount: Math.max(MIN_DISCS, Math.min(MAX_DISCS, Math.floor(editDraft.discCount))),
      pegCount: Math.max(MIN_PEGS, Math.min(MAX_PEGS, Math.floor(editDraft.pegCount))),
      date: editDraft.date,
    };
    updateHighscore(old, updated);
    reloadEntries();
    onDataChanged();
    setEditingId(null);
    setEditDraft(null);
  };

  const handleDelete = (entry: HighscoreEntry) => {
    if (!window.confirm(`Eintrag von "${entry.playerName}" wirklich löschen?`))
      return;
    deleteHighscore(entry);
    reloadEntries();
    onDataChanged();
  };

  const handleAdd = (e?: React.FormEvent) => {
    e?.preventDefault();
    const moves = Number(addDraft.moves);
    const discCount = Number(addDraft.discCount);
    const pegCount = Number(addDraft.pegCount);
    if (Number.isNaN(moves) || moves < 1) {
      window.alert("Bitte eine gültige Zuganzahl eingeben.");
      return;
    }
    if (Number.isNaN(discCount) || discCount < MIN_DISCS || discCount > MAX_DISCS) {
      window.alert(`Scheiben müssen zwischen ${MIN_DISCS} und ${MAX_DISCS} sein.`);
      return;
    }
    if (Number.isNaN(pegCount) || pegCount < MIN_PEGS || pegCount > MAX_PEGS) {
      window.alert(`Stapel müssen zwischen ${MIN_PEGS} und ${MAX_PEGS} sein.`);
      return;
    }
    const entry: HighscoreEntry = {
      id: makeId(),
      playerName: addDraft.playerName.trim() || "Anonym",
      moves: Math.floor(moves),
      discCount: Math.floor(discCount),
      pegCount: Math.floor(pegCount),
      date: new Date().toISOString(),
    };
    saveHighscore(entry);
    reloadEntries();
    onDataChanged();
    setShowAddForm(false);
    setAddDraft({ playerName: "", moves: "", discCount: "4", pegCount: "3" });
  };

  const handleClearAllScores = () => {
    if (
      !window.confirm(
        "Wirklich ALLE Highscores (alle Scheiben-/Stapel-Kombinationen) löschen?",
      )
    )
      return;
    clearAllHighscores();
    reloadEntries();
    onDataChanged();
  };

  const handleResetAll = () => {
    if (
      !window.confirm(
        "Wirklich ALLE App-Daten löschen (Highscores, Theme, Name, Konfiguration, PIN)?",
      )
    )
      return;
    if (!window.confirm("Letzte Warnung: Alle Daten gehen verloren. Fortfahren?"))
      return;
    clearAllAppData();
    // Kurze Verzögerung, damit der User das Result "sieht"
    setTimeout(() => {
      window.location.reload();
    }, 100);
  };

  // Sortiert nach Datum (neueste zuerst)
  const sortedEntries = useMemo(
    () =>
      [...allEntries].sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
      ),
    [allEntries],
  );

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4
                 bg-slate-900/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] flex flex-col rounded-3xl
                   bg-gradient-to-br from-[var(--color-bg-elevated)] to-[var(--color-bg-muted)]
                   border border-[var(--color-border)]
                   shadow-[var(--shadow-pop)]
                   animate-pop"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-5 border-b border-[var(--color-border)]">
          <div>
            <h3
              id="admin-title"
              className="text-xl sm:text-2xl font-bold tracking-tight"
            >
              Admin-Bereich
            </h3>
            <p className="text-xs text-[var(--color-fg-muted)] mt-0.5">
              Verwaltung von Highscores, PIN und App-Daten
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Schließen"
            className="h-9 w-9 rounded-xl border border-[var(--color-border)]
                       bg-[var(--color-bg-base)] hover:bg-[var(--color-bg-muted)]
                       flex items-center justify-center text-lg"
          >
            ×
          </button>
        </div>

        {!unlocked ? (
          <form
            onSubmit={handlePinSubmit}
            className="p-6 sm:p-8 flex flex-col items-center gap-4"
          >
            <div
              className="h-16 w-16 rounded-2xl bg-gradient-to-br from-rose-400 to-rose-600
                         flex items-center justify-center text-3xl shadow-[var(--shadow-soft)]"
              aria-hidden
            >
              🔒
            </div>
            <p className="text-sm text-[var(--color-fg-muted)] text-center max-w-sm">
              Bitte den Admin-PIN eingeben, um den Bereich freizuschalten.
            </p>
            <input
              type="password"
              inputMode="numeric"
              autoComplete="off"
              autoFocus
              value={pinInput}
              onChange={(e) => {
                setPinInput(e.target.value.replace(/\D/g, "").slice(0, 12));
                setPinError(null);
              }}
              disabled={lockedUntil !== null && Date.now() < lockedUntil}
              placeholder="PIN"
              aria-label="Admin-PIN"
              className="w-48 text-center text-2xl tracking-[0.5em] rounded-2xl
                         border border-[var(--color-border)]
                         bg-[var(--color-bg-base)] text-[var(--color-fg-base)]
                         px-4 py-3
                         focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
            />
            {pinError && (
              <p className="text-sm text-[var(--color-danger)]">{pinError}</p>
            )}
            <button
              type="submit"
              disabled={!pinInput || (lockedUntil !== null && Date.now() < lockedUntil)}
              className="px-5 py-2.5 rounded-2xl font-semibold text-white
                         bg-gradient-to-r from-indigo-500 to-fuchsia-500
                         hover:from-indigo-400 hover:to-fuchsia-400
                         disabled:opacity-50 disabled:cursor-not-allowed
                         shadow-[var(--shadow-pop)]
                         focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
            >
              Entsperren
            </button>
            <p className="text-[11px] text-[var(--color-fg-muted)] mt-2">
              Standard-PIN: <code className="font-mono">{DEFAULT_ADMIN_PIN}</code>
              {" "}– kann nach dem Login geändert werden.
            </p>
          </form>
        ) : (
          <>
            <div className="flex border-b border-[var(--color-border)]">
              {(
                [
                  { id: "scores", label: "Highscores" },
                  { id: "pin", label: "PIN" },
                  { id: "data", label: "Daten" },
                ] as { id: AdminTab; label: string }[]
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={[
                    "flex-1 px-4 py-3 text-sm font-semibold transition-colors",
                    tab === t.id
                      ? "text-[var(--color-accent-strong)] dark:text-[var(--color-accent)] border-b-2 border-[var(--color-accent)]"
                      : "text-[var(--color-fg-muted)] hover:text-[var(--color-fg-base)]",
                  ].join(" ")}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="flex-1 overflow-y-auto p-5 sm:p-6">
              {tab === "scores" && (
                <ScoresTab
                  entries={sortedEntries}
                  editingId={editingId}
                  editDraft={editDraft}
                  showAddForm={showAddForm}
                  addDraft={addDraft}
                  onStartEdit={(entry) => {
                    setEditingId(entry.id);
                    setEditDraft({ ...entry });
                  }}
                  onCancelEdit={() => {
                    setEditingId(null);
                    setEditDraft(null);
                  }}
                  onSaveEdit={handleSaveEdit}
                  onChangeEditDraft={setEditDraft}
                  onDelete={handleDelete}
                  onShowAdd={() => setShowAddForm(true)}
                  onCancelAdd={() => {
                    setShowAddForm(false);
                    setAddDraft({
                      playerName: "",
                      moves: "",
                      discCount: "4",
                      pegCount: "3",
                    });
                  }}
                  onChangeAddDraft={setAddDraft}
                  onSubmitAdd={handleAdd}
                />
              )}

              {tab === "pin" && <PinTab />}

              {tab === "data" && (
                <DataTab
                  onClearAllScores={handleClearAllScores}
                  onResetAll={handleResetAll}
                />
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// ===== Sub-Components =====

function ScoresTab({
  entries,
  editingId,
  editDraft,
  showAddForm,
  addDraft,
  onStartEdit,
  onCancelEdit,
  onSaveEdit,
  onChangeEditDraft,
  onDelete,
  onShowAdd,
  onCancelAdd,
  onChangeAddDraft,
  onSubmitAdd,
}: {
  entries: HighscoreEntry[];
  editingId: string | null;
  editDraft: HighscoreEntry | null;
  showAddForm: boolean;
  addDraft: {
    playerName: string;
    moves: string;
    discCount: string;
    pegCount: string;
  };
  onStartEdit: (entry: HighscoreEntry) => void;
  onCancelEdit: () => void;
  onSaveEdit: () => void;
  onChangeEditDraft: (entry: HighscoreEntry) => void;
  onDelete: (entry: HighscoreEntry) => void;
  onShowAdd: () => void;
  onCancelAdd: () => void;
  onChangeAddDraft: (d: {
    playerName: string;
    moves: string;
    discCount: string;
    pegCount: string;
  }) => void;
  onSubmitAdd: (e?: React.FormEvent) => void;
}) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <p className="text-sm text-[var(--color-fg-muted)]">
          {entries.length === 0
            ? "Keine Highscores vorhanden."
            : `${entries.length} Eintrag${entries.length === 1 ? "" : "e"} insgesamt`}
        </p>
        {!showAddForm && (
          <button
            type="button"
            onClick={onShowAdd}
            className="px-3 py-1.5 rounded-xl text-sm font-semibold text-white
                       bg-gradient-to-r from-emerald-500 to-teal-500
                       hover:from-emerald-400 hover:to-teal-400
                       shadow-[var(--shadow-soft)]"
          >
            + Neuer Eintrag
          </button>
        )}
      </div>

      {showAddForm && (
        <form
          onSubmit={onSubmitAdd}
          className="rounded-2xl border border-emerald-500/40 bg-emerald-500/5
                     p-4 space-y-3"
        >
          <h4 className="font-semibold text-sm">Neuen Eintrag hinzufügen</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] uppercase tracking-wider text-[var(--color-fg-muted)] mb-1">
                Name
              </label>
              <input
                type="text"
                value={addDraft.playerName}
                onChange={(e) =>
                  onChangeAddDraft({ ...addDraft, playerName: e.target.value })
                }
                maxLength={24}
                className="w-full rounded-xl border border-[var(--color-border)]
                           bg-[var(--color-bg-base)] text-[var(--color-fg-base)]
                           px-3 py-1.5 text-sm
                           focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
                placeholder="Spielername"
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-wider text-[var(--color-fg-muted)] mb-1">
                Züge
              </label>
              <input
                type="number"
                min={1}
                value={addDraft.moves}
                onChange={(e) =>
                  onChangeAddDraft({ ...addDraft, moves: e.target.value })
                }
                required
                className="w-full rounded-xl border border-[var(--color-border)]
                           bg-[var(--color-bg-base)] text-[var(--color-fg-base)]
                           px-3 py-1.5 text-sm
                           focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-wider text-[var(--color-fg-muted)] mb-1">
                Scheiben
              </label>
              <input
                type="number"
                min={MIN_DISCS}
                max={MAX_DISCS}
                value={addDraft.discCount}
                onChange={(e) =>
                  onChangeAddDraft({ ...addDraft, discCount: e.target.value })
                }
                required
                className="w-full rounded-xl border border-[var(--color-border)]
                           bg-[var(--color-bg-base)] text-[var(--color-fg-base)]
                           px-3 py-1.5 text-sm
                           focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-wider text-[var(--color-fg-muted)] mb-1">
                Stapel
              </label>
              <input
                type="number"
                min={MIN_PEGS}
                max={MAX_PEGS}
                value={addDraft.pegCount}
                onChange={(e) =>
                  onChangeAddDraft({ ...addDraft, pegCount: e.target.value })
                }
                required
                className="w-full rounded-xl border border-[var(--color-border)]
                           bg-[var(--color-bg-base)] text-[var(--color-fg-base)]
                           px-3 py-1.5 text-sm
                           focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
              />
            </div>
          </div>
          <div className="flex gap-2 justify-end">
            <button
              type="button"
              onClick={onCancelAdd}
              className="px-3 py-1.5 rounded-xl text-sm
                         bg-[var(--color-bg-base)] border border-[var(--color-border)]
                         hover:bg-[var(--color-bg-muted)]"
            >
              Abbrechen
            </button>
            <button
              type="submit"
              className="px-3 py-1.5 rounded-xl text-sm font-semibold text-white
                         bg-gradient-to-r from-emerald-500 to-teal-500
                         hover:from-emerald-400 hover:to-teal-400"
            >
              Hinzufügen
            </button>
          </div>
        </form>
      )}

      {entries.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[var(--color-border)] p-8 text-center text-sm text-[var(--color-fg-muted)]">
          Noch keine Einträge.
        </div>
      ) : (
        <ul className="space-y-2">
          {entries.map((entry) => {
            if (editingId === entry.id && editDraft) {
              return (
                <li
                  key={entry.id}
                  className="rounded-2xl border border-[var(--color-accent)]/40
                             bg-[var(--color-accent)]/5 p-3 space-y-2"
                >
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    <input
                      type="text"
                      value={editDraft.playerName}
                      onChange={(e) =>
                        onChangeEditDraft({
                          ...editDraft,
                          playerName: e.target.value,
                        })
                      }
                      maxLength={24}
                      className="rounded-lg border border-[var(--color-border)]
                                 bg-[var(--color-bg-base)] text-[var(--color-fg-base)]
                                 px-2 py-1 text-sm"
                      placeholder="Name"
                    />
                    <input
                      type="number"
                      min={1}
                      value={editDraft.moves}
                      onChange={(e) =>
                        onChangeEditDraft({
                          ...editDraft,
                          moves: Number(e.target.value),
                        })
                      }
                      className="rounded-lg border border-[var(--color-border)]
                                 bg-[var(--color-bg-base)] text-[var(--color-fg-base)]
                                 px-2 py-1 text-sm"
                    />
                    <input
                      type="number"
                      min={MIN_DISCS}
                      max={MAX_DISCS}
                      value={editDraft.discCount}
                      onChange={(e) =>
                        onChangeEditDraft({
                          ...editDraft,
                          discCount: Number(e.target.value),
                        })
                      }
                      className="rounded-lg border border-[var(--color-border)]
                                 bg-[var(--color-bg-base)] text-[var(--color-fg-base)]
                                 px-2 py-1 text-sm"
                    />
                    <input
                      type="number"
                      min={MIN_PEGS}
                      max={MAX_PEGS}
                      value={editDraft.pegCount}
                      onChange={(e) =>
                        onChangeEditDraft({
                          ...editDraft,
                          pegCount: Number(e.target.value),
                        })
                      }
                      className="rounded-lg border border-[var(--color-border)]
                                 bg-[var(--color-bg-base)] text-[var(--color-fg-base)]
                                 px-2 py-1 text-sm"
                    />
                  </div>
                  <div className="flex gap-2 justify-end">
                    <button
                      type="button"
                      onClick={onCancelEdit}
                      className="px-3 py-1 rounded-lg text-xs
                                 bg-[var(--color-bg-base)] border border-[var(--color-border)]
                                 hover:bg-[var(--color-bg-muted)]"
                    >
                      Abbrechen
                    </button>
                    <button
                      type="button"
                      onClick={onSaveEdit}
                      className="px-3 py-1 rounded-lg text-xs font-semibold text-white
                                 bg-gradient-to-r from-indigo-500 to-fuchsia-500
                                 hover:from-indigo-400 hover:to-fuchsia-400"
                    >
                      Speichern
                    </button>
                  </div>
                </li>
              );
            }
            return (
              <li
                key={entry.id}
                className="flex items-center gap-3 rounded-2xl px-3 py-2
                           bg-[var(--color-bg-base)] border border-[var(--color-border)]"
              >
                <div className="min-w-0 flex-1">
                  <div className="font-semibold truncate">
                    {entry.playerName}
                  </div>
                  <div className="text-[11px] text-[var(--color-fg-muted)]">
                    {entry.discCount} Scheiben · {entry.pegCount} Stapel
                    {" · "}
                    {new Date(entry.date).toLocaleDateString("de-DE")}
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold tabular-nums">{entry.moves}</div>
                  <div className="text-[10px] uppercase tracking-wider text-[var(--color-fg-muted)]">
                    Züge
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <button
                    type="button"
                    onClick={() => onStartEdit(entry)}
                    aria-label="Bearbeiten"
                    className="h-7 w-7 rounded-lg text-xs
                               bg-[var(--color-bg-muted)] border border-[var(--color-border)]
                               hover:bg-[var(--color-bg-elevated)]"
                  >
                    ✎
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(entry)}
                    aria-label="Löschen"
                    className="h-7 w-7 rounded-lg text-xs
                               bg-[var(--color-bg-muted)] border border-[var(--color-border)]
                               hover:bg-rose-500/20 hover:border-rose-500/40
                               text-[var(--color-danger)]"
                  >
                    ×
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function PinTab() {
  const [currentPin, setCurrentPin] = useState<string>("");
  const [newPin, setNewPin] = useState("");
  const [confirmPin, setConfirmPin] = useState("");
  const [reveal, setReveal] = useState(false);
  const [message, setMessage] = useState<{
    type: "ok" | "err";
    text: string;
  } | null>(null);

  useEffect(() => {
    setCurrentPin(loadAdminPin());
  }, []);

  const handleSave = (e?: React.FormEvent) => {
    e?.preventDefault();
    setMessage(null);
    if (!/^\d{4,12}$/.test(newPin)) {
      setMessage({
        type: "err",
        text: "PIN muss 4–12 Ziffern haben.",
      });
      return;
    }
    if (newPin !== confirmPin) {
      setMessage({ type: "err", text: "PINs stimmen nicht überein." });
      return;
    }
    if (newPin === currentPin) {
      setMessage({ type: "err", text: "Neuer PIN ist identisch mit dem alten." });
      return;
    }
    saveAdminPin(newPin);
    setCurrentPin(newPin);
    setNewPin("");
    setConfirmPin("");
    setMessage({ type: "ok", text: "PIN erfolgreich geändert." });
  };

  const handleReset = () => {
    if (
      !window.confirm(
        "PIN auf den Standardwert (1234) zurücksetzen?",
      )
    )
      return;
    resetAdminPin();
    setCurrentPin(DEFAULT_ADMIN_PIN);
    setMessage({ type: "ok", text: "PIN auf Standard zurückgesetzt." });
  };

  return (
    <div className="space-y-4 max-w-md mx-auto">
      <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-base)] p-4">
        <h4 className="font-semibold mb-1">Aktueller PIN</h4>
        <div className="flex items-center gap-2">
          <code className="flex-1 px-3 py-2 rounded-xl bg-[var(--color-bg-muted)] border border-[var(--color-border)] text-center font-mono tracking-widest">
            {reveal ? currentPin : "•".repeat(currentPin.length)}
          </code>
          <button
            type="button"
            onClick={() => setReveal((r) => !r)}
            className="h-10 w-10 rounded-xl border border-[var(--color-border)]
                       bg-[var(--color-bg-muted)] hover:bg-[var(--color-bg-elevated)]"
            aria-label={reveal ? "Verbergen" : "Anzeigen"}
          >
            {reveal ? "🙈" : "👁"}
          </button>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-3">
        <h4 className="font-semibold">Neuen PIN setzen</h4>
        <div>
          <label className="block text-[10px] uppercase tracking-wider text-[var(--color-fg-muted)] mb-1">
            Neuer PIN (4–12 Ziffern)
          </label>
          <input
            type="password"
            inputMode="numeric"
            value={newPin}
            onChange={(e) =>
              setNewPin(e.target.value.replace(/\D/g, "").slice(0, 12))
            }
            className="w-full rounded-xl border border-[var(--color-border)]
                       bg-[var(--color-bg-base)] text-[var(--color-fg-base)]
                       px-3 py-2
                       focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
          />
        </div>
        <div>
          <label className="block text-[10px] uppercase tracking-wider text-[var(--color-fg-muted)] mb-1">
            PIN bestätigen
          </label>
          <input
            type="password"
            inputMode="numeric"
            value={confirmPin}
            onChange={(e) =>
              setConfirmPin(e.target.value.replace(/\D/g, "").slice(0, 12))
            }
            className="w-full rounded-xl border border-[var(--color-border)]
                       bg-[var(--color-bg-base)] text-[var(--color-fg-base)]
                       px-3 py-2
                       focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
          />
        </div>
        {message && (
          <p
            className={[
              "text-sm",
              message.type === "ok"
                ? "text-emerald-600 dark:text-emerald-400"
                : "text-[var(--color-danger)]",
            ].join(" ")}
          >
            {message.text}
          </p>
        )}
        <div className="flex gap-2">
          <button
            type="submit"
            disabled={!newPin || !confirmPin}
            className="flex-1 px-4 py-2.5 rounded-2xl font-semibold text-white
                       bg-gradient-to-r from-indigo-500 to-fuchsia-500
                       hover:from-indigo-400 hover:to-fuchsia-400
                       disabled:opacity-50 disabled:cursor-not-allowed
                       focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
          >
            PIN ändern
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="px-4 py-2.5 rounded-2xl
                       bg-[var(--color-bg-base)] border border-[var(--color-border)]
                       hover:bg-[var(--color-bg-muted)]
                       text-sm"
          >
            Auf Standard
          </button>
        </div>
      </form>
    </div>
  );
}

function DataTab({
  onClearAllScores,
  onResetAll,
}: {
  onClearAllScores: () => void;
  onResetAll: () => void;
}) {
  return (
    <div className="space-y-4 max-w-md mx-auto">
      <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-base)] p-4 space-y-3">
        <div>
          <h4 className="font-semibold">Highscores löschen</h4>
          <p className="text-sm text-[var(--color-fg-muted)] mt-1">
            Entfernt alle Highscore-Einträge über alle Scheiben-/Stapel-
            Kombinationen. Andere Daten bleiben erhalten.
          </p>
        </div>
        <button
          type="button"
          onClick={onClearAllScores}
          className="w-full px-4 py-2.5 rounded-2xl font-semibold
                     bg-amber-500/15 text-amber-700 dark:text-amber-300
                     border border-amber-500/30
                     hover:bg-amber-500/25"
        >
          Alle Highscores löschen
        </button>
      </div>

      <div className="rounded-2xl border border-rose-500/40 bg-rose-500/5 p-4 space-y-3">
        <div>
          <h4 className="font-semibold text-rose-700 dark:text-rose-300">
            Alle App-Daten zurücksetzen
          </h4>
          <p className="text-sm text-[var(--color-fg-muted)] mt-1">
            Entfernt alles aus dem lokalen Speicher: Highscores, Theme, Name,
            Konfiguration und Admin-PIN. Die App wird anschließend neu geladen.
          </p>
        </div>
        <button
          type="button"
          onClick={onResetAll}
          className="w-full px-4 py-2.5 rounded-2xl font-semibold text-white
                     bg-gradient-to-r from-rose-500 to-red-600
                     hover:from-rose-400 hover:to-red-500"
        >
          Alles zurücksetzen
        </button>
      </div>
    </div>
  );
}
