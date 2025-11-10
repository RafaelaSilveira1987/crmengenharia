import { DashboardMetricCard } from "@/components/DashboardMetricCard";
import { ActivityLogItem } from "@/components/ActivityLogItem";
import { ScheduleEventCard } from "@/components/ScheduleEventCard";
import { FolderKanban, CheckSquare, Calendar, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";

export default function Dashboard() {
  const { data: stats } = useQuery({
    queryKey: ["/api/dashboard/stats"],
  });

  const { data: schedules = [] } = useQuery({
    queryKey: ["/api/schedules"],
  });

  const { data: activityLogs = [] } = useQuery({
    queryKey: ["/api/activity-logs"],
  });

  const { data: users = [] } = useQuery({
    queryKey: ["/api/users"],
  });

  const metrics = [
    { title: "Projetos Ativos", value: stats?.activeProjects || 0, icon: FolderKanban, testId: "metric-projects" },
    { title: "Tarefas Pendentes", value: stats?.pendingTasks || 0, icon: CheckSquare, testId: "metric-tasks" },
    { title: "Agendamentos Hoje", value: stats?.todaySchedules || 0, icon: Calendar, testId: "metric-schedules" },
    { title: "Clientes Ativos", value: stats?.activeClients || 0, icon: Users, testId: "metric-clients" },
  ];

  const upcomingEvents = schedules.slice(0, 3);

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 60) return `Há ${diffMins} minuto${diffMins !== 1 ? 's' : ''}`;
    if (diffHours < 24) return `Há ${diffHours} hora${diffHours !== 1 ? 's' : ''}`;
    return `Há ${diffDays} dia${diffDays !== 1 ? 's' : ''}`;
  };

  const getActivityType = (action: string): "create" | "update" | "delete" | "complete" => {
    if (action.includes("criou")) return "create";
    if (action.includes("concluiu")) return "complete";
    if (action.includes("removeu") || action.includes("deletou")) return "delete";
    return "update";
  };

  const getUserName = (userId: string) => {
    const user = users.find(u => u.id === userId);
    return user?.name || "Usuário";
  };

  const activities = activityLogs.slice(0, 5).map((log: any) => ({
    id: log.id,
    user: getUserName(log.userId),
    action: log.action,
    timestamp: formatTimestamp(log.timestamp),
    type: getActivityType(log.action),
  }));

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-4xl font-bold" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }} data-testid="text-dashboard-title">
          Dashboard
        </h1>
        <p className="text-muted-foreground mt-2">Visão geral dos seus projetos e atividades</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric) => (
          <DashboardMetricCard key={metric.testId} {...metric} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 gap-2 flex-wrap">
              <CardTitle>Próximos Agendamentos</CardTitle>
              <Button variant="outline" size="sm" data-testid="button-view-all-schedules">
                Ver Todos
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {upcomingEvents.map((event) => (
                <ScheduleEventCard key={event.id} {...event} />
              ))}
            </CardContent>
          </Card>
        </div>

        <div>
          <Card>
            <CardHeader>
              <CardTitle>Atividades Recentes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-1">
                {activities.map((activity) => (
                  <ActivityLogItem key={activity.id} {...activity} />
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
