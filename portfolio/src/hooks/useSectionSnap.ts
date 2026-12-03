import { useEffect } from 'react'

// Egen "hook" som får siden til å hoppe til neste/forrige seksjon
// så fort brukeren begynner å scrolle (med mus/trackpad eller piltaster).
export function useSectionSnap(selector: string, duration = 800) {
  useEffect(() => {
    let animationStart = 0
    let lastWheel = 0

    const getSections = () =>
      Array.from(document.querySelectorAll<HTMLElement>(selector))

    // Finn seksjonen som ligger nærmest toppen av skjermen
    const getCurrentIndex = (sections: HTMLElement[]) => {
      let best = 0
      let bestDistance = Infinity
      sections.forEach((section, i) => {
        const distance = Math.abs(section.getBoundingClientRect().top)
        if (distance < bestDistance) {
          bestDistance = distance
          best = i
        }
      })
      return best
    }

    // Prøver å hoppe én seksjon opp (-1) eller ned (1).
    // Returnerer true hvis vi hoppet, false hvis vanlig scrolling skal skje.
    const goTo = (direction: 1 | -1) => {
      const sections = getSections()
      const index = getCurrentIndex(sections)
      const rect = sections[index].getBoundingClientRect()

      // Er seksjonen høyere enn skjermen? Da scroller vi vanlig
      // til vi har sett hele, så ikke noe innhold blir hoppet over.
      if (direction === 1 && rect.bottom > window.innerHeight + 2) return false
      if (direction === -1 && rect.top < -2) return false

      const target = sections[index + direction]
      if (!target) return false

      animationStart = Date.now()
      target.scrollIntoView({ behavior: 'smooth' })
      return true
    }

    const isBusy = () => {
      const now = Date.now()
      return now - animationStart < duration || now - lastWheel < 150
    }

    const onWheel = (e: WheelEvent) => {
      // Mens animasjonen pågår (og mens trackpaden "glir videre"),
      // ignorerer vi nye scroll-hendelser så vi ikke hopper flere seksjoner.
      if (isBusy()) {
        lastWheel = Date.now()
        e.preventDefault()
        return
      }
      lastWheel = Date.now()
      if (Math.abs(e.deltaY) < 2) return
      if (goTo(e.deltaY > 0 ? 1 : -1)) e.preventDefault()
    }

    const onKeyDown = (e: KeyboardEvent) => {
      const down = ['ArrowDown', 'PageDown', ' ']
      const up = ['ArrowUp', 'PageUp']
      if (!down.includes(e.key) && !up.includes(e.key)) return
      if (Date.now() - animationStart < duration) {
        e.preventDefault()
        return
      }
      if (goTo(down.includes(e.key) ? 1 : -1)) e.preventDefault()
    }

    // passive: false trengs for at preventDefault() skal stoppe vanlig scrolling
    window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('keydown', onKeyDown)

    // Opprydding når komponenten forsvinner
    return () => {
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selector, duration])
}