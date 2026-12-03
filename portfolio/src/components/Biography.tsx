type BiographyProps = {
  text: string
  images: string[]
}

// Bildeveggen har alltid 7 plasser
const GALLERY_SIZE = 7

function Biography({ text, images }: BiographyProps) {
  // Lager en liste med 7 plasser: [0, 1, 2, 3, 4, 5, 6]
  const slots = Array.from({ length: GALLERY_SIZE }, (_, i) => i)

  return (
    <section className="section bio-section" id="biografi">
      {/* Venstre kolonne: overskrift og tekst stablet oppå hverandre */}
      <div className="bio-left">
        <h2>Dette er meg</h2>
        <p className="bio-text">{text}</p>
      </div>

      {/* Høyre kolonne: bildeveggen */}
      <div className="bio-gallery">
        {slots.map((i) => (
          <figure className="gallery-item" key={i}>
            {images[i] ? (
              <img src={images[i]} alt={`Bilde ${i + 1}`} />
            ) : (
              <div className="placeholder" />
            )}
          </figure>
        ))}
      </div>
    </section>
  )
}

export default Biography