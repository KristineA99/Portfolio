import { useEffect, useState } from 'react'
import type { KeyboardEvent, PointerEvent } from 'react'

type ImageScrubberProps = {
  frames: string[] // bildene i riktig rekkefølge, f.eks. en flaske fra 0° til 360°
  alt: string
}

// Viser ett bilde om gangen. Når musa (eller fingeren) beveges bortover bildet,
// byttes det til et annet bilde – som en flippbok.
function ImageScrubber({ frames, alt }: ImageScrubberProps) {
  const [index, setIndex] = useState(0)

  // Last inn alle bildene på forhånd, så byttet skjer uten blinking
  useEffect(() => {
    frames.forEach((src) => {
      const img = new Image()
      img.src = src
    })
  }, [frames])

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    // Hvor langt bort i bildet er pilen? 0 = helt til venstre, 1 = helt til høyre
    const position = (e.clientX - rect.left) / rect.width
    // Gjør posisjonen om til et bildenummer
    const newIndex = Math.floor(position * frames.length)
    // Sørg for at tallet holder seg innenfor lista (0 til siste bilde)
    setIndex(Math.min(Math.max(newIndex, 0), frames.length - 1))
  }

  // Piltastene fungerer også, for de som bruker tastatur
  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      setIndex((i) => (i + 1) % frames.length)
    } else if (e.key === 'ArrowLeft') {
      setIndex((i) => (i - 1 + frames.length) % frames.length)
    }
  }

  return (
    <figure className="scrubber">
      <div
        className="scrubber-stage"
        onPointerMove={handlePointerMove}
        onKeyDown={handleKeyDown}
        tabIndex={0}
        role="img"
        aria-label={`${alt}. Beveg musa eller bruk piltastene for å snurre.`}
      >
        <img src={frames[index]} alt="" draggable={false} />
      </div>
      <figcaption className="scrubber-hint">← Beveg musa over bildet for å snurre →</figcaption>
    </figure>
  )
}

export default ImageScrubber