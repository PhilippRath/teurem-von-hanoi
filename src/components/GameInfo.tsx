/**
 * GameInfo – Modal mit Erklärungen zum Spiel.
 *
 * Inhalt:
 *  - Spielregeln
 *  - Geschichte
 *  - Optimale Lösung / Mathematik
 *  - Tipps
 *  - Über die App
 */

import { useEffect } from "react";
import { optimalMoveCount } from "../types";

type GameInfoProps = {
  open: boolean;
  onClose: () => void;
};

export function GameInfo({ open, onClose }: GameInfoProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  // Beispiele für die Mathematik-Tabelle
  const examples: { n: number; moves: number }[] = [];
  for (const n of [1, 2, 3, 4, 5, 8, 10, 16, 20, 64]) {
    examples.push({ n, moves: optimalMoveCount(n) });
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4
                 bg-slate-900/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] flex flex-col rounded-3xl
                   bg-gradient-to-br from-[var(--color-bg-elevated)] to-[var(--color-bg-muted)]
                   border border-[var(--color-border)]
                   shadow-[var(--shadow-pop)]
                   animate-pop"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-5 border-b border-[var(--color-border)]">
          <div>
            <h3
              id="info-title"
              className="text-xl sm:text-2xl font-bold tracking-tight"
            >
              Über das Spiel
            </h3>
            <p className="text-xs text-[var(--color-fg-muted)] mt-0.5">
              Regeln, Geschichte und Mathematik hinter Türmen von Hanoi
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

        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6 text-sm leading-relaxed">
          <Section
            icon="📜"
            title="Spielregeln"
          >
            <p>
              Ziel des Spiels ist es, den kompletten Turm vom linken (Stapel A)
              auf den rechten Stapel (Ziel) zu bewegen.
            </p>
            <ul className="list-disc list-inside space-y-1 mt-2 marker:text-[var(--color-fg-muted)]">
              <li>Es darf immer nur <strong>eine Scheibe</strong> gleichzeitig bewegt werden.</li>
              <li>Es darf immer nur die <strong>oberste Scheibe</strong> eines Stapels bewegt werden.</li>
              <li>Eine <strong>größere Scheibe</strong> darf nie auf einer kleineren abgelegt werden.</li>
            </ul>
          </Section>

          <Section icon="📚" title="Geschichte">
            <p>
              Das Spiel wurde <strong>1883</strong> vom französischen
              Mathematiker <em>Édouard Lucas</em> unter dem Pseudonym{" "}
              <em>N. Claus de Siam</em> (Anagramm von{" "}
              <em>Lucas d'Amiens</em>) veröffentlicht.
            </p>
            <p className="mt-2">
              Es ist auch unter den Namen <strong>Turm von Brahma</strong>,{" "}
              <strong>Turm der Affen</strong> oder{" "}
              <strong>Endspiel der Mönche</strong> bekannt. Der Legende nach
              werden 64 goldene Scheiben in einem Tempel in Benares (heute
              Varanasi, Indien) von Mönchen umgeschichtet – wenn sie fertig
              sind, geht die Welt unter.
            </p>
          </Section>

          <Section icon="🧮" title="Mathematik">
            <p>
              Die <strong>minimale Zuganzahl</strong> für{" "}
              <em>n</em> Scheiben mit 3 Stapeln beträgt:
            </p>
            <p className="my-3 px-4 py-3 rounded-2xl bg-[var(--color-bg-muted)] border border-[var(--color-border)] text-center font-mono text-base">
              <strong>2ⁿ − 1</strong>
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="text-left text-[var(--color-fg-muted)]">
                    <th className="py-1 pr-4">Scheiben</th>
                    <th className="py-1 pr-4">Züge</th>
                    <th className="py-1">Bedeutung</th>
                  </tr>
                </thead>
                <tbody>
                  {examples.map(({ n, moves }) => (
                    <tr
                      key={n}
                      className="border-t border-[var(--color-border)]/60"
                    >
                      <td className="py-1 pr-4 font-mono">{n}</td>
                      <td className="py-1 pr-4 font-mono tabular-nums">
                        {moves.toLocaleString("de-DE")}
                      </td>
                      <td className="py-1 text-[var(--color-fg-muted)]">
                        {n === 64
                          ? "≈ 585 Mrd. Jahre bei 1 Zug/Sek."
                          : n >= 10
                            ? "schon anspruchsvoll"
                            : "schnell lösbar"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-[var(--color-fg-muted)]">
              Bei mehr als 3 Stapeln wird das Problem deutlich komplexer – es
              gilt die <em>Frame-Stewart-Vermutung</em>, für die keine
              geschlossene Formel existiert.
            </p>
          </Section>

          <Section icon="💡" title="Tipps & Strategie">
            <ul className="list-disc list-inside space-y-2 marker:text-[var(--color-fg-muted)]">
              <li>
                Die <strong>kleinste Scheibe</strong> bewegt sich am häufigsten
                – bei 3 Scheiben 4-mal, bei 4 Scheiben schon 8-mal, bei{" "}
                <em>n</em> Scheiben genau <em>2^(n-1)</em>-mal.
              </li>
              <li>
                Bei <strong>gerader Scheibenanzahl</strong> ist der erste Zug
                von A nach B (Zwischenstapel), bei{" "}
                <strong>ungerader</strong> von A nach C (Ziel).
              </li>
              <li>
                Versuche, die <strong>größte Scheibe</strong> möglichst selten
                zu bewegen – sie braucht am längsten, bis sie an ihrem
                endgültigen Platz liegt.
              </li>
              <li>
                Eine <strong>optimale Lösung</strong> zu erreichen ist
                überraschend schwer. Versuche, die angezeigte Optimal-Zuganzahl
                zu unterbieten!
              </li>
            </ul>
          </Section>

          <Section icon="ℹ️" title="Über diese App">
            <ul className="list-disc list-inside space-y-1 marker:text-[var(--color-fg-muted)]">
              <li>React 19, TypeScript 5.9, Tailwind CSS v4, Vite 7</li>
              <li>
                Highscores werden ausschließlich <strong>lokal</strong> in
                deinem Browser gespeichert – keine Server, keine Cloud.
              </li>
              <li>
                Mit dem <strong>Admin-Bereich</strong> (PIN: 1234) kannst du
                Einträge bearbeiten, hinzufügen oder löschen.
              </li>
              <li>
                Schalte zwischen <strong>flachen</strong> und{" "}
                <strong>echten 3D-Scheiben</strong> in den Einstellungen um.
              </li>
            </ul>
          </Section>
        </div>
      </div>
    </div>
  );
}

function Section({
  icon,
  title,
  children,
}: {
  icon: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h4 className="flex items-center gap-2 text-base font-bold mb-2">
        <span
          className="h-8 w-8 rounded-xl bg-gradient-to-br from-[var(--color-accent)]/30
                     to-[var(--color-accent-strong)]/30
                     flex items-center justify-center text-base"
          aria-hidden
        >
          {icon}
        </span>
        {title}
      </h4>
      <div className="pl-10 text-[var(--color-fg-base)]/90 dark:text-[var(--color-fg-base)]/85">
        {children}
      </div>
    </section>
  );
}
