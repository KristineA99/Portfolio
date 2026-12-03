import type { SkillGroup } from '../data/portfolioData'
import Tag from './Tag'

type SkillsProps = {
  groups: SkillGroup[]
}

function Skills({ groups }: SkillsProps) {
  return (
    <section className="section" id="ferdigheter">
      <h2>Ferdigheter</h2>
      {groups.map((group) => (
        <div className="skill-group" key={group.title}>
          <h3>{group.title}</h3>
          <ul className="tag-list">
            {group.skills.map((skill) => (
              <Tag key={skill} label={skill} />
            ))}
          </ul>
        </div>
      ))}
    </section>
  )
}

export default Skills