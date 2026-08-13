import Container from "./Container";
import SectionLabel from "./SectionLabel";

/*
 * PLACEHOLDER DATA — visually illustrative only.
 * REPLACE these arrays with verified Google Search Console / Analytics exports
 * before publishing. No numeric labels are rendered, so unedited charts never
 * display fabricated values.
 */

const TRAFFIC_SERIES = [12, 14, 13, 15, 21, 19, 24, 28, 26, 32, 30, 38];
const IMPRESSION_SERIES = [40, 46, 44, 52, 58, 55, 64, 72, 70, 82, 88, 96];
const CLICK_SERIES = [9, 12, 11, 14, 18, 17, 21, 24, 27, 26, 30, 34];
const RANK_SERIES = [28, 26, 23, 21, 19, 17, 15, 13, 11, 9, 8, 7];

const W = 400;
const H = 150;
const PAD = 6;

function buildAreaPath(values: number[]): string {
  const max = Math.max(...values);
  const min = Math.min(...values);
  const range = max - min || 1;
  const stepX = (W - PAD * 2) / (values.length - 1);
  const pts = values.map((v, i) => {
    const x = PAD + i * stepX;
    const y = PAD + (H - PAD * 2) * (1 - (v - min) / range);
    return [x, y] as const;
  });
  const d = pts.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  return `${d} L${pts[pts.length - 1][0].toFixed(1)},${H - PAD} L${PAD},${H - PAD} Z`;
}

function buildLinePath(values: number[]): string {
  const max = Math.max(...values);
  const min = Math.min(...values);
  const range = max - min || 1;
  const stepX = (W - PAD * 2) / (values.length - 1);
  return values
    .map((v, i) => {
      const x = PAD + i * stepX;
      const y = PAD + (H - PAD * 2) * (1 - (v - min) / range);
      return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
}

function buildBars(values: number[]): number[] {
  const max = Math.max(...values);
  return values.map((v) => (v / max) * (H - PAD * 2));
}

function Grid() {
  return (
    <g stroke="var(--c-chart-grid)" strokeWidth="1">
      {[0.25, 0.5, 0.75].map((f) => (
        <line key={f} x1={PAD} x2={W - PAD} y1={PAD + (H - PAD * 2) * f} y2={PAD + (H - PAD * 2) * f} />
      ))}
    </g>
  );
}

function ChartFrame({ children, ariaLabel }: { children: React.ReactNode; ariaLabel: string }) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-36 w-full sm:h-44" role="img" aria-label={ariaLabel} preserveAspectRatio="none">
      <Grid />
      {children}
    </svg>
  );
}

function ChartCard({
  title,
  tone,
  legend,
  children,
  delay,
}: {
  title: string;
  tone?: string;
  legend?: [string, string];
  children: React.ReactNode;
  delay: number;
}) {
  return (
    <article
      className="reveal group rounded-card border border-line bg-ink-800/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:bg-ink-750 hover:shadow-card sm:p-7"
      data-delay={delay}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-base font-bold text-white">{title}</h3>
          {tone && <p className="mt-1 text-xs text-mist-dim">{tone}</p>}
        </div>
        <span className="rounded-full border border-line bg-ink-900/60 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide2 text-mist-dim">
          GSC Data
        </span>
      </div>
      <div className="mt-6">{children}</div>
      {legend && (
        <div className="mt-4 flex items-center gap-5 border-t border-line pt-4">
          <span className="flex items-center gap-2 text-xs font-medium text-mist">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            {legend[0]}
          </span>
          <span className="flex items-center gap-2 text-xs font-medium text-mist">
            <span className="h-2 w-2 rounded-full bg-mist-dim" aria-hidden="true" />
            {legend[1]}
          </span>
        </div>
      )}
    </article>
  );
}

export default function ResultsData() {
  const bars = buildBars(IMPRESSION_SERIES);
  const barSlots = IMPRESSION_SERIES.length;
  const slotW = (W - PAD * 2) / barSlots;
  const barW = Math.min(5, slotW * 0.28);
  const stepX = (W - PAD * 2) / (barSlots - 1);

  return (
    <section className="border-t border-line py-24 sm:py-32">
      <Container>
        <div className="reveal max-w-3xl">
          <SectionLabel>Results &amp; Data</SectionLabel>
          <h2 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tighter text-white sm:text-5xl lg:text-[56px]">
            The numbers behind <span className="text-accent">the strategy</span>
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-mist sm:text-lg">
            Organic search performance tracked in Google Search Console and Analytics — traffic, clicks,
            impressions, and keyword visibility, reported the way growth should be: clearly and honestly.
          </p>
        </div>

        <div className="mt-14 grid gap-4 lg:mt-16 lg:grid-cols-3 lg:gap-5">
          <ChartCard
            title="Traffic Growth"
            tone="Organic sessions over time"
            legend={["Organic traffic", "Growth trend"]}
            delay={0}
          >
            <ChartFrame ariaLabel="Area chart showing organic traffic growth over time">
              <path d={buildAreaPath(TRAFFIC_SERIES)} fill="rgba(249,115,22,0.13)" />
              <path
                d={buildLinePath(TRAFFIC_SERIES)}
                fill="none"
                stroke="#f97316"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </ChartFrame>
          </ChartCard>
          <ChartCard title="Clicks & Impressions" tone="Search Console performance" legend={["Impressions", "Clicks"]} delay={1}>
            <ChartFrame ariaLabel="Bar chart comparing impressions and clicks">
              {bars.map((h, i) => {
                const x = PAD + i * stepX - barW / 2;
                const y = H - PAD - h;
                return (
                  <rect
                    key={`imp-${i}`}
                    x={x}
                    y={y}
                    width={barW}
                    height={h}
                    rx="2"
                    fill="var(--c-chart-alt)"
                  />
                );
              })}
              {buildBars(CLICK_SERIES).map((h, i) => {
                const x = PAD + i * stepX + barW / 2;
                const y = H - PAD - h;
                return <rect key={`cli-${i}`} x={x} y={y} width={barW} height={h} rx="2" fill="#f97316" />;
              })}
            </ChartFrame>
          </ChartCard>
          <ChartCard title="Organic Search Performance" tone="Keyword visibility & rankings" legend={["Current period", "Positions improving"]} delay={2}>
            <ChartFrame ariaLabel="Line chart showing keyword positioning improving over time">
              <path
                d={buildLinePath(RANK_SERIES)}
                fill="none"
                stroke="var(--c-chart-alt)"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeDasharray="4 4"
              />
              <path d={buildAreaPath(RANK_SERIES)} fill="rgba(249,115,22,0.14)" />
              <path
                d={buildLinePath(RANK_SERIES)}
                fill="none"
                stroke="#f97316"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </ChartFrame>
          </ChartCard>
        </div>
      </Container>
    </section>
  );
}