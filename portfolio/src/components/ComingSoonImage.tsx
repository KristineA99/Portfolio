import { useRef } from 'react'

type ComingSoonImageProps = {
  src: string
  alt: string
  className?: string // ekstra klasse, f.eks. 'project-cover' for stort bilde
}

// Bilde som er uskarpt, men blir skarpt i en sirkel rundt musepekeren ("kikkhull")
function ComingSoonImage({ src, alt, className }: ComingSoonImageProps) {
  const wrapperRef = useRef<HTMLDivElement>(null)

  // Når musa flytter seg: regn ut hvor den er inne i bildet og send posisjonen til CSS
  function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
    const wrapper = wrapperRef.current
    if (!wrapper) return
    const rect = wrapper.getBoundingClientRect()
    wrapper.style.setProperty('--x', `${event.clientX - rect.left}px`)
    wrapper.style.setProperty('--y', `${event.clientY - rect.top}px`)
  }

  // Når musa forlater bildet: flytt kikkhullet ut av syne
  function handleMouseLeave() {
    wrapperRef.current?.style.setProperty('--x', '-100px')
    wrapperRef.current?.style.setProperty('--y', '-100px')
  }

  return (
    <div
      className={`coming-soon ${className ?? ''}`}
      ref={wrapperRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Nederste lag: uskarpt bilde */}
      <img className="coming-soon-blur" src={src} alt={alt} />
      {/* Øverste lag: skarpt bilde som bare vises inni kikkhullet */}
      <img className="coming-soon-sharp" src={src} alt="" aria-hidden="true" />
    </div>
  )
}

export default ComingSoonImage