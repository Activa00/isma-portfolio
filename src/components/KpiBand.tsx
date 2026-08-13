import Container from "./Container";
import { useCountUp } from "../hooks/useCountUp";

const KPIS = [
  {
    value: 1.45,
    suffix: "M+",
    decimals: 2,
    label: "Organic Impressions",
    body: "Total search impressions across managed projects — the visibility engine behind every click.",
  },
  {
    value: 5.81,
    suffix: "K+",
    decimals: 2,
    label: "Organic Clicks",
    body: "Qualified clicks from search — real people choosing the website from the results page.",
  },
  {
    value: 210,
    suffix: "%",
    decimals: 0,
    label: "Traffic Growth",
    body: "Year-over-year organic traffic growth achieved through structured, data-led SEO work.",
  },
];

function KpiNumber({ value, suffix, decimals }: { value: number; suffix: string; decimals: number }) {
  const { ref, formatted } = useCountUp({ end: value, decimals });
  return (
    <span className="flex items-start gap-1">
      <span ref={ref} className="text-6xl font-black leading-none tracking-tighter text-white sm:text-7xl lg:text-[92px]">
        {formatted}
      </span>
      <span className="text-3xl font-black leading-none tracking-tighter text-accent sm:text-4xl lg:text-5xl">{suffix}</span>
    </span>
  );
}

export default function KpiBand() {
  return (
    <section id="results" className="relative overflow-hidden border-t border-line py-24 sm:py-32">
      <div className="absolute inset-0 bg-ink-900" aria-hidden="true" />
      <div className="absolute inset-0 grid-backdrop opacity-70 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,black,transparent)]" aria-hidden="true" />

      <Container className="relative">
        <div className="reveal max-w-3xl">
          <h2 className="text-4xl font-extrabold leading-[1.08] tracking-tighter text-white sm:text-5xl lg:text-[56px]">
            SEO should be <span className="text-accent">measurable</span>
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-mist sm:text-lg">
            Headlines are easy. The numbers — impressions, clicks, rankings, growth, and the qualified traffic that
            follows — are what matter.
          </p>
        </div>

        <div className="mt-16 grid gap-12 border-t border-line pt-12 lg:mt-20 lg:grid-cols-3 lg:gap-10 lg:pt-16">
          {KPIS.map((k, i) => (
            <div key={k.label} className="reveal" data-delay={i}>
              <div className="flex min-h-[92px] items-start lg:min-h-[108px]">
                <KpiNumber value={k.value} suffix={k.suffix} decimals={k.decimals} />
              </div>
              <h3 className="mt-5 text-sm font-bold uppercase tracking-wide2 text-mist">{k.label}</h3>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-mist-dim">{k.body}</p>
            </div>
          ))}
        </div>

        <p className="reveal mt-12 text-xs text-mist-dim">
          Figures shown are from the verified analytics data in this portfolio. Update with the current verified values
          before publishing.
        </p>
      </Container>
    </section>
  );
}