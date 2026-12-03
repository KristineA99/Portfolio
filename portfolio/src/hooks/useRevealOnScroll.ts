import { useEffect } from 'react'

// Hook som gir elementer en "fade inn"-animasjon når de scrolles inn på skjermen.
// Den legger til klassen "is-visible" – selve animasjonen ligger i CSS.
export function useRevealOnScroll(selector: string) {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(selector)

    // Gi hvert element klassen "reveal" (startpunktet: usynlig og litt ned)
    // og en liten forsinkelse, så elementene i samme seksjon kommer etter hverandre.
    elements.forEach((el) => {
      el.classList.add('reveal')
      const section = el.closest('section')
      const siblings = section
        ? Array.from(section.querySelectorAll(selector))
        : []
      const index = Math.max(siblings.indexOf(el), 0)
      el.style.transitionDelay = `${Math.min(index, 6) * 100}ms`
    })

    // IntersectionObserver "ser" etter når et element kommer inn i synsfeltet
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Elementet kom inn på skjermen: vis det
            entry.target.classList.add('is-visible')
          } else {
            // Elementet forsvant fra skjermen: skjul det igjen,
            // så det animeres på nytt neste gang man scroller forbi
            entry.target.classList.remove('is-visible')
          }
        })
      },
      { threshold: 0.15 }, // starter når 15 % av elementet er synlig
    )

    elements.forEach((el) => observer.observe(el))

    // Opprydding når komponenten forsvinner
    return () => observer.disconnect()
  }, [selector])
}