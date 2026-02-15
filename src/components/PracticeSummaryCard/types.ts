export type PracticeSummary = {
  id: string;
  name: string;
  city: string;
  country: string;
  newPatientsThisMonth: number;
  appointmentRequests: number;
  conversionRate: number; // e.g., 18.5
  monthlyTrend: number[]; // length 6
  showRate?: number; // optional extra metric (%), used as the "one additional metric"
};

export type PracticeSummaryCardProps = {
  practice: PracticeSummary;
  theme?: "light" | "dark";
  isLoading?: boolean;
};
