import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { User, Bell, Shield, Database } from "lucide-react";

export default function Configuracoes() {
  return (
    <div className="p-6 space-y-6 max-w-4xl">
      <div>
        <h1 className="text-4xl font-bold" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }} data-testid="text-settings-title">
          Configurações
        </h1>
        <p className="text-muted-foreground mt-2">Gerencie as configurações do sistema</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5 text-primary" />
            Perfil do Usuário
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nome Completo</Label>
              <Input id="name" defaultValue="Engenheiro Admin" data-testid="input-name" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" defaultValue="admin@engenhocrm.com" data-testid="input-email" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Telefone</Label>
              <Input id="phone" defaultValue="+55 11 99999-9999" data-testid="input-phone" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="role">Função</Label>
              <Input id="role" defaultValue="Administrador" disabled data-testid="input-role" />
            </div>
          </div>
          <Button data-testid="button-save-profile">Salvar Alterações</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="h-5 w-5 text-primary" />
            Notificações
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Novos Projetos</Label>
              <p className="text-sm text-muted-foreground">Receber notificações quando novos projetos forem criados</p>
            </div>
            <Switch defaultChecked data-testid="switch-notify-projects" />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Tarefas Atribuídas</Label>
              <p className="text-sm text-muted-foreground">Notificar quando tarefas forem atribuídas a você</p>
            </div>
            <Switch defaultChecked data-testid="switch-notify-tasks" />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Agendamentos</Label>
              <p className="text-sm text-muted-foreground">Lembrete de agendamentos próximos</p>
            </div>
            <Switch defaultChecked data-testid="switch-notify-schedules" />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Webhooks</Label>
              <p className="text-sm text-muted-foreground">Notificar sobre atividades de webhooks</p>
            </div>
            <Switch data-testid="switch-notify-webhooks" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-primary" />
            Segurança
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="current-password">Senha Atual</Label>
            <Input id="current-password" type="password" data-testid="input-current-password" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="new-password">Nova Senha</Label>
            <Input id="new-password" type="password" data-testid="input-new-password" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="confirm-password">Confirmar Nova Senha</Label>
            <Input id="confirm-password" type="password" data-testid="input-confirm-password" />
          </div>
          <Button data-testid="button-change-password">Alterar Senha</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Database className="h-5 w-5 text-primary" />
            Integrações
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Google Calendar</Label>
              <p className="text-sm text-muted-foreground">Sincronizar agendamentos com Google Calendar</p>
            </div>
            <Button variant="outline" size="sm" data-testid="button-connect-google">
              Conectado
            </Button>
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>n8n</Label>
              <p className="text-sm text-muted-foreground">Automações e workflows integrados</p>
            </div>
            <Button variant="outline" size="sm" data-testid="button-configure-n8n">
              Configurar
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
