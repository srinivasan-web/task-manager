import { StatsOverview } from "@/components/StatsOverview";

export default function AnalyticsPage() {
  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h1 className="text-2xl font-bold">Analytics</h1>
        <p className="text-muted-foreground text-sm">Track your productivity trends</p>
      </div>
      <StatsOverview />
    </div>
  );
}
