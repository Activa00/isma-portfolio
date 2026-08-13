import Container from "./Container";
import SectionLabel from "./SectionLabel";
import { EXPERTISE_PILLS } from "../content";

const PRINCIPLES = [
  {
    title: "Search data",
    body: "Every decision starts with what people actually search for — volume, competition, and demand.",
  },
  {
    title: "Technical analysis",
    body: "Crawlability, indexing, site architecture, and performance are audited before a word is written.",
  },
  {
    title: "Competitor research",
    body: "We study who ranks, why they rank, and where the gaps are — then build the roadmap from there.",
  },
  {
    title: "Search intent",
    body: "Content is built around the intent behind the query, not just the keyword itself.",
  },
  {
    title: "Performance tracking",
    body: "Rankings, visibility, clicks, and conversions are tracked continuously — not reported once.",
  },
  {
    title: "Conversion data",
    body: "Traffic is only useful if it converts. We optimize for qualified visitors, not vanity numbers.",
  },
];

export default function Trust() {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <div className="reveal">
          <SectionLabel>SEO Strategy</SectionLabel>
          <h2 className="mt-5 max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-tighter text-white sm:text-5xl lg:text-[56px]">
            Strategy backed by <span className="text-accent">data</span>, not guesswork.
          </h2>
        </div>

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div className="reveal" data-delay="1">
            <p className="text-lg leading-relaxed text-mist">
              {`Every SEO decision — from keyword selection to content structure and technical fixes — starts from
              measurable evidence. The result is a growing stream of qualified organic traffic that
              converts into business outcomes you can report against.`}
            </p>

            <div className="mt-8 flex flex-wrap gap-2.5" aria-label="Areas of expertise">
              {EXPERTISE_PILLS.map((pill) => (
                <span
                  key={pill}
                  className="rounded-full border border-line bg-ink-800/60 px-4 py-2 text-[13px] font-semibold text-white transition-colors duration-300 hover:border-accent/50 hover:bg-ink-750"
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>

          <div className="grid gap-3">
            {PRINCIPLES.map((p, i) => (
              <div
                key={p.title}
                className="reveal group flex items-start gap-5 rounded-card border border-line bg-ink-800/50 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-line hover:bg-ink-750 hover:shadow-card sm:p-6"
                data-delay={Math.min(i, 5)}
              >
                <span className="mt-0.5 text-sm font-black tabular-nums text-accent">0{i + 1}</span>
                <div>
                  <h3 className="text-[15px] font-bold text-white">{p.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-mist">{p.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}