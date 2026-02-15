import type { PracticeSummary } from "./types";

export type StatusTone = "high" | "risk" | "stable";

export const getStatusFromConversion = (conversionRate: number): { label: string; tone: StatusTone } => {
  if (conversionRate >= 20) return { label: "High Performer", tone: "high" };
  if (conversionRate < 10) return { label: "At Risk", tone: "risk" };
  return { label: "Stable", tone: "stable" };
};

export const normalizeTrend = (trend: PracticeSummary["monthlyTrend"]) => {
  const normalized = [...trend].slice(0, 6);
  while (normalized.length < 6) {
    normalized.push(0);
  }

  const maxValue = Math.max(...normalized);
  const heights =
    maxValue > 0
      ? normalized.map((value) => Math.max(6, (value / maxValue) * 48))
      : normalized.map(() => 8);

  return { normalized, heights, maxValue };
};

export const getRecommendations = (practice: PracticeSummary): string[] => {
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
