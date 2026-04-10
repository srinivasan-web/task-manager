import { StatsOverview } from "@/components/StatsOverview";
import { ActivityFeed } from "@/components/ActivityFeed";
import { CreateTaskDialog } from "@/components/CreateTaskDialog";

export default function DashboardPage() {
  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground text-sm">Your productivity at a glance</p>
        </div>
        <CreateTaskDialog />
      </div>

      <StatsOverview />

      <div className="grid lg:grid-cols-2 gap-6">
        <ActivityFeed />
      </div>
    </div>
  );
}
