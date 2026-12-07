import type { CSSProperties } from 'react'

export type PatternTile = {
  background: string // bakgrunn: en farge (#b84e1c) eller en gradient (linear-gradient(...))
  color: string // fargen på mønsteret
  wide?: boolean // true = ruten går over hele bredden
}

type PatternTilesProps = {
  image: string // mønsteret: former på gjennomsiktig bakgrunn (PNG/WebP)
  tiles: PatternTile[]
  alt: string
}

// Viser mønsteret i flere fargekombinasjoner, som ruter i et rutenett.
function PatternTiles({ image, tiles, alt }: PatternTilesProps) {
  return (
    <div className="pattern-tiles" role="img" aria-label={alt}>
      {tiles.map((tile, i) => (
        <div
          key={i}
          className={`pattern-tile ${tile.wide ? 'wide' : ''}`}
          style={{ background: tile.background }}
        >
          {/* Mønsteret brukes som sjablong (mask) og fylles med fargen */}
          <div
            className="pattern-tile-shapes"
            style={
              {
                '--pattern-color': tile.color,
                '--pattern-image': `url("${image}")`,
              } as CSSProperties
            }
          />
        </div>
      ))}
    </div>
  )
}

export default PatternTiles