import Container from "./Container";
import SectionLabel from "./SectionLabel";

const SERVICES = [
  {
    title: "Technical SEO",
    body: "Website audits, crawlability, indexing, site architecture, Core Web Vitals and technical improvements that remove the barriers between Google and your content.",
  },
  {
    title: "Keyword Research",
    body: "Search intent, keyword opportunities, competitor analysis and content mapping — finding the queries your buyers actually use.",
  },
  {
    title: "On-Page SEO",
    body: "Metadata, headings, internal linking, content structure and optimization — engineering pages so that both users and search engines understand them.",
  },
  {
    title: "Content Strategy",
    body: "Content planning, topic clusters, search intent and SEO content strategy built around the journey from query to qualified customer.",
  },
  {
    title: "Local SEO",
    body: "Google Business Profile optimization, local visibility, citations and local landing pages that put brands on the map — literally.",
  },
  {
    title: "SEO Analytics & Reporting",
    body: "Google Search Console, analytics, tracking, reporting and performance analysis — so SEO is measured by outcomes, not activity.",
  },
];

export default function Services() {
  return (
    <section id="services" className="border-t border-line py-24 sm:py-32">
      <Container>
        <div className="reveal max-w-3xl">
          <SectionLabel>Services</SectionLabel>
          <h2 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tighter text-white sm:text-5xl lg:text-[56px]">
            SEO that connects visibility to <span className="text-accent">business growth</span>
          </h2>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <div
              key={s.title}
              className="reveal group flex flex-col rounded-card border border-line bg-ink-800/50 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:bg-ink-750 hover:shadow-card"
              data-delay={i % 3}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-black tabular-nums text-mist-dim transition-colors duration-300 group-hover:text-accent">
                  0{i + 1}
                </span>
                <svg
                  className="h-6 w-6 text-mist-dim transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3 className="mt-7 text-lg font-bold tracking-tight text-white">{s.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-mist">{s.body}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}