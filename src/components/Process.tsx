import Container from "./Container";
import SectionLabel from "./SectionLabel";

const STEPS = [
  {
    title: "Discover",
    body: "Understand the business, audience, competitors and goals before anything is moved.",
  },
  {
    title: "Audit",
    body: "Analyze technical SEO, content, rankings and search visibility to find what's holding growth back.",
  },
  {
    title: "Strategize",
    body: "Build a prioritized SEO roadmap — sequenced, resourced, and tied to business outcomes.",
  },
  {
    title: "Execute",
    body: "Implement technical, content and on-page improvements the way they were planned.",
  },
  {
    title: "Measure",
    body: "Track rankings, traffic, clicks, visibility and conversions against the baseline.",
  },
  {
    title: "Scale",
    body: "Double down on what generates meaningful growth and cut what doesn't.",
  },
];

export default function Process() {
  return (
    <section className="border-t border-line py-24 sm:py-32">
      <Container>
        <div className="reveal grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <SectionLabel>Method</SectionLabel>
            <h2 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tighter text-white sm:text-5xl">
              A process built to <span className="text-accent">compound</span>
            </h2>
          </div>
          <p className="text-base leading-relaxed text-mist sm:text-lg lg:max-w-md lg:justify-self-end">
            Six repeatable stages that turn an audit into a system of ongoing organic growth — no vanity reports,
            no busywork.
          </p>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {STEPS.map((s, i) => (
            <div
              key={s.title}
              className="reveal group relative overflow-hidden rounded-card border border-line bg-ink-800/50 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:bg-ink-750 hover:shadow-card"
              data-delay={i % 3}
            >
              <span
                className="pointer-events-none absolute -right-3 -top-6 text-[88px] font-extrabold leading-none tracking-tighter text-white/[0.04] transition-colors duration-500 group-hover:text-accent/10"
                aria-hidden="true"
              >
                0{i + 1}
              </span>
              <span className="relative text-xs font-black tabular-nums text-accent">0{i + 1}</span>
              <h3 className="relative mt-4 text-lg font-bold tracking-tight text-white">{s.title}</h3>
              <p className="relative mt-2 text-sm leading-relaxed text-mist">{s.body}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}