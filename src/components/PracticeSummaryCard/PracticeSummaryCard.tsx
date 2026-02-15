import type { PracticeSummary, PracticeSummaryCardProps } from "./types";
import { getRecommendations, getStatusFromConversion, normalizeTrend, type StatusTone } from "./utils";

const formatNumber = (value: number): string => value.toLocaleString("en-US");

const formatPercent = (value?: number): string => (value !== undefined ? `${value.toFixed(1)}%` : "—");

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
    <dt className="text-[11px] font-medium uppercase leading-4 tracking-wide text-slate-500 break-words">{label}</dt>
    <dd className="text-xl font-semibold leading-7 text-slate-900">{value}</dd>
  </div>
);

const TrendBars = ({ trend }: { trend: PracticeSummary["monthlyTrend"] }) => {
  const { heights, normalized } = normalizeTrend(trend);
  const trendSummary = `Trend values: ${normalized.map((value) => value.toLocaleString("en-US")).join(", ")}`;

  return (
    <div className="space-y-2" role="group" aria-label="6 month trend chart">
      <p className="text-sm font-semibold text-slate-800">Last 6 months</p>
      <p className="sr-only">{trendSummary}</p>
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

const PracticeSummaryCard = ({ practice, theme = "light", isLoading = false }: PracticeSummaryCardProps) => {
  const themeClasses = {
    light: "bg-white text-slate-900 border-slate-200",
    dark: "bg-slate-900 text-white border-slate-700",
  };
  const hoverBorderClass = theme === "dark" ? "hover:border-slate-600" : "hover:border-slate-300";
  const ringOffsetClass = theme === "dark" ? "focus-visible:ring-offset-slate-900" : "focus-visible:ring-offset-white";

  if (isLoading) {
    return (
      <article
        aria-label="Practice summary loading"
        className={`flex h-full flex-col gap-4 rounded-xl border ${themeClasses[theme]} p-5 shadow-sm transition duration-200 ${hoverBorderClass} hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 ${ringOffsetClass}`}
        tabIndex={0}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <div className="h-6 w-40 rounded-md bg-slate-200 animate-pulse" />
            <div className="h-4 w-28 rounded-md bg-slate-200 animate-pulse" />
          </div>
          <div className="h-7 w-28 rounded-full bg-slate-200 animate-pulse" />
        </div>

        <dl className="grid grid-cols-2 gap-5 md:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="h-6 w-16 rounded-md bg-slate-200 animate-pulse" />
          ))}
        </dl>

        <div className="space-y-2">
          <div className="h-4 w-24 rounded-md bg-slate-200 animate-pulse" />
          <div className="h-16 w-full rounded-md bg-slate-200 animate-pulse" />
        </div>

        <div className="space-y-2">
          <div className="h-4 w-28 rounded-md bg-slate-200 animate-pulse" />
          <ul className="space-y-2">
            <li className="h-4 w-3/4 rounded-md bg-slate-200 animate-pulse" />
            <li className="h-4 w-2/3 rounded-md bg-slate-200 animate-pulse" />
          </ul>
        </div>
      </article>
    );
  }

  const status = getStatusFromConversion(practice.conversionRate);
  const recommendations = getRecommendations(practice);

  return (
    <article
      aria-label={`Practice summary for ${practice.name}`}
      className={`flex h-full flex-col gap-4 rounded-xl border ${themeClasses[theme]} p-5 shadow-md transition transition-transform duration-150 ease-out will-change-transform ${hoverBorderClass} hover:shadow-xl hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 ${ringOffsetClass}`}
      tabIndex={0}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h2 className="text-xl font-semibold leading-tight text-slate-900 whitespace-nowrap overflow-hidden text-ellipsis">{practice.name}</h2>
          <p className="text-sm text-slate-600">
            {practice.city}, {practice.country}
          </p>
        </div>
        <StatusBadge status={status} />
      </div>

      <dl className="grid grid-cols-2 gap-5 md:grid-cols-4">
        <MetricItem label="New patients" value={formatNumber(practice.newPatientsThisMonth)} />
        <MetricItem label="Requests" value={formatNumber(practice.appointmentRequests)} />
        <MetricItem label="Conv. rate" value={formatPercent(practice.conversionRate)} />
        <MetricItem label="Show rate" value={formatPercent(practice.showRate)} />
      </dl>

      <TrendBars trend={practice.monthlyTrend} />

      <div className="space-y-2">
        <p className="text-sm font-semibold text-slate-900">Recommendations</p>
        <ul className="space-y-2 text-sm text-slate-700" role="list" aria-label="Recommendations">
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
