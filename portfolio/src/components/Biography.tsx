type BiographyProps = {
  text: string
  image?: string
}

function Biography({ text, image }: BiographyProps) {
  return (
    <section className="section" id="biografi">
      <h2>Biografi</h2>
      <div className="bio">
        <p className="bio-text">{text}</p>
        {/* Betinget rendering: vis bildet hvis det finnes, ellers en grå boks */}
        {image ? (
          <img className="bio-image" src={image} alt="Bilde av meg" />
        ) : (
          <div className="bio-image placeholder" />
        )}
      </div>
    </section>
  )
}

export default Biography