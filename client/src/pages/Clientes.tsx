import { ClientCard } from "@/components/ClientCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search } from "lucide-react";
import { useState } from "react";

export default function Clientes() {
  const [searchQuery, setSearchQuery] = useState("");

  const clients = [
    {
      id: "1",
      name: "João Pereira",
      company: "Indústria ABC Ltda",
      email: "joao@industriaabc.com",
      phone: "+55 11 98765-4321",
      projectsCount: 3,
    },
    {
      id: "2",
      name: "Maria Santos",
      company: "Shopping Center XYZ",
      email: "maria@shoppingxyz.com",
      phone: "+55 11 97654-3210",
      projectsCount: 1,
    },
    {
      id: "3",
      name: "Roberto Lima",
      company: "EcoTech Industries",
      email: "roberto@ecotech.com",
      phone: "+55 11 96543-2109",
      projectsCount: 2,
    },
    {
      id: "4",
      name: "Carla Mendes",
      company: "Edifício Business Tower",
      email: "carla@businesstower.com",
      phone: "+55 11 95432-1098",
      projectsCount: 1,
    },
    {
      id: "5",
      name: "Fernando Costa",
      company: "Condomínio Residencial Verde",
      email: "fernando@condominioverde.com",
      phone: "+55 11 94321-0987",
      projectsCount: 1,
    },
    {
      id: "6",
      name: "Paula Oliveira",
      company: "Universidade Tecnológica",
      email: "paula@unitec.edu",
      phone: "+55 11 93210-9876",
      projectsCount: 2,
    },
    {
      id: "7",
      name: "Ricardo Alves",
      company: "Tech Solutions Ltda",
      email: "ricardo@techsolutions.com",
      phone: "+55 11 92109-8765",
      projectsCount: 4,
    },
    {
      id: "8",
      name: "Juliana Rocha",
      company: "Construtora Moderna S.A.",
      email: "juliana@construtora.com",
      phone: "+55 11 91098-7654",
      projectsCount: 5,
    },
  ];

  const filteredClients = clients.filter(c =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.company.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-4xl font-bold" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }} data-testid="text-clients-title">
            Clientes
          </h1>
          <p className="text-muted-foreground mt-2">Gerencie seu relacionamento com clientes</p>
        </div>
        <Button data-testid="button-new-client">
          <Plus className="h-4 w-4 mr-2" />
          Novo Cliente
        </Button>
      </div>

      <div className="flex items-center gap-2">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Buscar clientes..."
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            data-testid="input-search-clients"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredClients.map((client) => (
          <ClientCard key={client.id} {...client} />
        ))}
      </div>

      {filteredClients.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">Nenhum cliente encontrado</p>
        </div>
      )}
    </div>
  );
}
