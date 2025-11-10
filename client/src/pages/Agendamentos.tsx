import { ScheduleEventCard } from "@/components/ScheduleEventCard";
import { Button } from "@/components/ui/button";
import { Plus, Calendar as CalendarIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Agendamentos() {
  const events = [
    {
      id: "1",
      title: "Inspeção de Segurança - Fábrica Centro",
      date: "20/12/2024",
      time: "14:00",
      location: "Rua Industrial, 500 - São Paulo/SP",
      engineer: "Pedro Costa",
      type: "inspecao" as const,
    },
    {
      id: "2",
      title: "Reunião com Cliente - Tech Solutions",
      date: "21/12/2024",
      time: "10:00",
      location: "Online - Microsoft Teams",
      engineer: "Ana Souza",
      type: "reuniao" as const,
    },
    {
      id: "3",
      title: "Execução - Sistema Elétrico Predial",
      date: "22/12/2024",
      time: "08:00",
      location: "Av. Paulista, 1000 - São Paulo/SP",
      engineer: "Carlos Silva",
      type: "execucao" as const,
    },
    {
      id: "4",
      title: "Vistoria Técnica - Painéis Solares",
      date: "23/12/2024",
      time: "09:00",
      location: "Rua Verde, 250 - Campinas/SP",
      engineer: "Mariana Lima",
      type: "inspecao" as const,
    },
    {
      id: "5",
      title: "Reunião de Alinhamento - Projeto Automação",
      date: "23/12/2024",
      time: "15:00",
      location: "Escritório - Sala 301",
      engineer: "João Santos",
      type: "reuniao" as const,
    },
    {
      id: "6",
      title: "Instalação de Equipamentos",
      date: "26/12/2024",
      time: "07:00",
      location: "Fábrica Industrial Park - Guarulhos/SP",
      engineer: "Pedro Costa",
      type: "execucao" as const,
    },
    {
      id: "7",
      title: "Manutenção Preventiva - Elevadores",
      date: "27/12/2024",
      time: "10:00",
      location: "Edifício Business Tower - São Paulo/SP",
      engineer: "Carlos Silva",
      type: "outros" as const,
    },
    {
      id: "8",
      title: "Apresentação de Proposta",
      date: "28/12/2024",
      time: "14:00",
      location: "Universidade Tecnológica - Auditório",
      engineer: "Ana Souza",
      type: "reuniao" as const,
    },
  ];

  const eventsByDate = events.reduce((acc, event) => {
    if (!acc[event.date]) {
      acc[event.date] = [];
    }
    acc[event.date].push(event);
    return acc;
  }, {} as Record<string, typeof events>);

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-4xl font-bold" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }} data-testid="text-schedules-title">
            Agendamentos
          </h1>
          <p className="text-muted-foreground mt-2">Calendário de execuções e compromissos</p>
        </div>
        <Button data-testid="button-new-schedule">
          <Plus className="h-4 w-4 mr-2" />
          Novo Agendamento
        </Button>
      </div>

      <div className="space-y-6">
        {Object.entries(eventsByDate).map(([date, dateEvents]) => (
          <Card key={date}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CalendarIcon className="h-5 w-5 text-primary" />
                {date}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {dateEvents.map((event) => (
                  <ScheduleEventCard key={event.id} {...event} />
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
