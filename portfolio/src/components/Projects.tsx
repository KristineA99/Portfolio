import type { Project } from '../data/portfolioData'
import ProjectCard from './ProjectCard'

type ProjectsProps = {
  items: Project[]
}

function Projects({ items }: ProjectsProps) {
  return (
    <section className="section" id="prosjekter">
      <h2>Prosjekter</h2>
      <div className="project-grid">
        {items.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  )
}

export default Projects