import Container from "./Container";
import SectionLabel from "./SectionLabel";
import { SerpMock, AiMock, LocalMock } from "./SearchMocks";

const PLACES = [
  {
    title: "Search results",
    body: "Strong rankings mean being where commercial queries are answered first.",
  },
  {
    title: "AI / search experiences",
    body: "Well-structured, credible content surfaces in AI-powered answers and overviews.",
  },
  {
    title: "Relevant websites",
    body: "Citations and mentions build authority across the industry's own ecosystem.",
  },
  {
    title: "Local search",
    body: "Verified local presence shows up in the map pack and local directories.",
  },
  {
    title: "Industry-specific searches",
    body: "Coverage in verticals and niche databases the brand's customers actually use.",
  },
];

export default function Citations() {
  return (
    <section className="border-t border-line py-24 sm:py-32">
      <Container>
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <div className="reveal">
              <SectionLabel>Search Visibility</SectionLabel>
              <h2 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tighter text-white sm:text-5xl">
                Cited where people are <span className="text-accent">already searching</span>
              </h2>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-mist sm:text-lg">
                Strong SEO doesn't just rank a website — it earns visibility everywhere buyers search, ask, and
                check before they decide.
              </p>
            </div>

            <div className="mt-10 space-y-px">
              {PLACES.map((p, i) => (
                <div
                  key={p.title}
                  className="reveal group flex items-start gap-4 border-b border-line py-4 transition-colors duration-300 first:border-t hover:bg-ink-800/40"
                  data-delay={i}
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent transition-transform duration-300 group-hover:scale-150" aria-hidden="true" />
                  <div>
                    <h3 className="text-[15px] font-bold text-white">{p.title}</h3>
                    <p className="mt-0.5 text-sm leading-relaxed text-mist">{p.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid content-start gap-5">
            <div className="reveal group aspect-video" data-delay="1">
              <SerpMock />
            </div>
            <div className="reveal grid grid-cols-1 gap-5 sm:grid-cols-2" data-delay="2">
              <div className="group aspect-[4/5]">
                <AiMock />
              </div>
              <div className="group aspect-[4/5]">
                <LocalMock />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}