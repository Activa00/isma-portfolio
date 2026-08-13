import { cn } from "../lib/cn";

interface PlaceholderProps {
  label?: string;
  hint?: string;
  className?: string;
  aspect?: "video" | "portrait" | "square" | "banner";
  interactive?: boolean;
}

const ASPECTS = {
  video: "aspect-video",
  portrait: "aspect-[4/5]",
  square: "aspect-square",
  banner: "aspect-[16/10]",
};

export default function Placeholder({
  label = "[ADD IMAGE]",
  hint = "Replace with a project screenshot or visual from the portfolio PDF.",
  className,
  aspect = "video",
  interactive = true,
}: PlaceholderProps) {
  return (
    <div
      className={cn(
        "group relative w-full overflow-hidden rounded-card border border-dashed border-white/15 bg-ink-800/40 transition-all duration-500",
        interactive &&
          "hover:border-accent/60 hover:bg-ink-750 hover:shadow-glow hover:-translate-y-1 cursor-pointer",
        ASPECTS[aspect],
        className
      )}
      role="img"
      aria-label={`Placeholder: ${label}`}
      title={interactive ? "Click to add your screenshot here" : label}
      tabIndex={interactive ? 0 : undefined}
    >
      <div
        className="absolute inset-0 grid-backdrop opacity-40 transition-opacity duration-500 group-hover:opacity-70"
        aria-hidden="true"
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
        <span
          className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-ink-900/80 text-mist transition-all duration-500 group-hover:border-accent/50 group-hover:text-accent group-hover:scale-110"
          aria-hidden="true"
        >
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="3" y="5" width="18" height="14" rx="2.5" />
            <circle cx="9" cy="10" r="1.5" />
            <path d="m6 17 4-4 3 3 2-2 3 3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <span className="text-xs font-bold uppercase tracking-wide2 text-mist transition-colors duration-500 group-hover:text-accent">
          {label}
        </span>
        <span className="max-w-[26ch] text-[13px] leading-relaxed text-mist-dim opacity-0 transition-all duration-500 group-hover:opacity-100">
          {hint}
        </span>
      </div>
    </div>
  );
}