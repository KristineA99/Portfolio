import Header from './components/Header'
import Biography from './components/Biography'
import EducationSection from './components/EducationSection'
import Skills from './components/Skills'
import Projects from './components/Projects'
import {
  name,
  bio,
  bioImage,
  education,
  skillGroups,
  projects,
} from './data/portfolioData'

function App() {
  return (
    <main className="page">
      <Header name={name} />
      <Biography text={bio} image={bioImage} />
      <EducationSection items={education} />
      <Skills groups={skillGroups} />
      <Projects items={projects} />
    </main>
  )
}

export default App