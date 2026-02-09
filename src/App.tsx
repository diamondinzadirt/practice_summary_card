import { PracticeSummaryCard } from "./components/PracticeSummaryCard";
import type { PracticeSummary } from "./components/PracticeSummaryCard/types";

const App = () => {
  const practices: PracticeSummary[] = [
    {
      id: "p1",
      name: "Bright Smiles Dental",
      city: "Austin",
      country: "USA",
      newPatientsThisMonth: 68,
      appointmentRequests: 210,
      conversionRate: 24.3,
      monthlyTrend: [18, 21, 24, 23, 25, 24],
      showRate: 92,
    },
    {
      id: "p2",
      name: "Harborview Clinic",
      city: "Seattle",
      country: "USA",
      newPatientsThisMonth: 19,
      appointmentRequests: 185,
      conversionRate: 7.8,
      monthlyTrend: [12, 11, 9, 8, 7, 6],
      showRate: 68,
    },
    {
      id: "p3",
      name: "Central Dental Care",
      city: "Toronto",
      country: "Canada",
      newPatientsThisMonth: 42,
      appointmentRequests: 260,
      conversionRate: 14.6,
      monthlyTrend: [15, 14, 16, 15, 14, 14],
      showRate: 81,
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="w-full pt-8 mb-8 flex justify-center">
        <img
          src="/dentistfind_logo.png"
          alt="DentistFind logo"
          className="h-12 w-auto sm:h-14 md:h-16"
        />
      </header>
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 pb-10 sm:px-6 lg:px-8">
        <header className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Practice Summary</h1>
          <p className="text-base text-muted-foreground sm:text-lg">
            Preview of practice performance cards based on the provided data model.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {practices.map((practice) => (
            <PracticeSummaryCard key={practice.id} practice={practice} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;
