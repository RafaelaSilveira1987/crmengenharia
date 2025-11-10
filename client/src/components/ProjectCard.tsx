import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, User, MoreVertical } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface ProjectCardProps {
  id: string;
  name: string;
  description: string;
  client: string;
  engineer: string;
  status: "ativo" | "pausado" | "concluido" | "atrasado";
  deadline: string;
}

const statusConfig = {
  ativo: { label: "Ativo", className: "bg-green-500/10 text-green-700 dark:text-green-400" },
  pausado: { label: "Pausado", className: "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400" },
  concluido: { label: "Concluído", className: "bg-blue-500/10 text-blue-700 dark:text-blue-400" },
  atrasado: { label: "Atrasado", className: "bg-red-500/10 text-red-700 dark:text-red-400" },
};

export function ProjectCard({
  id,
  name,
  description,
  client,
  engineer,
  status,
  deadline,
}: ProjectCardProps) {
  return (
    <Card className="hover-elevate" data-testid={`card-project-${id}`}>
      <CardHeader className="flex flex-row items-start justify-between space-y-0 gap-2">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-xl truncate" data-testid={`text-project-name-${id}`}>
            {name}
          </h3>
          <Badge className={`mt-2 ${statusConfig[status].className}`} data-testid={`badge-status-${id}`}>
            {statusConfig[status].label}
          </Badge>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" data-testid={`button-menu-${id}`}>
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem data-testid={`button-edit-${id}`}>Editar</DropdownMenuItem>
            <DropdownMenuItem data-testid={`button-delete-${id}`}>Excluir</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm text-muted-foreground line-clamp-2">{description}</p>
        <div className="flex flex-col gap-2 text-sm">
          <div className="flex items-center gap-2">
            <User className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">Cliente:</span>
            <span className="font-medium">{client}</span>
          </div>
          <div className="flex items-center gap-2">
            <User className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">Engenheiro:</span>
            <span className="font-medium">{engineer}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">Prazo:</span>
            <span className="font-medium">{deadline}</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex gap-2 flex-wrap">
        <Button variant="outline" size="sm" data-testid={`button-view-${id}`}>
          Ver Detalhes
        </Button>
        <Button variant="secondary" size="sm" data-testid={`button-tasks-${id}`}>
          Tarefas
        </Button>
      </CardFooter>
    </Card>
  );
}
