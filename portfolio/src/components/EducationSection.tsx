import type { Education } from '../data/portfolioData'
import CourseList from './CourseList'

type EducationSectionProps = {
  items: Education[]
}

function EducationSection({ items }: EducationSectionProps) {
  return (
    <section className="section" id="utdanning">
      <h2>Utdanning</h2>
      <div className="education-list">
        {items.map((edu) => (
          <article className="education" key={edu.title}>
            <p className="education-period">{edu.period}</p>
            <div>
              <div className="education-heading">
                <h3>{edu.title}</h3>
                <p>{edu.school}</p>
              </div>
              <CourseList courses={edu.courses} />
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default EducationSection