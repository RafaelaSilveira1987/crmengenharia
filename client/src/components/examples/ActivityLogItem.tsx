import { ActivityLogItem } from '../ActivityLogItem'

export default function ActivityLogItemExample() {
  return (
    <div className="p-4 max-w-md">
      <ActivityLogItem
        id="1"
        user="Ana Souza"
        action="criou o projeto 'Sistema de Automação'"
        timestamp="Há 2 horas"
        type="create"
      />
      <ActivityLogItem
        id="2"
        user="Carlos Silva"
        action="concluiu a tarefa 'Análise de requisitos'"
        timestamp="Há 5 horas"
        type="complete"
      />
    </div>
  )
}
