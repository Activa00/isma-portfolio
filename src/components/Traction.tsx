import Container from "./Container";
import SectionLabel from "./SectionLabel";
import analyticsGa from "../assets/images/analytics-ga.jpg";
import analyticsGsc from "../assets/images/analytics-gsc.jpg";

export default function Traction() {
  return (
    <section className="border-t border-line py-24 sm:py-32">
      <Container>
        <div className="reveal max-w-3xl">
          <SectionLabel>Performance</SectionLabel>
          <h2 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tighter text-white sm:text-5xl lg:text-[56px]">
            Early signs of <span className="text-accent">organic traction</span>
          </h2>
        </div>

        <div className="mt-14 grid gap-5 lg:mt-16 lg:grid-cols-2">
          <article className="reveal group overflow-hidden rounded-panel border border-line bg-ink-800 shadow-card transition-all duration-500 hover:-translate-y-1 hover:shadow-lift">
            <div className="relative aspect-[16/10] overflow-hidden bg-ink-900">
              <img
                src={analyticsGa}
                alt="Google Analytics — traffic growth, active and new users (Jan 1 – Apr 30, 2026)"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                loading="lazy"
              />
            </div>
            <div className="border-t border-line bg-ink-850 p-6 sm:p-7">
              <h3 className="text-lg font-bold text-white">Traffic growth</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">
                Google Analytics shows <span className="font-semibold text-white">1K active users</span> and{" "}
                <span className="font-semibold text-white">1K new users</span> between Jan 1 and Apr 30, 2026 —
                sessions trending upward as the SEO program compounds.
              </p>
            </div>
          </article>

          <article className="reveal group overflow-hidden rounded-panel border border-line bg-ink-800 shadow-card transition-all duration-500 hover:-translate-y-1 hover:shadow-lift" data-delay="1">
            <div className="relative aspect-[16/10] overflow-hidden bg-ink-900">
              <img
                src={analyticsGsc}
                alt="Google Search Console — clicks and impressions (Jan 1 – Apr 30, 2026)"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                loading="lazy"
              />
            </div>
            <div className="border-t border-line bg-ink-850 p-6 sm:p-7">
              <h3 className="text-lg font-bold text-white">Clicks &amp; impressions</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">
                Search Console reports <span className="font-semibold text-white">1K clicks</span> from{" "}
                <span className="font-semibold text-white">38.3K impressions</span> in the same period — proof the
                site isn't just ranking, it's being chosen.
              </p>
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
}