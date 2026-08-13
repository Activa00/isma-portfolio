import Container from "./Container";
import SectionLabel from "./SectionLabel";
import Button from "./Button";
import { SITE } from "../content";
import ismaProfile from "../assets/images/isma-profile.jpg";

const PRINCIPLES = [
  { title: "Outcome-first", body: "Every tactic exists to move impressions, clicks, and conversions — never just activity." },
  { title: "Data-driven", body: "Search data, analytics and technical evidence decide what gets built and what gets cut." },
  { title: "Transparent reporting", body: "Reporting tied to business metrics, so the value of every decision is visible." },
  { title: "Sustainable growth", body: "Compounding assets — sites that rank today and keep ranking as demand grows." },
];

const EXPERIENCE_ROWS = [
  { term: "Focus", detail: "Technical SEO, content strategy, keyword research, local SEO, SEO analytics" },
  { term: "Experience", detail: "2.5 years of hands-on SEO — technical, content, and local optimization across real client projects" },
  { term: "Track record", detail: "Campaigns across events and ERP SaaS product SEO — from local brands to B2B software" },
  { term: "Results", detail: "Verified growth in organic traffic, clicks, impressions and keyword visibility" },
];

export default function About() {
  return (
    <section id="about" className="border-t border-line py-24 sm:py-32">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div className="reveal">
            <div className="group relative max-w-sm">
              <div className="absolute -inset-3 rounded-panel border border-line-soft" aria-hidden="true" />
              <div className="relative overflow-hidden rounded-panel border border-line bg-ink-800 shadow-card transition-all duration-500 group-hover:-translate-y-1 group-hover:shadow-lift">
                <div className="relative aspect-square overflow-hidden bg-ink-900">
                  <img
                    src={ismaProfile}
                    alt="Isma — SEO strategist portrait"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                </div>
                <div className="border-t border-line bg-ink-850 p-5">
                  <p className="text-lg font-bold tracking-tight">{SITE.name}</p>
                  <p className="mt-0.5 text-sm text-accent">{SITE.role}</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="reveal">
              <SectionLabel>About</SectionLabel>
              <h2 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tighter text-white sm:text-5xl">
                An SEO strategist focused on <span className="text-accent">growth</span>, not vanity metrics.
              </h2>
            </div>

            <div className="reveal mt-7 space-y-4 text-base leading-relaxed text-mist sm:text-lg" data-delay="1">
              <p>
                {`I build SEO programs the way a business should measure them — by qualified organic traffic,
                visibility, and conversions. Technical rigor, content built on search intent, and decisions
                backed by data replace guesswork and vanity reporting.`}
              </p>
              <p>
                {`With 2.5 years of hands-on SEO experience, my work spans events and ERP SaaS products — from
                local visibility for an events brand to performance-driven growth for HR software. Verified
                results include 1.45M+ search impressions, 5.81K+ organic clicks, and +210% traffic growth.`}
              </p>
            </div>

            <div className="reveal mt-10 grid gap-4 sm:grid-cols-2" data-delay="2">
              {PRINCIPLES.map((p) => (
                <div key={p.title} className="rounded-card border border-line bg-ink-800/50 p-5">
                  <h3 className="text-sm font-bold text-white">{p.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-mist">{p.body}</p>
                </div>
              ))}
            </div>

            <dl className="reveal mt-10 divide-y divide-line border-y border-line" data-delay="3">
              {EXPERIENCE_ROWS.map((row) => (
                <div key={row.term} className="grid gap-1 py-4 sm:grid-cols-[130px_1fr] sm:gap-6">
                  <dt className="text-[13px] font-bold uppercase tracking-wide2 text-accent">{row.term}</dt>
                  <dd className="text-sm leading-relaxed text-mist">{row.detail}</dd>
                </div>
              ))}
            </dl>

            <div className="reveal mt-10" data-delay="4">
              <Button href="#contact">Work with me</Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}