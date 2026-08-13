import { NAV, SITE } from "../content";
import Logo from "./Logo";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line bg-ink-950">
      <div className="mx-auto w-full max-w-shell px-5 py-14 sm:px-8 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <a href="#home" className="inline-flex" aria-label="Isma — SEO strategist, back to home">
              <Logo />
            </a>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-mist">
              {SITE.roleLine}
            </p>
          </div>

          <nav aria-label="Footer">
            <h3 className="text-[11px] font-bold uppercase tracking-wide2 text-mist-dim">Navigate</h3>
            <ul className="mt-4 space-y-2.5">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="group relative text-sm text-mist transition-colors duration-300 hover:text-white"
                  >
                    {item.label}
                    <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-accent transition-all duration-300 group-hover:w-full" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-wide2 text-mist-dim">Connect</h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href={SITE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-sm text-mist transition-colors duration-300 hover:text-white"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8h4V23h-4V8zm7.5 0h3.8v2.05h.05c.53-1 1.83-2.05 3.76-2.05 4.02 0 4.76 2.65 4.76 6.1V23h-4v-7.8c0-1.86-.03-4.25-2.59-4.25-2.59 0-2.99 2.02-2.99 4.1V23H8V8z" />
                  </svg>
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="group inline-flex items-center gap-2 text-sm text-mist transition-colors duration-300 hover:text-white"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="14" rx="2.5" />
                    <path d="m4 7 8 6 8-6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {SITE.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-mist-dim">
            © {year} {SITE.name}. All rights reserved.
          </p>
          <p className="text-xs text-mist-dim">SEO Strategy • Technical SEO • Content • Growth</p>
        </div>
      </div>
    </footer>
  );
}