import { cn } from "../lib/cn";
import { useTheme } from "../hooks/useTheme";

export default function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggle } = useTheme();
  const next = theme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      onClick={toggle}
      className={cn(
        "inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-ink-800/60 text-mist transition-all duration-300 hover:border-accent/50 hover:text-accent hover:-translate-y-0.5",
        className
      )}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
    >
      <svg
        key={theme}
        className="h-[18px] w-[18px] animate-fade-in"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {theme === "dark" ? (
          <>
            <circle cx="12" cy="12" r="4.25" />
            <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5 5l1.6 1.6M17.4 17.4 19 19M19 5l-1.6 1.6M6.6 17.4 5 19" />
          </>
        ) : (
          <path d="M20 12.4A7.5 7.5 0 1 1 11.6 4a6 6 0 0 0 8.4 8.4Z" />
        )}
      </svg>
    </button>
  );
}