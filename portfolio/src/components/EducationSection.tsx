import type { Education } from '../data/portfolioData'
import Tag from './Tag'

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
              <ul className="tag-list">
                {edu.courses.map((course) => (
                  <Tag key={course} label={course} />
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default EducationSection