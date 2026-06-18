/**
 * FocusToggle – Button zum Umschalten zwischen Normalansicht und Fokus-Modus.
 * Im Fokus-Modus werden Einstellungen, Highscore und Footer ausgeblendet,
 * damit das Spielfeld die volle verfügbare Seite einnimmt.
 */

type FocusToggleProps = {
  focused: boolean;
  onToggle: () => void;
};

export function FocusToggle({ focused, onToggle }: FocusToggleProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={focused ? "Fokus-Modus verlassen" : "Fokus-Modus aktivieren"}
      aria-pressed={focused}
      title={focused ? "Fokus-Modus verlassen" : "Fokus-Modus"}
      className={[
        "relative inline-flex h-10 w-10 items-center justify-center",
        "rounded-2xl border border-[var(--color-border)]",
        "bg-gradient-to-br from-[var(--color-bg-elevated)] to-[var(--color-bg-muted)]",
        "hover:brightness-110",
        "shadow-[var(--shadow-soft)]",
        "focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]",
        focused ? "ring-2 ring-[var(--color-accent)]" : "",
      ].join(" ")}
    >
      {focused ? (
        // Verkleinern-Symbol: zwei nach innen zeigende Pfeile
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-5 w-5"
          aria-hidden
        >
          <path d="M9 3v6H3" />
          <path d="M15 3v6h6" />
          <path d="M9 21v-6H3" />
          <path d="M15 21v-6h6" />
        </svg>
      ) : (
        // Vergrößern-Symbol: zwei nach außen zeigende Pfeile
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-5 w-5"
          aria-hidden
        >
          <path d="M3 9V3h6" />
          <path d="M21 9V3h-6" />
          <path d="M3 15v6h6" />
          <path d="M21 15v6h-6" />
        </svg>
      )}
    </button>
  );
}
