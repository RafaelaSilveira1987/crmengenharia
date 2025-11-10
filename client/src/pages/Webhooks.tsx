import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Webhook, Copy, Trash2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function Webhooks() {
  const webhooks = [
    {
      id: "1",
      name: "n8n - Novo Projeto",
      url: "https://n8n.example.com/webhook/novo-projeto",
      events: ["project.created"],
      active: true,
    },
    {
      id: "2",
      name: "n8n - Atualização de Tarefa",
      url: "https://n8n.example.com/webhook/tarefa-atualizada",
      events: ["task.updated", "task.completed"],
      active: true,
    },
    {
      id: "3",
      name: "n8n - Novo Cliente",
      url: "https://n8n.example.com/webhook/novo-cliente",
      events: ["client.created"],
      active: false,
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-4xl font-bold" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }} data-testid="text-webhooks-title">
            Webhooks
          </h1>
          <p className="text-muted-foreground mt-2">Integração com n8n e automações externas</p>
        </div>
        <Button data-testid="button-new-webhook">
          <Plus className="h-4 w-4 mr-2" />
          Novo Webhook
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Webhook className="h-5 w-5 text-primary" />
                Webhooks Configurados
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {webhooks.map((webhook) => (
                <Card key={webhook.id} className="hover-elevate" data-testid={`card-webhook-${webhook.id}`}>
                  <CardContent className="p-4 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-semibold">{webhook.name}</h3>
                      <Badge className={webhook.active ? "bg-green-500/10 text-green-700 dark:text-green-400" : "bg-gray-500/10 text-gray-700 dark:text-gray-400"}>
                        {webhook.active ? "Ativo" : "Inativo"}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Input
                        value={webhook.url}
                        readOnly
                        className="flex-1 text-xs"
                        data-testid={`input-webhook-url-${webhook.id}`}
                      />
                      <Button variant="outline" size="icon" data-testid={`button-copy-${webhook.id}`}>
                        <Copy className="h-3 w-3" />
                      </Button>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {webhook.events.map((event, i) => (
                        <Badge key={i} variant="secondary" className="text-xs">
                          {event}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex gap-2 pt-2">
                      <Button variant="outline" size="sm" className="flex-1" data-testid={`button-edit-webhook-${webhook.id}`}>
                        Editar
                      </Button>
                      <Button variant="outline" size="icon" data-testid={`button-delete-webhook-${webhook.id}`}>
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </CardContent>
          </Card>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>Eventos Disponíveis</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <Label className="text-sm font-semibold">Projetos</Label>
                <div className="mt-2 flex flex-wrap gap-2">
                  <Badge variant="outline">project.created</Badge>
                  <Badge variant="outline">project.updated</Badge>
                  <Badge variant="outline">project.deleted</Badge>
                  <Badge variant="outline">project.completed</Badge>
                </div>
              </div>
              <div>
                <Label className="text-sm font-semibold">Tarefas</Label>
                <div className="mt-2 flex flex-wrap gap-2">
                  <Badge variant="outline">task.created</Badge>
                  <Badge variant="outline">task.updated</Badge>
                  <Badge variant="outline">task.deleted</Badge>
                  <Badge variant="outline">task.completed</Badge>
                </div>
              </div>
              <div>
                <Label className="text-sm font-semibold">Clientes</Label>
                <div className="mt-2 flex flex-wrap gap-2">
                  <Badge variant="outline">client.created</Badge>
                  <Badge variant="outline">client.updated</Badge>
                  <Badge variant="outline">client.deleted</Badge>
                </div>
              </div>
              <div>
                <Label className="text-sm font-semibold">Agendamentos</Label>
                <div className="mt-2 flex flex-wrap gap-2">
                  <Badge variant="outline">schedule.created</Badge>
                  <Badge variant="outline">schedule.updated</Badge>
                  <Badge variant="outline">schedule.deleted</Badge>
                  <Badge variant="outline">schedule.completed</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="mt-4">
            <CardHeader>
              <CardTitle>Documentação</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-muted-foreground">
              <p>Os webhooks enviam notificações HTTP POST para URLs configuradas quando eventos ocorrem no sistema.</p>
              <p className="pt-2"><strong>Formato do Payload:</strong></p>
              <pre className="bg-muted p-3 rounded-md text-xs overflow-x-auto">
{`{
  "event": "project.created",
  "timestamp": "2024-12-10T10:30:00Z",
  "data": {
    "id": "uuid",
    "name": "Nome do Projeto",
    ...
  }
}`}
              </pre>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
