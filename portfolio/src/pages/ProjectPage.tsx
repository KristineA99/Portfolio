import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { projects } from '../data/portfolioData'
import CaseSection from '../components/CaseSection'
import ComingSoonImage from '../components/ComingSoonImage'

function ProjectPage() {
  // Henter "slug" fra adressen, f.eks. "kravlos" fra /prosjekter/kravlos
  const { slug } = useParams()

  const index = projects.findIndex((p) => p.slug === slug)
  const project = projects[index]

  // Start øverst på siden hver gang vi åpner et nytt prosjekt
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [slug])

  // Finnes ikke prosjektet (feil adresse), vis en enkel melding
  if (!project) {
    return (
      <main className="page project-page">
        <Link className="back-link" to="/#prosjekter">
          ← Tilbake til prosjekter
        </Link>
        <h1 className="project-title">Fant ikke prosjektet</h1>
      </main>
    )
  }

  // Neste prosjekt i lista (etter det siste starter vi på det første igjen)
  const nextProject = projects[(index + 1) % projects.length]
  const number = String(index + 1).padStart(2, '0') // 1 -> "01"

  return (
    <main className="page project-page">
      <Link className="back-link" to="/#prosjekter">
        ← Tilbake til prosjekter
      </Link>

      <header className="project-hero">
        <p className="project-meta">
          {number} · {project.category}
        </p>
        <h1 className="project-title">{project.title}</h1>
        <p className="project-intro">{project.intro}</p>
      </header>

      {/* Faktaboks, hvis prosjektet har en */}
      {project.facts && project.facts.length > 0 && (
        <dl className="project-facts">
          {project.facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      )}

      {/* Hovedbilde */}
      {project.comingSoon && project.image ? (
        <ComingSoonImage className="project-cover" src={project.image} alt={project.title} />
      ) : project.image ? (
        <img className="project-cover" src={project.image} alt={project.title} />
      ) : (
        <div className="project-cover placeholder" />
      )}

      {/* Delene av prosjektet (idé, logo, mønster ...) */}
      {project.sections?.map((section, i) => (
        <CaseSection
          key={section.title}
          section={section}
          number={i + 1}
          title={project.title}
          flavors={project.flavors}
        />
      ))}

      {/* Prosjekter uten deler viser bare bildene i et rutenett */}
      {!project.sections && project.images && project.images.length > 0 && (
        <div className="project-gallery">
          {project.images.map((src, i) => (
            <img key={src} src={src} alt={`${project.title}, bilde ${i + 2}`} />
          ))}
        </div>
      )}

      <Link className="next-project" to={`/prosjekter/${nextProject.slug}`}>
        <span>Neste prosjekt</span>
        <span className="next-project-title">{nextProject.title} →</span>
      </Link>
    </main>
  )
}

export default ProjectPage