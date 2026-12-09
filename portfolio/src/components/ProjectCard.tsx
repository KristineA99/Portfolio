import { Link } from 'react-router-dom'
import type { Project } from '../data/portfolioData'
import ComingSoonImage from './ComingSoonImage'

type ProjectCardProps = {
  project: Project
}

function ProjectCard({ project }: ProjectCardProps) {
  return (
    // Hele kortet er en lenke til prosjektets egen side
    <Link className="project-card" to={`/prosjekter/${project.slug}`}>
      <div className="project-text">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <span className="project-link">Se prosjektet →</span>
      </div>
      <div className="project-image-wrapper">
        {project.comingSoon && project.image ? (
          <ComingSoonImage src={project.image} alt={project.title} />
        ) : project.image ? (
          <img className="project-image" src={project.image} alt={project.title} />
        ) : (
          <div className="project-image placeholder" />
        )}
      </div>
    </Link>
  )
}

export default ProjectCard