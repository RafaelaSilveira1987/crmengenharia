import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Calendar, MoreVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface TaskCardProps {
  id: string;
  title: string;
  description: string;
  priority: "baixa" | "media" | "alta" | "urgente";
  dueDate: string;
  assignee: string;
  onDragStart?: (e: React.DragEvent) => void;
  draggable?: boolean;
}

const priorityConfig = {
  baixa: { label: "Baixa", className: "bg-gray-500/10 text-gray-700 dark:text-gray-400" },
  media: { label: "Média", className: "bg-blue-500/10 text-blue-700 dark:text-blue-400" },
  alta: { label: "Alta", className: "bg-orange-500/10 text-orange-700 dark:text-orange-400" },
  urgente: { label: "Urgente", className: "bg-red-500/10 text-red-700 dark:text-red-400" },
};

export function TaskCard({
  id,
  title,
  description,
  priority,
  dueDate,
  assignee,
  onDragStart,
  draggable = true,
}: TaskCardProps) {
  const initials = assignee.split(' ').map(n => n[0]).join('').substring(0, 2);

  return (
    <Card
      className="cursor-grab active:cursor-grabbing hover-elevate"
      draggable={draggable}
      onDragStart={onDragStart}
      data-testid={`card-task-${id}`}
    >
      <CardContent className="p-4 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <h4 className="font-semibold text-sm flex-1" data-testid={`text-task-title-${id}`}>
            {title}
          </h4>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-6 w-6 -mr-1 -mt-1" data-testid={`button-task-menu-${id}`}>
                <MoreVertical className="h-3 w-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Editar</DropdownMenuItem>
              <DropdownMenuItem>Excluir</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <p className="text-xs text-muted-foreground line-clamp-2">{description}</p>
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <Badge className={`${priorityConfig[priority].className}`} data-testid={`badge-priority-${id}`}>
            {priorityConfig[priority].label}
          </Badge>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Calendar className="h-3 w-3" />
            <span>{dueDate}</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Avatar className="h-6 w-6">
            <AvatarFallback className="text-xs">{initials}</AvatarFallback>
          </Avatar>
          <span className="text-xs text-muted-foreground">{assignee}</span>
        </div>
      </CardContent>
    </Card>
  );
}
