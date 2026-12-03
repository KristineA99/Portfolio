import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import ProjectPage from './pages/ProjectPage'

// App er nå en "sentralbordoperatør": den ser på adressen og velger hvilken side som vises
function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/prosjekter/:slug" element={<ProjectPage />} />
      {/* Alle andre adresser sendes til forsiden */}
      <Route path="*" element={<HomePage />} />
    </Routes>
  )
}

export default App