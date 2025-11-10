import { Card, CardContent } from "@/components/ui/card";
import { Calendar, MapPin, User, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface ScheduleEventCardProps {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  engineer: string;
  type: "inspecao" | "reuniao" | "execucao" | "outros";
}

const typeConfig = {
  inspecao: { label: "Inspeção", className: "bg-blue-500/10 text-blue-700 dark:text-blue-400" },
  reuniao: { label: "Reunião", className: "bg-purple-500/10 text-purple-700 dark:text-purple-400" },
  execucao: { label: "Execução", className: "bg-green-500/10 text-green-700 dark:text-green-400" },
  outros: { label: "Outros", className: "bg-gray-500/10 text-gray-700 dark:text-gray-400" },
};

export function ScheduleEventCard({
  id,
  title,
  date,
  time,
  location,
  engineer,
  type,
}: ScheduleEventCardProps) {
  return (
    <Card className="hover-elevate" data-testid={`card-event-${id}`}>
      <CardContent className="p-4 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <h4 className="font-semibold text-base flex-1" data-testid={`text-event-title-${id}`}>
            {title}
          </h4>
          <Badge className={typeConfig[type].className}>
            {typeConfig[type].label}
          </Badge>
        </div>
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">{date}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">{time}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">{location}</span>
          </div>
          <div className="flex items-center gap-2">
            <User className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">{engineer}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
