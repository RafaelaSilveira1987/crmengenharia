# EngenhoCRM - Sistema de Gestão para Engenheiros

## Visão Geral
EngenhoCRM é um SaaS completo voltado para engenheiros gerenciarem projetos, tarefas, clientes e agendamentos, com integração nativa ao n8n e Google Calendar.

## Tecnologias Utilizadas
- **Frontend**: React + Wouter + Tailwind CSS + Shadcn UI
- **Backend**: Node.js + Express + TypeScript
- **Banco de Dados**: PostgreSQL (Neon)
- **Autenticação**: JWT (JSON Web Tokens)
- **Integrações**: Google Calendar, n8n (webhooks)

## Estrutura do Projeto

### Banco de Dados
- **users**: Usuários do sistema (Admin e Engenheiro)
- **clients**: Cadastro de clientes
- **projects**: Projetos vinculados a clientes e engenheiros
- **tasks**: Tarefas com suporte a Kanban (pendente/andamento/finalizada)
- **schedules**: Agendamentos com sincronização Google Calendar
- **webhooks**: Configuração de webhooks para integração n8n
- **activity_logs**: Logs de todas as atividades do sistema

### Módulos Principais

#### 1. Dashboard
- Métricas: Projetos ativos, Tarefas pendentes, Agendamentos hoje, Clientes ativos
- Próximos agendamentos
- Log de atividades recentes

#### 2. CRM de Clientes
- Cadastro completo (nome, empresa, email, telefone)
- Vínculo com projetos
- Busca e filtros

#### 3. Projetos
- Nome, descrição, cliente, engenheiro responsável
- Status (ativo, pausado, concluído, atrasado)
- Prazo de entrega

#### 4. Tarefas (Kanban)
- Descrição técnica
- Prioridade (baixa, média, alta, urgente)
- Status drag-and-drop (pendente → andamento → finalizada)
- Datas e responsável

#### 5. Agendamentos
- Calendário de execuções
- Local, data, hora, tipo (inspeção, reunião, execução, outros)
- Sincronização automática com Google Calendar

#### 6. Webhooks (n8n)
- Configuração de webhooks
- Eventos disponíveis: project.*, task.*, client.*, schedule.*
- Endpoint de recebimento: `/api/webhooks/n8n/receive`

#### 7. Configurações
- Perfil do usuário
- Notificações
- Segurança (alteração de senha)
- Integrações (Google Calendar, n8n)

## API REST

### Autenticação
- `POST /api/auth/register` - Registrar novo usuário
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Dados do usuário autenticado

### Clientes
- `GET /api/clients` - Listar clientes (suporta ?search=)
- `GET /api/clients/:id` - Buscar cliente
- `POST /api/clients` - Criar cliente
- `PUT /api/clients/:id` - Atualizar cliente
- `DELETE /api/clients/:id` - Deletar cliente

### Projetos
- `GET /api/projects` - Listar projetos (suporta ?search=)
- `GET /api/projects/:id` - Buscar projeto
- `POST /api/projects` - Criar projeto
- `PUT /api/projects/:id` - Atualizar projeto
- `DELETE /api/projects/:id` - Deletar projeto

### Tarefas
- `GET /api/tasks` - Listar tarefas (suporta ?status=, ?projectId=, ?assigneeId=)
- `GET /api/tasks/:id` - Buscar tarefa
- `POST /api/tasks` - Criar tarefa
- `PUT /api/tasks/:id` - Atualizar tarefa (inclui mudança de status Kanban)
- `DELETE /api/tasks/:id` - Deletar tarefa

### Agendamentos
- `GET /api/schedules` - Listar agendamentos (suporta ?date=, ?engineerId=)
- `GET /api/schedules/:id` - Buscar agendamento
- `POST /api/schedules` - Criar agendamento (cria evento no Google Calendar)
- `PUT /api/schedules/:id` - Atualizar agendamento (atualiza Google Calendar)
- `DELETE /api/schedules/:id` - Deletar agendamento (remove do Google Calendar)

### Webhooks (Admin apenas)
- `GET /api/webhooks` - Listar webhooks
- `GET /api/webhooks/:id` - Buscar webhook
- `POST /api/webhooks` - Criar webhook
- `PUT /api/webhooks/:id` - Atualizar webhook
- `DELETE /api/webhooks/:id` - Deletar webhook
- `POST /api/webhooks/n8n/receive` - Endpoint para receber dados do n8n

### Outros
- `GET /api/activity-logs` - Logs de atividades (suporta ?limit=, ?userId=)
- `GET /api/dashboard/stats` - Estatísticas do dashboard
- `GET /api/users` - Listar usuários

## Autenticação JWT

Todas as rotas (exceto /auth/register e /auth/login) requerem autenticação via JWT.

**Formato do header:**
```
Authorization: Bearer <token>
```

## Webhooks n8n

### Eventos Disparados
- `project.created`, `project.updated`, `project.deleted`
- `task.created`, `task.updated`, `task.completed`, `task.deleted`
- `client.created`, `client.updated`, `client.deleted`
- `schedule.created`, `schedule.updated`, `schedule.deleted`

### Formato do Payload
```json
{
  "event": "project.created",
  "timestamp": "2024-12-10T10:30:00Z",
  "data": {
    "id": "uuid",
    "name": "Nome do Projeto",
    ...
  }
}
```

## Integração Google Calendar

A integração com Google Calendar está configurada através do connector do Replit.

Para sincronizar agendamentos:
1. Criar/atualizar/deletar agendamentos automaticamente cria/atualiza/deleta eventos no Google Calendar
2. O `googleCalendarEventId` é armazenado no banco para manter sincronização

## Usuários Padrão (Seed)

Execute `npm run seed` para criar usuários de teste:

- **Admin**: username: `admin`, password: `admin123`
- **Engenheiro**: username: `engenheiro`, password: `eng123`

## Scripts Disponíveis

```bash
npm run dev          # Inicia aplicação (frontend + backend)
npm run db:push      # Sincroniza schema com banco de dados
npm run seed         # Cria usuários de teste
```

## Próximos Passos (Fase 2)
- Sistema de planos pagos
- Notificações em tempo real via WebSocket
- Relatórios avançados (PDF, Excel, CSV)
- Sistema de anexos em projetos/tarefas
- Workflows n8n pré-configurados
