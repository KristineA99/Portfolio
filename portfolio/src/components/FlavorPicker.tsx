import { useState } from 'react'
import type { CSSProperties } from 'react'
import type { Flavor } from '../data/portfolioData'

type FlavorPickerProps = {
  flavors: Flavor[]
}

// Knapper for hver smak. Valgt smak bestemmer farge, logo, flasker og etikett.
function FlavorPicker({ flavors }: FlavorPickerProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const flavor = flavors[activeIndex]

  return (
    // CSS-variablene --flavor og --flavor-tint får fargene til den valgte smaken
    <div
      className="flavor-picker"
      style={{ '--flavor': flavor.color, '--flavor-tint': flavor.tint } as CSSProperties}
    >
      <div className="flavor-tabs" role="tablist" aria-label="Velg smak">
        {flavors.map((f, i) => (
          <button
            key={f.name}
            type="button"
            role="tab"
            aria-selected={i === activeIndex}
            className={`flavor-tab ${i === activeIndex ? 'active' : ''}`}
            onClick={() => setActiveIndex(i)}
          >
            {f.name}
          </button>
        ))}
      </div>

      {/* key gjør at React tegner panelet på nytt ved bytte, så animasjonen spilles av */}
      <div className="flavor-panel" role="tabpanel" key={flavor.name}>
        <div className="flavor-info">
          <img className="flavor-logo" src={flavor.logo} alt={`Kravløs-logo, ${flavor.name}`} />
          <p>{flavor.description}</p>
        </div>
        <img className="flavor-bottles" src={flavor.bottles} alt={`Flasker, ${flavor.name}`} />
        <img className="flavor-label" src={flavor.label} alt={`Etikett, ${flavor.name}`} />
      </div>
    </div>
  )
}

export default FlavorPicker