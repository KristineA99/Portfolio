import { useState } from 'react'
import type { CSSProperties } from 'react'

type PatternColorsProps = {
  image: string // mønsteret: svarte former på gjennomsiktig bakgrunn (PNG/WebP)
  colors: string[] // fargene man kan velge mellom
  alt: string
}

// Viser mønsteret i én farge om gangen. Klikk på en farge for å bytte.
function PatternColors({ image, colors, alt }: PatternColorsProps) {
  const [color, setColor] = useState(colors[0])

  return (
    <div className="pattern-colors">
      {/* Mønsteret brukes som en "sjablong" (mask), og bakgrunnsfargen fyller formene */}
      <div
        className="pattern-stage"
        role="img"
        aria-label={alt}
        style={
          {
            '--pattern-color': color,
            '--pattern-image': `url("${image}")`,
          } as CSSProperties
        }
      />

      <div className="pattern-swatches" aria-label="Velg farge">
        {colors.map((c) => (
          <button
            key={c}
            type="button"
            className={`pattern-swatch ${c === color ? 'active' : ''}`}
            style={{ background: c }}
            onClick={() => setColor(c)}
            aria-label={`Vis mønsteret i fargen ${c}`}
            aria-pressed={c === color}
          />
        ))}
      </div>
    </div>
  )
}

export default PatternColors