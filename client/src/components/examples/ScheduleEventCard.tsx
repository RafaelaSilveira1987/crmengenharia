import { ScheduleEventCard } from '../ScheduleEventCard'

export default function ScheduleEventCardExample() {
  return (
    <div className="p-4 max-w-md">
      <ScheduleEventCard
        id="1"
        title="Inspeção de Segurança - Fábrica Centro"
        date="20/12/2024"
        time="14:00"
        location="Rua Industrial, 500 - São Paulo/SP"
        engineer="Pedro Costa"
        type="inspecao"
      />
    </div>
  )
}
