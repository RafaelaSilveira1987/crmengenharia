import { ProjectCard } from "@/components/ProjectCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search } from "lucide-react";
import { useState } from "react";

export default function Projetos() {
  const [searchQuery, setSearchQuery] = useState("");

  const projects = [
    {
      id: "1",
      name: "Sistema de Automação Industrial",
      description: "Desenvolvimento de sistema automatizado para controle de processo produtivo com integração IoT",
      client: "Indústria ABC Ltda",
      engineer: "Carlos Silva",
      status: "ativo" as const,
      deadline: "30/12/2024",
    },
    {
      id: "2",
      name: "Reforma Elétrica Comercial",
      description: "Adequação completa do sistema elétrico conforme novas normas de segurança",
      client: "Shopping Center XYZ",
      engineer: "Ana Souza",
      status: "ativo" as const,
      deadline: "15/01/2025",
    },
    {
      id: "3",
      name: "Instalação de Painéis Solares",
      description: "Projeto de energia renovável com capacidade de 100kW para indústria",
      client: "EcoTech Industries",
      engineer: "Pedro Costa",
      status: "atrasado" as const,
      deadline: "10/12/2024",
    },
    {
      id: "4",
      name: "Modernização de Elevadores",
      description: "Substituição e modernização de 6 elevadores em edifício comercial",
      client: "Edifício Business Tower",
      engineer: "Mariana Lima",
      status: "pausado" as const,
      deadline: "28/02/2025",
    },
    {
      id: "5",
      name: "Sistema de Segurança Predial",
      description: "Implementação de CFTV, controle de acesso e alarmes integrados",
      client: "Condomínio Residencial Verde",
      engineer: "João Santos",
      status: "concluido" as const,
      deadline: "05/12/2024",
    },
    {
      id: "6",
      name: "Rede de Fibra Óptica",
      description: "Infraestrutura de rede para campus universitário com 15 prédios",
      client: "Universidade Tecnológica",
      engineer: "Carlos Silva",
      status: "ativo" as const,
      deadline: "20/03/2025",
    },
  ];

  const filteredProjects = projects.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.client.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-4xl font-bold" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }} data-testid="text-projects-title">
            Projetos
          </h1>
          <p className="text-muted-foreground mt-2">Gerencie todos os seus projetos de engenharia</p>
        </div>
        <Button data-testid="button-new-project">
          <Plus className="h-4 w-4 mr-2" />
          Novo Projeto
        </Button>
      </div>

      <div className="flex items-center gap-2">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Buscar projetos..."
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            data-testid="input-search-projects"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">Nenhum projeto encontrado</p>
        </div>
      )}
    </div>
  );
}
