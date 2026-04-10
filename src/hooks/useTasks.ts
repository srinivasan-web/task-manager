import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { taskService, type TaskFilters, type TaskInsert, type TaskUpdate } from "@/services/taskService";
import { activityService } from "@/services/activityService";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";

export function useTasks(filters: TaskFilters = {}) {
  return useQuery({
    queryKey: ["tasks", filters],
    queryFn: () => taskService.list(filters),
  });
}

export function useTaskStats() {
  return useQuery({
    queryKey: ["task-stats"],
    queryFn: () => taskService.getStats(),
  });
}

export function useCreateTask() {
  const qc = useQueryClient();
  const { user } = useAuth();
  const { toast } = useToast();

  return useMutation({
    mutationFn: (task: Omit<TaskInsert, "user_id">) => taskService.create(task, user!.id),
    onSuccess: (data) => {
      qc.invalidateQueries({ queryKey: ["tasks"] });
      qc.invalidateQueries({ queryKey: ["task-stats"] });
      activityService.log(user!.id, "created", "task", data.id, { title: data.title });
      toast({ title: "Task created" });
    },
    onError: () => toast({ title: "Failed to create task", variant: "destructive" }),
  });
}

export function useUpdateTask() {
  const qc = useQueryClient();
  const { user } = useAuth();
  const { toast } = useToast();

  return useMutation({
    mutationFn: ({ id, updates }: { id: string; updates: TaskUpdate }) => taskService.update(id, updates),
    onSuccess: (data) => {
      qc.invalidateQueries({ queryKey: ["tasks"] });
      qc.invalidateQueries({ queryKey: ["task-stats"] });
      activityService.log(user!.id, "updated", "task", data.id, { title: data.title });
    },
    onError: () => toast({ title: "Failed to update task", variant: "destructive" }),
  });
}

export function useDeleteTask() {
  const qc = useQueryClient();
  const { user } = useAuth();
  const { toast } = useToast();

  return useMutation({
    mutationFn: (id: string) => taskService.remove(id),
    onSuccess: (_data, id) => {
      qc.invalidateQueries({ queryKey: ["tasks"] });
      qc.invalidateQueries({ queryKey: ["task-stats"] });
      activityService.log(user!.id, "deleted", "task", id);
      toast({ title: "Task deleted" });
    },
    onError: () => toast({ title: "Failed to delete task", variant: "destructive" }),
  });
}
