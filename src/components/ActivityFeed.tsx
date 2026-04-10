import { useActivityLog } from "@/hooks/useActivityLog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { formatDistanceToNow } from "date-fns";
import { Activity } from "lucide-react";

const actionIcons: Record<string, string> = {
  created: "🆕",
  updated: "✏️",
  deleted: "🗑️",
};

export function ActivityFeed() {
  const { data: logs, isLoading } = useActivityLog();

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
          <Activity className="h-4 w-4" /> Recent Activity
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[300px]">
          {isLoading ? (
            <p className="text-sm text-muted-foreground">Loading...</p>
          ) : !logs?.length ? (
            <p className="text-sm text-muted-foreground">No activity yet</p>
          ) : (
            <div className="space-y-3">
              {logs.map((log) => (
                <div
                  key={log.id}
                  className="flex items-start gap-3 text-sm animate-slide-in"
                >
                  <span className="text-base">
                    {actionIcons[log.action] || "📌"}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-foreground">
                      <span className="font-medium capitalize">
                        {log.action}
                      </span>{" "}
                      {log.entity_type}
                      {(log.details as { title?: string })?.title && (
                        <span className="text-muted-foreground">
                          {" "}
                          — {(log.details as { title?: string }).title}
                        </span>
                      )}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {formatDistanceToNow(new Date(log.created_at), {
                        addSuffix: true,
                      })}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
