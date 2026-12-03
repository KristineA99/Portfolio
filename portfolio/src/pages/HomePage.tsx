import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Header from '../components/Header'
import Biography from '../components/Biography'
import EducationSection from '../components/EducationSection'
import Skills from '../components/Skills'
import Projects from '../components/Projects'
import { useRevealOnScroll } from '../hooks/useRevealOnScroll'
import {
  name,
  bio,
  bioImages,
  education,
  skillGroups,
  projects,
} from '../data/portfolioData'

function HomePage() {
  const location = useLocation()

  // Elementene som skal animeres inn når man scroller
  useRevealOnScroll(
    '.section h2, .bio-text, .bio-item, .education, .skill-group, .project-card',
  )

  // Kommer vi fra en prosjektside med f.eks. /#prosjekter i adressen,
  // hopper vi rett ned til den seksjonen
  useEffect(() => {
    if (location.hash) {
      const element = document.querySelector(location.hash)
      element?.scrollIntoView({ behavior: 'instant' })
    }
  }, [location.hash])

  return (
    <main className="page">
      <Header name={name} />
      <Biography text={bio} images={bioImages} />
      <EducationSection items={education} />
      <Skills groups={skillGroups} />
      <Projects items={projects} />
    </main>
  )
}

export default HomePage