import planZLogo from "../assets/images/plan-z-logo.jpg";

function Frame({ url, children }: { url: string; children: React.ReactNode }) {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-card border border-line bg-ink-850 shadow-card transition-all duration-500 group-hover:shadow-lift">
      <div className="flex items-center gap-2.5 border-b border-line px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-accent/70" />
        </span>
        <span className="flex min-w-0 flex-1 items-center gap-1.5 rounded-md border border-line bg-ink-900/70 px-2.5 py-1 text-[10px] text-mist-dim">
          <svg className="h-3 w-3 shrink-0" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <rect x="5.5" y="2.5" width="8" height="11" rx="1.5" />
            <path d="M2 4h3.5M2 8h3.5M2 12h3.5" strokeLinecap="round" />
          </svg>
          <span className="truncate">{url}</span>
        </span>
      </div>
      <div className="flex-1 p-4 sm:p-5">{children}</div>
    </div>
  );
}

function TextLine({ w, tall }: { w: string; tall?: boolean }) {
  return <div className={`rounded-full bg-mist-dim/20 ${tall ? "h-3" : "h-2.5"}`} style={{ width: w }} />;
}

export function SerpMock() {
  return (
    <Frame url="google.com/search">
      <div className="flex items-center gap-2 rounded-full border border-line bg-ink-900/70 px-3 py-2">
        <svg className="h-3.5 w-3.5 shrink-0 text-mist-dim" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <circle cx="7" cy="7" r="4.5" />
          <path d="m10.5 10.5 3 3" strokeLinecap="round" />
        </svg>
        <span className="truncate text-[11px] text-mist">seo strategist for b2b growth</span>
      </div>

      <div className="mt-4 flex items-center gap-2">
        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-accent" aria-hidden="true">
          <svg viewBox="0 0 40 40" className="h-3 w-3" fill="none">
            <path d="M10.5 27.5l6.5-8.5 4.5 3.5 7.5-10.5" stroke="#0a0d12" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <div className="text-[10px] leading-tight">
          <p className="font-semibold text-white">Isma — SEO Strategist</p>
          <p className="text-[#4d7cfe]">isma-seo.com</p>
        </div>
        <span className="ml-auto rounded-full bg-accent-faint px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide2 text-accent">
          Top result
        </span>
      </div>
      <p className="mt-2 text-[13px] font-semibold leading-snug text-white">
        SEO Strategy &amp; Technical SEO — Turning Search Traffic into Customers
      </p>
      <p className="mt-1.5 line-clamp-3 text-[11px] leading-relaxed text-mist">
        Data-led SEO strategies that increase qualified organic traffic, search visibility, and conversions.
        Technical audits, content built on search intent, and reporting tied to real business outcomes.
      </p>

      <div className="mt-4 space-y-1.5 border-t border-line pt-4 opacity-70">
        <TextLine w="55%" />
        <TextLine w="80%" />
        <TextLine w="42%" />
      </div>
    </Frame>
  );
}

export function AiMock() {
  return (
    <Frame url="search.ask / ai overview">
      <div className="flex items-center gap-2">
        <svg className="h-4 w-4 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <path d="M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3zM19 14l.8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8L19 14z" strokeLinejoin="round" />
        </svg>
        <span className="text-[11px] font-bold text-white">AI overview</span>
      </div>
      <div className="mt-3 space-y-1.5">
        <TextLine w="92%" />
        <TextLine w="88%" />
        <TextLine w="96%" />
        <TextLine w="70%" />
        <TextLine w="90%" />
        <TextLine w="55%" />
      </div>
      <div className="mt-4 flex items-center gap-2.5 rounded-lg border border-line bg-ink-900/60 p-2.5">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-accent" aria-hidden="true">
          <svg viewBox="0 0 40 40" className="h-4 w-4" fill="none">
            <path d="M10.5 27.5l6.5-8.5 4.5 3.5 7.5-10.5" stroke="#0a0d12" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[11px] font-semibold text-white">Source: isma-seo.com</p>
          <p className="truncate text-[10px] text-mist-dim">Cited as a trusted result for this query</p>
        </div>
      </div>
    </Frame>
  );
}

export function LocalMock() {
  return (
    <Frame url="maps.google.com">
      <div className="relative h-24 overflow-hidden rounded-lg border border-line bg-ink-900">
        <div className="absolute inset-0 opacity-60" aria-hidden="true" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)", backgroundSize: "16px 16px" }} />
        <svg className="absolute right-6 top-4 h-6 w-6 text-line" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
          <path d="M2 12h6l3-7 4 14 3-7h4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <span className="relative flex h-7 w-7 items-center justify-center">
            <span className="absolute inset-0 animate-ping rounded-full bg-accent/30" aria-hidden="true" />
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent shadow-glow" aria-hidden="true">
              <svg className="h-2.5 w-2.5 text-onaccent" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="8" cy="8" r="3" fill="currentColor" stroke="none" />
              </svg>
            </span>
          </span>
        </span>
      </div>

      <div className="mt-3 flex items-start gap-2.5">
        <img src={planZLogo} alt="" className="h-9 w-9 shrink-0 rounded-lg border border-line object-contain p-1" />
        <div className="min-w-0">
          <p className="text-[12px] font-bold text-white">Plan Z Events</p>
          <p className="mt-0.5 flex items-center gap-1 text-[10px] text-mist">
            <span className="text-amber-400" aria-hidden="true">★★★★★</span> 5.0
          </p>
          <p className="truncate text-[10px] text-mist-dim">Event planning · Downtown area</p>
        </div>
      </div>

      <div className="mt-3 flex gap-1.5">
        <span className="rounded-full bg-accent-faint px-2.5 py-1 text-[9px] font-bold uppercase tracking-wide2 text-accent">
          Open now
        </span>
        <span className="rounded-full border border-line px-2.5 py-1 text-[9px] font-semibold text-mist">Directions</span>
        <span className="rounded-full border border-line px-2.5 py-1 text-[9px] font-semibold text-mist">Website</span>
      </div>
    </Frame>
  );
}