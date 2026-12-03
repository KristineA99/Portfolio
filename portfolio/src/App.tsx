import Header from './components/Header'
import Biography from './components/Biography'
import EducationSection from './components/EducationSection'
import Skills from './components/Skills'
import Projects from './components/Projects'
import { useRevealOnScroll } from './hooks/useRevealOnScroll'
import {
  name,
  bio,
  bioImages,
  education,
  skillGroups,
  projects,
} from './data/portfolioData'

function App() {
  // Elementene som skal animeres inn når man scroller
  useRevealOnScroll(
    '.section h2, .bio-text, .bio-item, .education, .skill-group, .project-card',
  )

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

export default App