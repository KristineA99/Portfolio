import type { Project } from '../data/portfolioData'

type ProjectCardProps = {
  project: Project
}

function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="project-card">
      <div className="project-text">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
      </div>
      {project.image ? (
        <img className="project-image" src={project.image} alt={project.title} />
      ) : (
        <div className="project-image placeholder" />
      )}
    </article>
  )
}

export default ProjectCard