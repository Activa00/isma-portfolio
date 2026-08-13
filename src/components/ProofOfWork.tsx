import Container from "./Container";
import SectionLabel from "./SectionLabel";
import maxhrScreenshot from "../assets/images/maxhr-screenshot.png";
import planZScreenshot from "../assets/images/plan-z-screenshot.svg";
import analyticsGa from "../assets/images/analytics-ga.jpg";
import analyticsGsc from "../assets/images/analytics-gsc.jpg";

const ITEMS = [
  {
    src: maxhrScreenshot,
    alt: "MaxHR — HR software case study",
    label: "MaxHR — HR Software",
    note: "1.45M impressions · 5.81K clicks · +210% traffic",
  },
  {
    src: planZScreenshot,
    alt: "Plan Z Events — event planning case study",
    label: "Plan Z Events — Event Planning",
    note: "38.3K impressions · 1K clicks · local visibility",
  },
  {
    src: analyticsGa,
    alt: "Google Analytics — traffic growth",
    label: "Google Analytics",
    note: "Traffic growth · 9.5K active users",
  },
  {
    src: analyticsGsc,
    alt: "Google Search Console — clicks and impressions",
    label: "Google Search Console",
    note: "Clicks & impressions · verified search data",
  },
];

export default function ProofOfWork() {
  return (
    <section className="border-t border-line py-24 sm:py-32">
      <Container>
        <div className="reveal max-w-3xl">
          <SectionLabel>Proof of Work</SectionLabel>
          <h2 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tighter text-white sm:text-5xl lg:text-[56px]">
            Results you can <span className="text-accent">verify</span>
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-mist sm:text-lg">
            No invented testimonials. Just the case studies and analytics captures that back up every claim on
            this page.
          </p>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-5">
          {ITEMS.map((item, i) => (
            <article
              key={item.label}
              className="reveal group overflow-hidden rounded-card border border-line bg-ink-800 shadow-card transition-all duration-500 hover:-translate-y-1 hover:shadow-lift"
              data-delay={i % 4}
            >
              <div className="relative aspect-square overflow-hidden bg-ink-900">
                <img
                  src={item.src}
                  alt={item.alt}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  loading="lazy"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/80 via-transparent to-transparent"
                  aria-hidden="true"
                />
              </div>
              <div className="border-t border-line bg-ink-850 p-4">
                <h3 className="text-sm font-bold text-white">{item.label}</h3>
                <p className="mt-1 text-[13px] leading-relaxed text-mist">{item.note}</p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}