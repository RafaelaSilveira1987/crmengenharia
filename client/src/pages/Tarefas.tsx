import { TaskCard } from "@/components/TaskCard";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useState } from "react";

type TaskStatus = "pendente" | "andamento" | "finalizada";

interface Task {
  id: string;
  title: string;
  description: string;
  priority: "baixa" | "media" | "alta" | "urgente";
  status: TaskStatus;
  dueDate: string;
  assignee: string;
}

export default function Tarefas() {
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: "1",
      title: "Revisar especificações técnicas",
      description: "Análise detalhada dos requisitos do projeto de automação industrial",
      priority: "alta",
      status: "pendente",
      dueDate: "15/12/2024",
      assignee: "Ana Souza",
    },
    {
      id: "2",
      title: "Elaborar cronograma de execução",
      description: "Definir timeline e marcos do projeto de reforma elétrica",
      priority: "media",
      status: "pendente",
      dueDate: "18/12/2024",
      assignee: "Carlos Silva",
    },
    {
      id: "3",
      title: "Análise de viabilidade técnica",
      description: "Avaliar possibilidade de implementação do sistema fotovoltaico",
      priority: "urgente",
      status: "andamento",
      dueDate: "12/12/2024",
      assignee: "Pedro Costa",
    },
    {
      id: "4",
      title: "Solicitar orçamentos de materiais",
      description: "Cotação de cabos, disjuntores e painéis elétricos",
      priority: "media",
      status: "andamento",
      dueDate: "20/12/2024",
      assignee: "Mariana Lima",
    },
    {
      id: "5",
      title: "Inspeção final de obra",
      description: "Verificação de conformidade com normas de segurança",
      priority: "alta",
      status: "andamento",
      dueDate: "14/12/2024",
      assignee: "João Santos",
    },
    {
      id: "6",
      title: "Elaborar relatório técnico",
      description: "Documentação completa do projeto de CFTV implementado",
      priority: "baixa",
      status: "finalizada",
      dueDate: "10/12/2024",
      assignee: "Ana Souza",
    },
    {
      id: "7",
      title: "Treinamento da equipe",
      description: "Capacitação em novos equipamentos de automação",
      priority: "media",
      status: "finalizada",
      dueDate: "08/12/2024",
      assignee: "Carlos Silva",
    },
  ]);

  const [draggedTask, setDraggedTask] = useState<string | null>(null);

  const handleDragStart = (taskId: string) => {
    setDraggedTask(taskId);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (status: TaskStatus) => {
    if (draggedTask) {
      setTasks(tasks.map(task =>
        task.id === draggedTask ? { ...task, status } : task
      ));
      setDraggedTask(null);
    }
  };

  const columns: { status: TaskStatus; title: string; color: string }[] = [
    { status: "pendente", title: "Pendente", color: "border-gray-500" },
    { status: "andamento", title: "Em Andamento", color: "border-blue-500" },
    { status: "finalizada", title: "Finalizada", color: "border-green-500" },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-4xl font-bold" style={{ fontFamily: 'Plus Jakarta Sans, sans-serif' }} data-testid="text-tasks-title">
            Tarefas
          </h1>
          <p className="text-muted-foreground mt-2">Quadro Kanban para gerenciamento de tarefas</p>
        </div>
        <Button data-testid="button-new-task">
          <Plus className="h-4 w-4 mr-2" />
          Nova Tarefa
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {columns.map((column) => {
          const columnTasks = tasks.filter(task => task.status === column.status);
          return (
            <div
              key={column.status}
              className={`rounded-lg border-2 ${column.color} p-4 min-h-[600px]`}
              onDragOver={handleDragOver}
              onDrop={() => handleDrop(column.status)}
              data-testid={`column-${column.status}`}
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-lg">{column.title}</h2>
                <span className="text-sm text-muted-foreground bg-muted px-2 py-1 rounded-full">
                  {columnTasks.length}
                </span>
              </div>
              <div className="space-y-3">
                {columnTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    {...task}
                    onDragStart={() => handleDragStart(task.id)}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
