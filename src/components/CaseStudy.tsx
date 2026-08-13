import Container from "./Container";
import SectionLabel from "./SectionLabel";
import { useCountUp } from "../hooks/useCountUp";
import maxhrScreenshot from "../assets/images/maxhr-screenshot.png";

/*
 * Verified analytics (Google Analytics + Search Console, Jul 2024 – Dec 2025):
 *   Active users 9.5K (+210.8%) · New users 9.4K (+210.7%)
 *   Key events 17K (+31,332.1%) · Engaged sessions 9.3K (+380.7%)
 *   Total clicks 5.81K · Impressions 1.45M · Avg CTR 0.4%
 */

const RESULT_CARDS = [
  { label: "Organic Traffic", value: 9.5, suffix: "K", decimals: 1, note: "Active users · ↑210.8% vs previous period" },
  { label: "Organic Clicks", value: 5.81, suffix: "K", decimals: 2, note: "Clicks from Google search · trailing 12 months" },
  { label: "Impressions", value: 1.45, suffix: "M", decimals: 2, note: "Search impressions · avg. CTR 0.4%" },
  { label: "Traffic Growth", value: 210.8, suffix: "%", decimals: 1, prefix: "+", note: "Growth vs. previous period" },
];

const SUPP_STATS = [
  { label: "New users", value: "9.4K", note: "↑210.7%" },
  { label: "Key events", value: "17K", note: "↑31,332.1%" },
  { label: "Engaged sessions", value: "9.3K", note: "+380.7%" },
  { label: "Avg. position", value: "12.4", note: "Google Search Console · dummy — replace with real position" },
];

const TAGS = ["HR Software", "Technical SEO", "Content Strategy"];

function ResultCard({
  label,
  value,
  suffix,
  decimals,
  prefix = "",
  note,
  delay,
}: {
  label: string;
  value: number;
  suffix: string;
  decimals: number;
  prefix?: string;
  note: string;
  delay: number;
}) {
  const { ref, formatted } = useCountUp({ end: value, decimals });
  return (
    <div
      className="reveal group rounded-card border border-line bg-ink-800/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:bg-ink-750 hover:shadow-card"
      data-delay={delay}
    >
      <p className="text-[13px] font-semibold text-mist">{label}</p>
      <p className="mt-4 flex items-baseline gap-1 text-3xl font-extrabold tracking-tight text-accent sm:text-4xl">
        <span>{prefix}</span>
        <span ref={ref}>{formatted}</span>
        <span className="text-xl sm:text-2xl">{suffix}</span>
      </p>
      <p className="mt-3 text-[13px] leading-relaxed text-mist-dim">{note}</p>
    </div>
  );
}

export default function CaseStudy() {
  return (
    <section id="case-studies" className="border-t border-line py-24 sm:py-32">
      <Container>
        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <div className="reveal">
            <SectionLabel>Featured Case Study</SectionLabel>
            <h2 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tighter text-white sm:text-5xl lg:text-6xl">
              MaxHR
              <span className="mt-1 block text-2xl font-bold text-mist sm:text-3xl">HR Software</span>
            </h2>
          </div>
          <div className="reveal" data-delay="1">
            <p className="lg:ml-auto lg:max-w-md lg:text-right text-base leading-relaxed text-mist sm:text-lg">
              Performance-driven SEO for HR software — improving technical health, search visibility, and qualified
              organic traffic for a B2B SaaS brand.
            </p>
          </div>
        </div>

        <div className="reveal mt-12 lg:mt-16">
          <div className="group overflow-hidden rounded-panel border border-line bg-ink-800 shadow-card transition-all duration-500 hover:-translate-y-1 hover:shadow-lift">
            <div className="relative aspect-[16/10] overflow-hidden bg-ink-900">
              <img
                src={maxhrScreenshot}
                alt="MaxHR — HR software project screenshot"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                loading="lazy"
              />
            </div>
            <div className="flex flex-wrap items-center gap-2 border-t border-line bg-ink-850 px-5 py-4 sm:px-7">
              {TAGS.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/10 bg-ink-800 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide2 text-mist"
                >
                  {tag}
                </span>
              ))}
              <span className="ml-auto hidden items-center gap-2 text-xs font-semibold text-mist sm:flex">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                Case Study 01
              </span>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="reveal">
            <h3 className="text-sm font-bold uppercase tracking-wide2 text-accent">Challenge</h3>
            <p className="mt-4 text-lg leading-relaxed text-mist">
              {`MaxHR had strong demand behind it but weak search visibility. High-intent HR software keywords were
              out of reach, technical issues limited crawlability and indexing, and organic traffic stayed flat —
              the site was invisible exactly where buyers were looking.`}
            </p>
          </div>
          <div className="reveal" data-delay="1">
            <h3 className="text-sm font-bold uppercase tracking-wide2 text-accent">Strategy</h3>
            <p className="mt-4 text-lg leading-relaxed text-mist">
              {`A combined technical, on-page, and content program: fixing site architecture and Core Web Vitals so
              Google could crawl and render every page, restructuring pages around buyer intent, and building topic
              clusters around the keywords HR buyers actually search for — with every decision driven by Search
              Console data and competitor research.`}
            </p>
          </div>
        </div>

        <div className="mt-16">
          <div className="reveal">
            <h3 className="text-sm font-bold uppercase tracking-wide2 text-accent">Results</h3>
            <p className="mt-2 text-sm text-mist-dim">
              Google Analytics &amp; Google Search Console · Jul 2024 – Dec 2025
            </p>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {RESULT_CARDS.map((card, i) => (
              <ResultCard key={card.label} {...card} delay={i} />
            ))}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {SUPP_STATS.map((s, i) => (
              <div
                key={s.label}
                className="reveal rounded-card border border-line bg-ink-800/40 p-5 transition-all duration-300 hover:border-accent/30 hover:bg-ink-750"
                data-delay={i}
              >
                <p className="text-[13px] font-semibold text-mist">{s.label}</p>
                <p className="mt-2 text-2xl font-extrabold tracking-tight text-white">{s.value}</p>
                <p className="mt-1 text-[13px] text-mist-dim">{s.note}</p>
              </div>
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