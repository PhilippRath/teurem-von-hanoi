import { useTheme } from "../hooks/useTheme";

export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Light Mode aktivieren" : "Dark Mode aktivieren"}
      title={isDark ? "Light Mode" : "Dark Mode"}
      className="relative inline-flex h-10 w-10 items-center justify-center
                 rounded-2xl border border-[var(--color-border)]
                 bg-gradient-to-br from-[var(--color-bg-elevated)] to-[var(--color-bg-muted)]
                 hover:brightness-110
                 shadow-[var(--shadow-soft)]
                 focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
    >
      <span className="text-lg" aria-hidden>
        {isDark ? "☀️" : "🌙"}
      </span>
    </button>
  );
}
