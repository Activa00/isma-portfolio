import { useEffect, useState } from "react";
import { NAV } from "../content";
import { cn } from "../lib/cn";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "border-b border-line bg-ink-950/85 backdrop-blur-md" : "border-b border-transparent"
      )}
    >
      <div className="mx-auto flex h-[72px] w-full max-w-shell items-center justify-between px-5 sm:px-8 lg:px-10">
        <a
          href="#home"
          onClick={close}
          className="group flex items-center transition-opacity hover:opacity-90"
          aria-label="Isma — SEO strategist, back to home"
        >
          <Logo />
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative text-sm font-medium text-mist transition-colors duration-300 hover:text-white"
            >
              {item.label}
              <span
                className="absolute -bottom-1 left-0 h-px w-0 bg-accent transition-all duration-300 group-hover:w-full"
                aria-hidden="true"
              />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <ThemeToggle />
          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-onaccent transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent-soft hover:shadow-glow sm:inline-flex"
          >
            Let's Work Together
            <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/12 bg-ink-800/60 text-white transition-colors hover:border-white/30 lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            <span className="relative block h-3.5 w-5" aria-hidden="true">
              <span
                className={cn(
                  "absolute left-0 top-0 h-[2px] w-full rounded bg-current transition-all duration-300",
                  open && "top-1.5 rotate-45"
                )}
              />
              <span
                className={cn(
                  "absolute left-0 top-1.5 h-[2px] w-full rounded bg-current transition-all duration-300",
                  open && "opacity-0"
                )}
              />
              <span
                className={cn(
                  "absolute left-0 top-3 h-[2px] w-full rounded bg-current transition-all duration-300",
                  open && "top-1.5 -rotate-45"
                )}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile full-screen nav */}
      <div
        id="mobile-nav"
        className={cn(
          "fixed inset-0 top-0 z-40 flex flex-col bg-ink-950 transition-all duration-300 lg:hidden",
          open ? "visible opacity-100" : "invisible opacity-0"
        )}
        aria-hidden={!open}
      >
        <div className="flex flex-1 flex-col justify-between px-6 pb-8 pt-28">
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {NAV.map((item, i) => (
              <a
                key={item.href}
                href={item.href}
                onClick={close}
                className={cn(
                  "flex items-baseline gap-4 border-b border-line py-5 transition-all duration-300 hover:pl-2",
                  open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
                )}
                style={{ transitionDelay: open ? `${120 + i * 40}ms` : "0ms" }}
              >
                <span className="text-xs font-bold text-accent">0{i + 1}</span>
                <span className="text-3xl font-extrabold tracking-tight text-white">{item.label}</span>
              </a>
            ))}
          </nav>

          <div className="space-y-3">
            <a
              href="#contact"
              onClick={close}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-4 text-[15px] font-semibold text-onaccent transition-colors hover:bg-accent-soft"
            >
              Start a Project
            </a>
            <a
              href="#case-studies"
              onClick={close}
              className="flex w-full items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-4 text-[15px] font-semibold text-white transition-colors hover:border-white/30"
            >
              View Case Studies
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}