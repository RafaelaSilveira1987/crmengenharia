import { DashboardMetricCard } from '../DashboardMetricCard'
import { FolderKanban } from 'lucide-react'

export default function DashboardMetricCardExample() {
  return (
    <div className="p-4 max-w-sm">
      <DashboardMetricCard
        title="Projetos Ativos"
        value={12}
        icon={FolderKanban}
        trend={{ value: 8, isPositive: true }}
        testId="metric-projects"
      />
    </div>
  )
}
