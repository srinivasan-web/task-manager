import { supabase } from "@/integrations/supabase/client";
import type { Tables, TablesInsert, TablesUpdate } from "@/integrations/supabase/types";

export type Task = Tables<"tasks">;
export type TaskInsert = TablesInsert<"tasks">;
export type TaskUpdate = TablesUpdate<"tasks">;

export interface TaskFilters {
  status?: string;
  priority?: string;
  search?: string;
  category?: string;
}

export const taskService = {
  async list(filters: TaskFilters = {}) {
    let query = supabase.from("tasks").select("*").order("created_at", { ascending: false });

    if (filters.status) query = query.eq("status", filters.status as Task["status"]);
    if (filters.priority) query = query.eq("priority", filters.priority as Task["priority"]);
    if (filters.category) query = query.eq("category", filters.category);
    if (filters.search) query = query.ilike("title", `%${filters.search}%`);

    const { data, error } = await query;
    if (error) throw error;
    return data;
  },

  async create(task: Omit<TaskInsert, "user_id">, userId: string) {
    const { data, error } = await supabase
      .from("tasks")
      .insert({ ...task, user_id: userId })
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async update(id: string, updates: TaskUpdate) {
    const { data, error } = await supabase
      .from("tasks")
      .update(updates)
      .eq("id", id)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async remove(id: string) {
    const { error } = await supabase.from("tasks").delete().eq("id", id);
    if (error) throw error;
  },

  async getStats() {
    const { data, error } = await supabase.from("tasks").select("status, priority, completed_at, created_at");
    if (error) throw error;

    const total = data.length;
    const done = data.filter((t) => t.status === "done").length;
    const inProgress = data.filter((t) => t.status === "in_progress").length;
    const todo = data.filter((t) => t.status === "todo").length;
    const urgent = data.filter((t) => t.priority === "urgent").length;

    // Completions per day (last 7 days)
    const now = new Date();
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const completionsPerDay: { date: string; count: number }[] = [];
    for (let i = 6; i >= 0; i--) {
      const day = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
      const dayStr = day.toISOString().split("T")[0];
      const count = data.filter((t) => t.completed_at && t.completed_at.startsWith(dayStr)).length;
      completionsPerDay.push({ date: dayStr, count });
    }

    return { total, done, inProgress, todo, urgent, completionsPerDay };
  },
};
