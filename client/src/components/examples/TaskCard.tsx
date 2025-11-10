import { TaskCard } from '../TaskCard'

export default function TaskCardExample() {
  return (
    <div className="p-4 max-w-sm">
      <TaskCard
        id="1"
        title="Revisar especificações técnicas do projeto"
        description="Análise detalhada dos requisitos e validação com o cliente"
        priority="alta"
        dueDate="15/12/2024"
        assignee="Ana Souza"
        draggable={false}
      />
    </div>
  )
}
