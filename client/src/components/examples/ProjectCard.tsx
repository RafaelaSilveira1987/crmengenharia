import { ProjectCard } from '../ProjectCard'

export default function ProjectCardExample() {
  return (
    <div className="p-4 max-w-md">
      <ProjectCard
        id="1"
        name="Sistema de Automação Industrial"
        description="Desenvolvimento de sistema automatizado para controle de processo produtivo"
        client="Indústria ABC Ltda"
        engineer="Carlos Silva"
        status="ativo"
        deadline="30/12/2024"
      />
    </div>
  )
}
