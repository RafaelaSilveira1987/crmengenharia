import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface ActivityLogItemProps {
  id: string;
  user: string;
  action: string;
  timestamp: string;
  type: "create" | "update" | "delete" | "complete";
}

const typeConfig = {
  create: { color: "bg-green-500" },
  update: { color: "bg-blue-500" },
  delete: { color: "bg-red-500" },
  complete: { color: "bg-purple-500" },
};

export function ActivityLogItem({
  id,
  user,
  action,
  timestamp,
  type,
}: ActivityLogItemProps) {
  const initials = user.split(' ').map(n => n[0]).join('').substring(0, 2);

  return (
    <div className="flex gap-3 relative" data-testid={`activity-log-${id}`}>
      <div className="flex flex-col items-center">
        <Avatar className="h-8 w-8">
          <AvatarFallback className="text-xs">{initials}</AvatarFallback>
        </Avatar>
        <div className="w-px h-full bg-border mt-2" />
      </div>
      <div className="flex-1 pb-6">
        <div className="flex items-start justify-between gap-2">
          <p className="text-sm">
            <span className="font-medium">{user}</span>
            <span className="text-muted-foreground"> {action}</span>
          </p>
          <span className="text-xs text-muted-foreground whitespace-nowrap">{timestamp}</span>
        </div>
        <div className={`mt-1 h-1 w-12 rounded-full ${typeConfig[type].color}`} />
      </div>
    </div>
  );
}
