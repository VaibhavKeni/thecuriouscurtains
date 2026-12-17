import { useInView } from '../shared'
import { BASE, WA_LINK } from '../shared'
import '../styles/studio.css'

export default function StudioPage() {
  const [ref1, v1] = useInView()
  const [ref2, v2] = useInView()
  const [ref3, v3] = useInView()

  const AMENITIES = [
    { icon: `${BASE}ac_org.svg`, label: 'AC' },
    { icon: `${BASE}area_org.svg`, label: '400 sq ft' },
    { icon: `${BASE}metro_org.svg`, label: 'Near Metro' },
    { icon: `${BASE}washroom_orange.svg`, label: 'Washroom' },
  ]

  const GALLERY = [
    { src: `${BASE}StudioGallary/TCC_group.jpeg`, alt: 'TCC Group' },
    { src: `${BASE}StudioGallary/TCC_workshop.jpeg`, alt: 'Workshop' },
    { src: `${BASE}StudioGallary/TCC_Clay_workshop.jpeg`, alt: 'Clay Workshop' },
    { src: `${BASE}StudioGallary/WhatsApp Image 2026-12-17 at 2.11.18 PM.jpeg`, alt: 'Session' },
    { src: `${BASE}StudioGallary/WhatsApp Image 2026-12-17 at 2.11.20 PM.jpeg`, alt: 'Session' },
    { src: `${BASE}StudioGallary/WhatsApp Image 2026-12-17 at 2.11.21 PM.jpeg`, alt: 'Session' },
    { src: `${BASE}StudioGallary/WhatsApp Image 2026-12-17 at 2.11.21 PM (1).jpeg`, alt: 'Session' },
    { src: `${BASE}StudioGallary/WhatsApp Image 2026-12-17 at 2.11.22 PM.jpeg`, alt: 'Session' },
    { src: `${BASE}StudioGallary/WhatsApp Image 2026-12-17 at 2.11.22 PM (1).jpeg`, alt: 'Session' },
    { src: `${BASE}StudioGallary/WhatsApp Image 2026-12-17 at 2.11.23 PM (2).jpeg`, alt: 'Session' },
    { src: `${BASE}StudioGallary/WhatsApp Image 2026-12-17 at 2.11.24 PM.jpeg`, alt: 'Performance' },
    { src: `${BASE}StudioGallary/music.png`, alt: 'Music' },
  ]

  return (
    <main className="page-main page-enter">
      <section className="studio-hero section" ref={ref1}>
        <div className={`studio-hero__text${v1 ? ' animate-left' : ''}`}>
          <span className="studio__label">Our Space</span>
          <h2>Available on rental basis</h2>
          <p>Our space can be used for conducting open mics, workshops, small gatherings, and intimate theatre shows, among other events.</p>
          <a href={WA_LINK} className="btn btn--primary">Contact now</a>
        </div>
        <div className={`studio-hero__play${v1 ? ' animate-scale' : ''}`} style={{ animationDelay: '0.2s' }}>
          <a href="https://www.instagram.com/reel/DK6dCFQzhiZ/" target="_blank" rel="noopener noreferrer" className="play-btn" aria-label="Watch reel">
            <i className="fas fa-play" />
          </a>
        </div>
      </section>

      <section className="studio-gallery section" ref={ref2}>
        <div className={`studio-gallery__heading${v2 ? ' animate-in' : ''}`} style={{ textAlign: 'center', marginBottom: '36px' }}>
          <span className="section-tag">The Space</span>
          <h2 style={{ color: 'var(--white)' }}>Inside The Curious Curtain</h2>
        </div>
        <div className="studio-gallery__grid">
          {GALLERY.map((img, i) => (
            <div key={i} className={`studio-gallery__item${v2 ? ' animate-in' : ''}`} style={{ animationDelay: `${0.05 + i * 0.06}s` }}>
              <img src={img.src} alt={img.alt} />
            </div>
          ))}
        </div>
      </section>

      <section className="studio-amenities section" ref={ref3}>
        <span className={`section-tag${v3 ? ' animate-in' : ''}`} style={{ display: 'flex', justifyContent: 'center', marginBottom: '8px' }}>Facilities</span>
        <h2 className={v3 ? 'animate-in' : ''} style={{ textAlign: 'center', marginBottom: '40px', color: 'var(--white)', animationDelay: '0.1s' }}>Space Amenities</h2>
        <div className="amenities-grid">
          {AMENITIES.map((a, i) => (
            <div key={a.label} className={`amenity-card${v3 ? ' animate-in' : ''}`} style={{ animationDelay: `${0.2 + i * 0.1}s` }}>
              <img src={a.icon} alt={a.label} />
              <span>{a.label}</span>
            </div>
          ))}
        </div>
        <div className={`studio-amenities__cta${v3 ? ' animate-in' : ''}`} style={{ textAlign: 'center', marginTop: '40px', animationDelay: '0.6s' }}>
          <a href={WA_LINK} className="btn btn--primary btn--lg">Book Now</a>
        </div>
      </section>
    </main>
  )
}
