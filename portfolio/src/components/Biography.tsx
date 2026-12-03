type BiographyProps = {
  text: string
  image?: string
}

function Biography({ text, image }: BiographyProps) {
  return (
    <section className="section bio-section" id="biografi">
      {/* Venstre kolonne: overskrift og tekst stablet oppå hverandre */}
      <div className="bio-left">
        <h2>Biografi</h2>
        <p className="bio-text">{text}</p>
      </div>

      {/* Høyre kolonne: bildet */}
      {image ? (
        <img className="bio-image" src={image} alt="Bilde av meg" />
      ) : (
        <div className="bio-image placeholder" />
      )}
    </section>
  )
}

export default Biography