import { useQuery } from "@tanstack/react-query";
import { activityService } from "@/services/activityService";

export function useActivityLog(limit = 20) {
  return useQuery({
    queryKey: ["activity-logs", limit],
    queryFn: () => activityService.getRecent(limit),
  });
}
