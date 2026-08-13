import Button from "./Button";
import { HERO_METRICS, SITE } from "../content";
import { useCountUp } from "../hooks/useCountUp";
import ismaProfile from "../assets/images/isma-profile.jpg";

function Metric({
  value,
  suffix,
  decimals,
  label,
}: {
  value: number;
  suffix: string;
  decimals: number;
  label: string;
}) {
  const { ref, formatted } = useCountUp({ end: value, decimals });

  return (
    <div className="reveal min-w-0">
      <div className="flex items-baseline gap-0.5">
        <span ref={ref} className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
          {formatted}
        </span>
        <span className="text-2xl font-extrabold tracking-tight text-accent sm:text-3xl">{suffix}</span>
      </div>
      <p className="mt-1.5 text-sm text-mist">{label}</p>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pb-16 pt-36 sm:pt-44">
      <div
        className="pointer-events-none absolute inset-0 grid-backdrop opacity-60 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-40 top-10 h-[480px] w-[480px] rounded-full bg-accent/[0.06] blur-[120px]"
        aria-hidden="true"
      />

      <div className="mx-auto w-full max-w-shell px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div className="hero-stagger">
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-bold uppercase tracking-wide2 text-mist">
              <span className="text-accent">SEO Strategy</span>
              <span aria-hidden="true">•</span>
              <span>Technical SEO</span>
              <span aria-hidden="true">•</span>
              <span>Content</span>
            </p>

            <h1 className="mt-6 text-[42px] font-extrabold leading-[1.05] tracking-tighter text-white sm:text-6xl lg:text-[68px]">
              Turning <span className="text-accent">search traffic</span>
              <br className="hidden sm:block" /> into real customers.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-mist sm:text-lg">
              SEO strategies built around <span className="font-semibold text-white">measurable growth</span> —
              increasing qualified organic traffic, visibility, and conversions without relying on guesswork.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button href="#contact" size="lg">
                Start a Project
              </Button>
              <Button href="#case-studies" variant="secondary" size="lg">
                View Case Studies
              </Button>
            </div>

            <div className="mt-10 flex items-center gap-3 text-sm text-mist">
              <span className="flex h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
              Available for new SEO projects
            </div>
          </div>

          <div className="hero-stagger mx-auto w-full max-w-sm lg:max-w-none">
            <div className="group relative">
              <div
                className="absolute -inset-3 rounded-panel border border-line-soft"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-panel border border-line bg-ink-800 shadow-card transition-all duration-500 group-hover:-translate-y-1 group-hover:shadow-lift">
                <div className="relative aspect-[4/5] overflow-hidden bg-ink-900">
                  <img
                    src={ismaProfile}
                    alt="Isma — SEO strategist"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                </div>
                <div className="border-t border-line bg-ink-850 p-5">
                  <p className="text-lg font-bold tracking-tight">{SITE.name}</p>
                  <p className="mt-0.5 text-sm text-accent">{SITE.role}</p>
                  <div className="mt-4 flex flex-wrap gap-2" aria-hidden="true">
                    {["Technical SEO", "SEO Strategy", "Web Analytics"].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-ink-800 px-3 py-1 text-[11px] font-semibold text-mist"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 border-t border-line pt-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          <HeroMetricItem value={HERO_METRICS[0].value} suffix={HERO_METRICS[0].suffix} decimals={HERO_METRICS[0].decimals} label={HERO_METRICS[0].label} />
          <HeroMetricItem value={HERO_METRICS[1].value} suffix={HERO_METRICS[1].suffix} decimals={HERO_METRICS[1].decimals} label={HERO_METRICS[1].label} />
          <HeroMetricItem value={HERO_METRICS[2].value} suffix={HERO_METRICS[2].suffix} decimals={HERO_METRICS[2].decimals} label={HERO_METRICS[2].label} />
        </div>
      </div>
    </section>
  );
}

function HeroMetricItem({ value, suffix, decimals, label }: { value: number; suffix: string; decimals: number; label: string }) {
  return <Metric value={value} suffix={suffix} decimals={decimals} label={label} />;
}