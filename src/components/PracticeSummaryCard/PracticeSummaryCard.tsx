import type { PracticeSummary, PracticeSummaryCardProps } from "./types";

type StatusTone = "high" | "risk" | "stable";

const formatNumber = (value: number): string => value.toLocaleString("en-US");

const formatPercent = (value?: number): string => (value !== undefined ? `${value.toFixed(1)}%` : "—");

const getStatusFromConversion = (conversionRate: number): { label: string; tone: StatusTone } => {
  if (conversionRate >= 20) return { label: "High Performer", tone: "high" };
  if (conversionRate < 10) return { label: "At Risk", tone: "risk" };
  return { label: "Stable", tone: "stable" };
};

const StatusBadge = ({ status }: { status: ReturnType<typeof getStatusFromConversion> }) => {
  const toneClasses: Record<StatusTone, string> = {
    high: "bg-emerald-50 text-emerald-700 ring-emerald-200",
    risk: "bg-red-50 text-red-700 ring-red-200",
    stable: "bg-slate-50 text-slate-700 ring-slate-200",
  };

  const dotClasses: Record<StatusTone, string> = {
    high: "bg-emerald-500",
    risk: "bg-red-500",
    stable: "bg-slate-500",
  };

  return (
    <span
      className={`inline-flex h-7 max-w-[140px] items-center gap-2 whitespace-nowrap rounded-full px-3 py-0 text-xs font-medium leading-5 ring-1 ring-inset ${toneClasses[status.tone]} truncate`}
    >
      <span className={`h-2 w-2 rounded-full ${dotClasses[status.tone]}`} aria-hidden />
      {status.label}
    </span>
  );
};

const MetricItem = ({ label, value }: { label: string; value: string }) => (
  <div className="space-y-1">
    <p className="text-[11px] font-medium uppercase leading-4 tracking-wide text-slate-500 break-words">{label}</p>
    <p className="text-xl font-semibold leading-7 text-slate-900">{value}</p>
  </div>
);

const TrendBars = ({ trend }: { trend: PracticeSummary["monthlyTrend"] }) => {
  const trendValues = [...trend].slice(0, 6);
  while (trendValues.length < 6) {
    trendValues.push(0);
  }

  const normalized = trendValues;
  const maxValue = Math.max(...normalized);
  const heights =
    maxValue > 0
      ? normalized.map((value) => Math.max(6, (value / maxValue) * 48))
      : normalized.map(() => 8);

  return (
    <div className="space-y-2">
      <p className="text-sm font-semibold text-slate-800">Last 6 months</p>
      <div className="flex justify-center rounded-md bg-slate-50 p-3">
        <div className="flex items-end gap-2">
          {heights.map((height, index) => (
            <div
              key={index}
              aria-hidden
              className="w-2.5 rounded-sm bg-emerald-500"
              role="presentation"
              style={{ height: `${height}px` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

const getRecommendations = (practice: PracticeSummary): string[] => {
  const { conversionRate, newPatientsThisMonth, appointmentRequests, showRate, id } = practice;

  const library = {
    conversion: [
      "Improve conversion by tightening follow-ups and reducing friction in the booking flow.",
      "Add a ‘call back in 5 minutes’ option to capture high-intent leads faster.",
    ],
    optimization: ["A/B test your landing page headline and CTA to lift request-to-book rate."],
    showRate: [
      "Reduce no-shows with SMS/email reminders and one-tap rescheduling.",
      "Confirm appointments 24 hours prior and offer same-day waitlist fill-ins.",
    ],
    growth: [
      "Shift budget toward your best-performing channel and pause low-ROI campaigns.",
      "Respond to new requests within 5 minutes during peak hours to increase bookings.",
      "Track missed calls and add overflow routing during busy windows.",
    ],
  };

  const seed = Array.from(id).reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const pick = (items: string[], offset: number) => items[(seed + offset) % items.length];

  const hasLowConversion = conversionRate < 10;
  const hasMidConversion = conversionRate >= 10 && conversionRate < 20;
  const showRateLow = appointmentRequests > 0 && newPatientsThisMonth / appointmentRequests < 0.35;
  const showRateFlag = showRateLow || (showRate !== undefined && showRate < 75);

  const categories: Array<keyof typeof library> = [];
  if (hasLowConversion) categories.push("conversion");
  else if (hasMidConversion) categories.push("optimization");
  if (showRateFlag) categories.push("showRate");
  if (categories.length === 0) categories.push("growth");

  const fallbackOrder: Array<keyof typeof library> = ["growth", "optimization", "conversion", "showRate"];
  for (const cat of fallbackOrder) {
    if (categories.length >= 2) break;
    if (!categories.includes(cat)) categories.push(cat);
  }

  const firstCategory = categories[0];
  const secondCategory = categories[1];

  const first = pick(library[firstCategory], 0);
  const second = pick(library[secondCategory], 1);

  return [first, second];
};

const PracticeSummaryCard = ({ practice }: PracticeSummaryCardProps) => {
  const status = getStatusFromConversion(practice.conversionRate);
  const recommendations = getRecommendations(practice);

  return (
    <article
      aria-label={`Practice summary for ${practice.name}`}
      className="flex h-full flex-col gap-4 rounded-xl border border-slate-200 bg-white p-5 text-slate-900 shadow-sm transition duration-200 hover:border-slate-300 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
      tabIndex={0}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h2 className="text-xl font-semibold leading-tight text-slate-900">{practice.name}</h2>
          <p className="text-sm text-slate-600">
            {practice.city}, {practice.country}
          </p>
        </div>
        <StatusBadge status={status} />
      </div>

      <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
        <MetricItem label="New patients" value={formatNumber(practice.newPatientsThisMonth)} />
        <MetricItem label="Requests" value={formatNumber(practice.appointmentRequests)} />
        <MetricItem label="Conv. rate" value={formatPercent(practice.conversionRate)} />
        <MetricItem label="Show rate" value={formatPercent(practice.showRate)} />
      </div>

      <TrendBars trend={practice.monthlyTrend} />

      <div className="space-y-2">
        <p className="text-sm font-semibold text-slate-900">Recommendations</p>
        <ul className="space-y-2 text-sm text-slate-700">
          {recommendations.map((rec, index) => (
            <li key={index} className="flex gap-2">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" aria-hidden />
              <span>{rec}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
};

export default PracticeSummaryCard;
