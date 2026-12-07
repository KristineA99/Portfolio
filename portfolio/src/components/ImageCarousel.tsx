import { useRef, useState } from 'react'
import type { KeyboardEvent, PointerEvent } from 'react'

type ImageCarouselProps = {
  images: string[]
  alt: string
  aspect?: string // rammeform, f.eks. '3 / 4'
  fit?: 'cover' | 'contain' // contain = hele bildet vises
}

// Ett stort bilde om gangen, med piler, teller og små miniatyrbilder under.
// Kan styres med piltaster, og man kan sveipe på mobil.
function ImageCarousel({ images, alt, aspect = '3 / 4', fit = 'cover' }: ImageCarouselProps) {
  const [index, setIndex] = useState(0)
  const startX = useRef<number | null>(null) // hvor fingeren/musa startet et sveip

  // % gjør at vi går rundt: etter siste bilde kommer det første igjen
  const goTo = (i: number) => setIndex((i + images.length) % images.length)
  const next = () => goTo(index + 1)
  const prev = () => goTo(index - 1)

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') next()
    if (e.key === 'ArrowLeft') prev()
  }

  // Sveip: sammenlign hvor pekeren startet og sluttet
  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    startX.current = e.clientX
  }
  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (startX.current === null) return
    const distance = e.clientX - startX.current
    if (distance < -40) next()
    if (distance > 40) prev()
    startX.current = null
  }

  const counter = (n: number) => String(n).padStart(2, '0')

  return (
    <div className="carousel">
      <div
        className="carousel-stage"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        aria-roledescription="karusell"
        aria-label={`${alt}. Bruk piltastene for å bla.`}
      >
        {/* key gjør at bildet tegnes på nytt ved bytte, så det tones inn */}
        <img
          key={images[index]}
          src={images[index]}
          alt={`${alt}, bilde ${index + 1} av ${images.length}`}
          style={{ aspectRatio: aspect, objectFit: fit }}
          draggable={false}
        />

        <button type="button" className="carousel-arrow prev" onClick={prev} aria-label="Forrige bilde">
          ←
        </button>
        <button type="button" className="carousel-arrow next" onClick={next} aria-label="Neste bilde">
          →
        </button>
      </div>

      <div className="carousel-bar">
        <p className="carousel-counter">
          {counter(index + 1)} / {counter(images.length)}
        </p>

        <div className="carousel-thumbs">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              className={`carousel-thumb ${i === index ? 'active' : ''}`}
              onClick={() => goTo(i)}
              aria-label={`Vis bilde ${i + 1}`}
              aria-current={i === index}
            >
              <img src={src} alt="" />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ImageCarousel