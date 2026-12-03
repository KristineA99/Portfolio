import { useState } from 'react'
import type { Course } from '../data/portfolioData'

type CourseListProps = {
  courses: Course[]
}

// Liste med fag som "piller". Hold musa over et fag for å se hva du lærte,
// eller klikk for å låse det fast (klikk igjen for å lukke).
function CourseList({ courses }: CourseListProps) {
  // Faget som er klikket på (låst), og faget musa er over akkurat nå
  const [selected, setSelected] = useState<string | null>(null)
  const [hovered, setHovered] = useState<string | null>(null)

  // Musa vinner over klikket, så du kan "titte" på andre fag
  const activeName = hovered ?? selected
  const activeCourse = courses.find((c) => c.name === activeName)

  const handleClick = (name: string) => {
    // Klikk på samme fag igjen = lukk
    setSelected((current) => (current === name ? null : name))
  }

  return (
    <div className="course-list">
      {/* Når musa forlater hele lista, forsvinner forhåndsvisningen */}
      <ul className="tag-list" onMouseLeave={() => setHovered(null)}>
        {courses.map((course) => (
          <li key={course.name}>
            <button
              type="button"
              className={`course-tag ${activeName === course.name ? 'active' : ''}`}
              aria-pressed={selected === course.name}
              onClick={() => handleClick(course.name)}
              onMouseEnter={() => setHovered(course.name)}
            >
              {course.name}
              {course.ongoing && <span className="course-ongoing"> · pågår</span>}
            </button>
          </li>
        ))}
      </ul>

      {/* Betinget rendering: infoboksen vises bare når et fag er valgt */}
      {activeCourse && (
        <div className="course-info" aria-live="polite">
          <h4>{activeCourse.name}</h4>
          <p>{activeCourse.description}</p>
        </div>
      )}
    </div>
  )
}

export default CourseList