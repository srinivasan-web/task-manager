import { useState } from "react";
import { useTasks } from "@/hooks/useTasks";
import { TaskCard } from "@/components/TaskCard";
import { TaskFiltersBar } from "@/components/TaskFiltersBar";
import { CreateTaskDialog } from "@/components/CreateTaskDialog";
import type { TaskFilters } from "@/services/taskService";
import { Skeleton } from "@/components/ui/skeleton";

export default function TasksPage() {
  const [filters, setFilters] = useState<TaskFilters>({});
  const { data: tasks, isLoading } = useTasks(filters);

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Tasks</h1>
          <p className="text-muted-foreground text-sm">{tasks?.length ?? 0} tasks</p>
        </div>
        <CreateTaskDialog />
      </div>

      <TaskFiltersBar filters={filters} onChange={setFilters} />

      <div className="space-y-3">
        {isLoading ? (
          Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-24 rounded-lg" />)
        ) : !tasks?.length ? (
          <div className="text-center py-16 text-muted-foreground">
            <p className="text-lg font-medium">No tasks found</p>
            <p className="text-sm mt-1">Create your first task to get started</p>
          </div>
        ) : (
          tasks.map((task) => <TaskCard key={task.id} task={task} />)
        )}
      </div>
    </div>
  );
}
