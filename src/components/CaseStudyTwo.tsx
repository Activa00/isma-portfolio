import Container from "./Container";
import SectionLabel from "./SectionLabel";
import { useCountUp } from "../hooks/useCountUp";
import planZLogo from "../assets/images/plan-z-logo.jpg";
import planZScreenshot from "../assets/images/plan-z-screenshot.svg";

const BLOCKS = [
  {
    title: "Challenge",
    body: "A growing events brand invisible in local search — no local pack presence, limited keyword coverage, and a website that wasn't built to capture demand within the areas it served.",
  },
  {
    title: "SEO Strategy",
    body: "A local-first SEO roadmap: keyword research around event & venue demand, page structure rebuilt around service areas, and technical fixes to make every page crawlable and indexable.",
  },
  {
    title: "Local SEO",
    body: "Google Business Profile optimized end-to-end — categories, services, photos, Q&A — plus consistent citations and location landing pages built for the areas the brand serves.",
  },
  {
    title: "Content",
    body: "Service pages, guides, and venue/event content mapped to real search intent — copy written to convert searchers into enquiries, not just to rank.",
  },
];

/*
 * Verified analytics (Google Analytics + Search Console, Jan 1 – Apr 30, 2026):
 *   Active users 1K · New users 1K · Total clicks 1K · Impressions 38.3K
 */
const RESULTS = [
  { label: "Active Users", value: 1, suffix: "K", decimals: 0, note: "Google Analytics · Jan 1 – Apr 30, 2026" },
  { label: "New Users", value: 1, suffix: "K", decimals: 0, note: "Google Analytics · Jan 1 – Apr 30, 2026" },
  { label: "Total Clicks", value: 1, suffix: "K", decimals: 0, note: "Google Search Console · Jan 1 – Apr 30, 2026" },
  { label: "Impressions", value: 38.3, suffix: "K", decimals: 1, note: "Google Search Console · Jan 1 – Apr 30, 2026" },
];

const TAGS = ["Event Planning", "Local SEO", "On-Page SEO", "Content & Copy"];

function PlanZResult({
  label,
  value,
  suffix,
  decimals,
  note,
  delay,
}: {
  label: string;
  value: number;
  suffix: string;
  decimals: number;
  note: string;
  delay: number;
}) {
  const { ref, formatted } = useCountUp({ end: value, decimals });
  return (
    <div className="reveal" data-delay={delay}>
      <p className="text-base font-semibold text-white">{label}</p>
      <p className="mt-2 flex items-baseline gap-1 text-3xl font-extrabold tracking-tight text-accent sm:text-4xl">
        <span ref={ref}>{formatted}</span>
        <span className="text-xl sm:text-2xl">{suffix}</span>
      </p>
      <p className="mt-2 text-[13px] leading-relaxed text-mist-dim">{note}</p>
    </div>
  );
}

export default function CaseStudyTwo() {
  return (
    <section id="case-study-two" className="border-t border-line py-24 sm:py-32">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="reveal order-2 lg:order-1">
            <div className="group overflow-hidden rounded-panel border border-line bg-ink-800 shadow-card transition-all duration-500 hover:-translate-y-1 hover:shadow-lift">
              <div className="relative aspect-[16/10] overflow-hidden bg-ink-900">
                <img
                  src={planZScreenshot}
                  alt="Plan Z Events — event planning website mockup"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  loading="lazy"
                />
              </div>
              <div className="flex flex-wrap items-center gap-2 border-t border-line bg-ink-850 px-5 py-4 sm:px-7">
                <span
                  className="rounded-full border border-white/10 bg-ink-800 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide2 text-mist"
                >
                  Sample Website Mockup
                </span>
                <span className="ml-auto hidden items-center gap-2 text-xs font-semibold text-mist sm:flex">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                  Case Study 02
                </span>
              </div>
            </div>
          </div>

          <div className="reveal order-1 lg:order-2">
            <div className="mb-5 inline-flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl border border-line bg-ink-800 p-1.5 shadow-card transition-transform duration-300 hover:-translate-y-0.5">
              <img
                src={planZLogo}
                alt="Plan Z Events logo"
                className="h-full w-full rounded-xl object-contain"
                loading="lazy"
              />
            </div>
            <SectionLabel>Case Study 02</SectionLabel>
            <h2 className="mt-4 text-4xl font-extrabold leading-[1.08] tracking-tighter text-white sm:text-5xl">
              Plan Z Events
              <span className="mt-1 block text-2xl font-bold text-mist sm:text-3xl">Event Planning</span>
            </h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-mist sm:text-lg">
              Building local search visibility for a growing events brand — from invisible in local search to a
              defensible position across the areas it serves.
            </p>
            <div className="mt-7 flex flex-wrap gap-2" aria-label="Case study tags">
              {TAGS.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-line bg-ink-800/60 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wide2 text-mist"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {BLOCKS.map((b, i) => (
            <div
              key={b.title}
              className="reveal group rounded-card border border-line bg-ink-800/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:bg-ink-750 hover:shadow-card"
              data-delay={i}
            >
              <p className="text-xs font-black tabular-nums text-accent">0{i + 1}</p>
              <h3 className="mt-3 text-[15px] font-bold text-white">{b.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">{b.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 rounded-card border border-line bg-ink-800/40 p-6 sm:p-8">
          <div className="reveal">
            <h3 className="text-sm font-bold uppercase tracking-wide2 text-accent">Results</h3>
            <p className="mt-2 text-sm text-mist-dim">Google Analytics &amp; Google Search Console · Jan 1 – Apr 30, 2026</p>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {RESULTS.map((r, i) => (
              <PlanZResult key={r.label} {...r} delay={i} />
            ))}
          </div>
          <p className="reveal mt-6 text-xs text-mist-dim">
            Data from verified Google Analytics and Search Console exports for the period shown.
          </p>
        </div>
      </Container>
    </section>
  );
}