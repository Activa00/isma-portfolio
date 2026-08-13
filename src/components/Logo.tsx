import { cn } from "../lib/cn";

interface LogoProps {
  className?: string;
  badgeSize?: "md" | "sm";
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "flex items-center justify-center rounded-lg bg-accent shadow-[0_6px_20px_-6px_rgba(249,115,22,0.5)]",
        className
      )}
      aria-hidden="true"
    >
      <svg viewBox="0 0 40 40" className="h-[62%] w-[62%]" fill="none">
        <path
          d="M10.5 27.5l6.5-8.5 4.5 3.5 7.5-10.5"
          stroke="#0a0d12"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="29" cy="12" r="2.6" fill="#0a0d12" />
      </svg>
    </span>
  );
}

export default function Logo({ className, badgeSize = "md" }: LogoProps) {
  return (
    <span className={cn("flex items-center gap-3", className)}>
      <LogoMark className={badgeSize === "md" ? "h-9 w-9" : "h-8 w-8"} />
      <span className="text-[17px] font-extrabold tracking-tight text-white">Isma</span>
    </span>
  );
}