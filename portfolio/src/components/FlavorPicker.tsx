import { useState } from 'react'
import type { CSSProperties } from 'react'
import type { Flavor } from '../data/portfolioData'

type FlavorPickerProps = {
  flavors: Flavor[]
}

// Knapper for hver smak. Valgt smak viser logo, flasker og etikett.
function FlavorPicker({ flavors }: FlavorPickerProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const flavor = flavors[activeIndex]

  return (
    <div className="flavor-picker">
      <div className="flavor-tabs" role="tablist" aria-label="Velg smak">
        {flavors.map((f, i) => (
          <button
            key={f.name}
            type="button"
            role="tab"
            aria-selected={i === activeIndex}
            className={`flavor-tab ${i === activeIndex ? 'active' : ''}`}
            // Hver knapp har sin egen farge, uavhengig av hvilken smak som er valgt
            style={{ '--tab-color': f.color } as CSSProperties}
            onClick={() => setActiveIndex(i)}
          >
            {f.name}
          </button>
        ))}
      </div>

      {/* key gjør at React tegner panelet på nytt ved bytte, så animasjonen spilles av */}
      <div className="flavor-panel" role="tabpanel" key={flavor.name}>
        <img className="flavor-bottles" src={flavor.bottles} alt={`Flasker, ${flavor.name}`} />
        <img className="flavor-logo" src={flavor.logo} alt={`Kravløs-logo, ${flavor.name}`} />
        <img className="flavor-label" src={flavor.label} alt={`Etikett, ${flavor.name}`} />
      </div>
    </div>
  )
}

export default FlavorPicker