import type { Section, Flavor } from '../data/portfolioData'
import ImageScrubber from './ImageScrubber'
import FlavorPicker from './FlavorPicker'
import ImageCarousel from './ImageCarousel'
import PatternPlayground from './PatternPlayground'

type CaseSectionProps = {
  section: Section
  number: number
  title: string // prosjekttittelen, brukes i alt-tekster
  flavors?: Flavor[]
}

// Én del av prosjektsiden: tekst til venstre (blir stående mens man scroller),
// bilder til høyre.
function CaseSection({ section, number, title, flavors }: CaseSectionProps) {
  const label = String(number).padStart(2, '0')

  return (
    <section className="case-section">
      <div className="case-text">
        <p className="case-label">{label}</p>
        <h2>{section.title}</h2>
        <p>{section.text}</p>
      </div>

      <div className="case-media">
        {section.spin && <ImageScrubber frames={section.spin} alt={title} />}

        {section.showFlavors && flavors && <FlavorPicker flavors={flavors} />}


        {section.video &&
          (section.videoAutoplay ? (
            // Spilles av automatisk, uten lyd, i loop – som en GIF
            <video className="case-video" src={section.video} autoPlay muted loop playsInline />
          ) : (
            // Vanlig film med play-knapp og kontroller
            <video className="case-video" src={section.video} controls preload="metadata" />
          ))} 

        {section.pattern && (
          <PatternPlayground
          image={section.pattern.image}
          cream={section.pattern.cream}
          colors={section.pattern.colors}
          alt={section.title ?? title}
          />
        )}

        {/* Karusell: bla mellom bildene */}
        {section.layout === 'carousel' && section.images && section.images.length > 0 && (
          <ImageCarousel
            images={section.images}
            alt={`${title}: ${section.title}`}
            aspect={section.aspect}
            fit={section.fit}
          />
        )}

        {/* Vanlige bilder: under hverandre eller i rutenett */}
        {section.layout !== 'carousel' && section.images && section.images.length > 0 && (
            <div
                className={`case-images ${section.layout === 'grid' ? 'grid' : ''} ${section.fit === 'contain' ? 'contain' : ''}`}
            >
            {section.images.map((src, i) => (
                <img
                    key={src}
                    src={src}
                    alt={`${title}: ${section.title}, bilde ${i + 1}`}
                    style={section.aspect ? { aspectRatio: section.aspect } : undefined}
                />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default CaseSection