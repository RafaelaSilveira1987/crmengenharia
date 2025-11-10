import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Phone, Building2, MoreVertical } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface ClientCardProps {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  projectsCount: number;
}

export function ClientCard({
  id,
  name,
  company,
  email,
  phone,
  projectsCount,
}: ClientCardProps) {
  return (
    <Card className="hover-elevate" data-testid={`card-client-${id}`}>
      <CardHeader className="flex flex-row items-start justify-between space-y-0 gap-2">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-xl truncate" data-testid={`text-client-name-${id}`}>
            {name}
          </h3>
          <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
            <Building2 className="h-3 w-3" />
            {company}
          </p>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" data-testid={`button-client-menu-${id}`}>
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>Editar</DropdownMenuItem>
            <DropdownMenuItem>Excluir</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="flex items-center gap-2 text-sm">
          <Mail className="h-4 w-4 text-muted-foreground" />
          <span className="text-muted-foreground truncate">{email}</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Phone className="h-4 w-4 text-muted-foreground" />
          <span className="text-muted-foreground">{phone}</span>
        </div>
        <div className="pt-2 border-t">
          <p className="text-sm">
            <span className="font-semibold text-primary">{projectsCount}</span>
            <span className="text-muted-foreground"> projeto{projectsCount !== 1 ? 's' : ''} ativo{projectsCount !== 1 ? 's' : ''}</span>
          </p>
        </div>
      </CardContent>
      <CardFooter className="flex gap-2 flex-wrap">
        <Button variant="outline" size="sm" data-testid={`button-view-client-${id}`}>
          Ver Perfil
        </Button>
        <Button variant="secondary" size="sm" data-testid={`button-client-projects-${id}`}>
          Projetos
        </Button>
      </CardFooter>
    </Card>
  );
}
