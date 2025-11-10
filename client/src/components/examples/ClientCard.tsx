import { ClientCard } from '../ClientCard'

export default function ClientCardExample() {
  return (
    <div className="p-4 max-w-md">
      <ClientCard
        id="1"
        name="João Pereira"
        company="Tech Solutions Ltda"
        email="joao@techsolutions.com"
        phone="+55 11 98765-4321"
        projectsCount={3}
      />
    </div>
  )
}
