/*
 * Real analytics data (Jan 1 – Apr 30, 2026):
 *   Google Analytics    — active users 1K, new users 1K
 *   Google Search Console — total clicks 1K, impressions 38.3K
 * Rendering as polished dark-theme dashboard mocks of the actual tools.
 */

const PERIOD = "Jan 1 – Apr 30, 2026";

function GaLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="9" cy="12" r="8" fill="#4285F4" />
      <circle cx="15" cy="12" r="8" fill="#EA4335" opacity="0.9" />
      <circle cx="9" cy="12" r="3.2" fill="#FBBC05" />
      <circle cx="15" cy="12" r="3.2" fill="#34A853" />
    </svg>
  );
}

function GscLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path d="M4 5h16l-6.2 7v5l-3.6 2v-7L4 5Z" fill="#4285F4" />
      <path d="M4 5h16l-6.2 7v5l-3.6 2v-7L4 5Z" fill="url(#gscFade)" opacity="0.35" />
      <defs>
        <linearGradient id="gscFade" x1="12" y1="5" x2="12" y2="19" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fff" stopOpacity="0.9" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function KpiTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-line bg-ink-900/60 px-3.5 py-2.5">
      <p className="text-lg font-extrabold tracking-tight text-white sm:text-xl">{value}</p>
      <p className="mt-0.5 text-[11px] font-medium text-mist">{label}</p>
    </div>
  );
}

function AreaSpark({ values }: { values: number[] }) {
  const W = 240;
  const H = 70;
  const PAD = 4;
  const max = Math.max(...values);
  const min = Math.min(...values);
  const range = max - min || 1;
  const step = (W - PAD * 2) / (values.length - 1);
  const pts = values.map((v, i) => {
    const x = PAD + i * step;
    const y = PAD + (H - PAD * 2) * (1 - (v - min) / range);
    return [x, y] as const;
  });
  const line = pts.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-16 w-full" preserveAspectRatio="none" aria-hidden="true">
      {[0.33, 0.66].map((f) => (
        <line key={f} x1={PAD} x2={W - PAD} y1={PAD + (H - PAD * 2) * f} y2={PAD + (H - PAD * 2) * f} stroke="var(--c-chart-grid)" strokeWidth="1" />
      ))}
      <path d={`${line} L${pts[pts.length - 1][0].toFixed(1)},${H - PAD} L${PAD},${H - PAD} Z`} fill="rgba(249,115,22,0.12)" />
      <path d={line} fill="none" stroke="#f97316" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function BarChart() {
  const bars = [6, 9, 7, 11, 13, 10, 14, 18, 16, 21, 19, 24];
  const max = Math.max(...bars);
  return (
    <div className="flex h-16 items-end gap-1.5" aria-hidden="true">
      {bars.map((b, i) => (
        <span
          key={i}
          className="flex-1 rounded-t-sm bg-[#4285F4]/80"
          style={{ height: `${Math.max(8, (b / max) * 100)}%` }}
        />
      ))}
    </div>
  );
}

export function GaSnapshotMock() {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-card border border-line bg-ink-850 shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-2.5 sm:px-5">
        <span className="flex items-center gap-2">
          <GaLogo className="h-5 w-5" />
          <span className="text-xs font-semibold text-white">Google Analytics</span>
        </span>
        <span className="flex items-center gap-2">
          <span className="rounded-full border border-line px-2 py-0.5 text-[10px] font-medium text-mist">{PERIOD}</span>
          <span className="rounded-full bg-accent-faint px-2 py-0.5 text-[10px] font-semibold text-accent">Reports snapshot</span>
        </span>
      </div>

      <div className="flex-1 p-4 sm:p-5">
        <div className="grid grid-cols-2 gap-3">
          <KpiTile label="Active users" value="1K" />
          <KpiTile label="New users" value="1K" />
        </div>
        <p className="mt-4 text-[11px] font-semibold uppercase tracking-wide2 text-mist-dim">Sessions over time</p>
        <div className="mt-2">
          <AreaSpark values={[8, 10, 9, 12, 11, 14, 13, 16, 15, 18, 17, 21]} />
        </div>
      </div>
    </div>
  );
}

export function GscSnapshotMock() {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-card border border-line bg-ink-850 shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-2.5 sm:px-5">
        <span className="flex items-center gap-2">
          <GscLogo className="h-5 w-5" />
          <span className="text-xs font-semibold text-white">Search Console</span>
        </span>
        <span className="rounded-full border border-line px-2 py-0.5 text-[10px] font-medium text-mist">{PERIOD}</span>
      </div>

      <div className="flex-1 p-4 sm:p-5">
        <p className="truncate text-[11px] text-mist-dim">Property · paketloahs.services</p>
        <div className="mt-3 grid grid-cols-2 gap-3">
          <KpiTile label="Total clicks" value="1K" />
          <KpiTile label="Impressions" value="38.3K" />
        </div>
        <p className="mt-4 text-[11px] font-semibold uppercase tracking-wide2 text-mist-dim">Clicks &amp; impressions</p>
        <div className="mt-2">
          <BarChart />
        </div>
      </div>
    </div>
  );
}