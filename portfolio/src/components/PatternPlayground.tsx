import { useState } from 'react'
import type { CSSProperties } from 'react'

export type PatternColor = {
  name: string // f.eks. 'Oransje'
  color: string // bakgrunnsfargen
  light: string // lysere versjon av fargen, brukes på mønsteret
}

type PatternPlaygroundProps = {
  image: string // mønsteret: former på gjennomsiktig bakgrunn
  colors: PatternColor[]
  cream: string // beige/hvit farge fra identiteten
  alt: string
}

const tones = [
  { id: 'cream', label: 'Lys' },
  { id: 'light', label: 'Farge' },
  { id: 'black', label: 'Mørk' },
] as const

type Tone = (typeof tones)[number]['id']

function PatternPlayground({ image, colors, cream, alt }: PatternPlaygroundProps) {
  const [colorIndex, setColorIndex] = useState(0)
  const [tone, setTone] = useState<Tone>('cream')
  const active = colors[colorIndex]

  const toneColor = (t: Tone, c: PatternColor) =>
    t === 'cream' ? cream : t === 'light' ? c.light : '#1a1a1a'

  return (
    <div className="playground">
      <div className="playground-stage" style={{ background: active.color }}>
        <div
          className="playground-shapes"
          role="img"
          aria-label={`${alt}: ${active.name.toLowerCase()} bakgrunn`}
          style={
            {
              '--pattern-color': toneColor(tone, active),
              '--pattern-image': `url("${image}")`,
            } as CSSProperties
          }
        />
      </div>

      <div className="playground-controls">
        <div className="playground-group">
          <p className="playground-label">Bakgrunn</p>
          <div className="playground-options">
            {colors.map((c, i) => (
              <button
                key={c.name}
                type="button"
                className={`playground-swatch ${i === colorIndex ? 'active' : ''}`}
                style={{ background: c.color }}
                onClick={() => setColorIndex(i)}
                aria-label={c.name}
                aria-pressed={i === colorIndex}
                title={c.name}
              />
            ))}
          </div>
        </div>

        <div className="playground-group">
          <p className="playground-label">Mønster</p>
          <div className="playground-options">
            {tones.map((t) => (
              <button
                key={t.id}
                type="button"
                className={`playground-tone ${t.id === tone ? 'active' : ''}`}
                onClick={() => setTone(t.id)}
                aria-pressed={t.id === tone}
              >
                <span className="playground-dot" style={{ background: toneColor(t.id, active) }} />
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default PatternPlayground