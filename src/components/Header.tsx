import { useTheme } from "@/hooks/useTheme";
import { Button } from "@/ui/Button";

export function Header() {
  const { isDark, toggleTheme } = useTheme();
  return (
    <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <h1 className="flex items-center gap-3 text-2xl font-extrabold tracking-tight">
        <span
          aria-hidden="true"
          className="grid size-10 place-items-center rounded-xl bg-emerald-700 font-mono text-lg text-white"
        >
          {"{ }"}
        </span>
        GREEN-API
      </h1>
      <div className="flex items-center gap-3">
        <span className="rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-sm font-medium text-sky-800 dark:border-sky-800 dark:bg-sky-950 dark:text-sky-200">
          Telegram API
        </span>
        <Button
          variant="secondary"
          aria-label="Тёмная тема"
          aria-pressed={isDark}
          onClick={toggleTheme}
        >
          {isDark ? "Светлая тема" : "Тёмная тема"}
        </Button>
      </div>
    </header>
  );
}
