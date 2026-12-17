import { useInView } from '../shared'
import { WA_LINK } from '../shared'
import '../styles/contact.css'

export default function ContactPage() {
  const [ref, visible] = useInView()
  const [refCards, vCards] = useInView(0.2)
  const [refMap, vMap] = useInView(0.1)

  return (
    <main className="page-main page-enter">
      <section className="contact-page section" ref={ref}>
        <div className={`contact-page__inner${visible ? ' animate-in' : ''}`}>
          <span className="section-tag" style={{ justifyContent: 'center' }}>Reach Out</span>
          <h2>Get In Touch</h2>
          <p>We'd love to hear from you. Whether you want to book our space, join a workshop, or just say hello — reach out!</p>
        </div>
      </section>

      <section className="contact-cards section" ref={refCards} style={{ paddingTop: '40px', paddingBottom: '40px' }}>
        <div className="contact-cards__grid">
          {[
            { icon: 'fa-envelope', label: 'Email Us', value: 'the.curiouscurtain@gmail.com', href: 'mailto:the.curiouscurtain@gmail.com' },
            { icon: 'fa-whatsapp fab', label: 'WhatsApp', value: '+91 86521 99235', href: WA_LINK },
            { icon: 'fa-map-marker-alt', label: 'Location', value: 'Upkar CHS, Plot 261, behind Pepsi Ground, Borivali West, Mumbai 400091', href: 'https://maps.app.goo.gl/CwM5X1JuHGthwRu86' },
          ].map((card, i) => (
            <a key={card.label} href={card.href} target="_blank" rel="noopener noreferrer"
              className={`contact-card${vCards ? ' animate-in' : ''}`}
              style={{ animationDelay: `${i * 0.12}s` }}>
              <div className="contact-card__icon"><i className={`fas ${card.icon}`} /></div>
              <div className="contact-card__body">
                <span className="contact-card__label">{card.label}</span>
                <span className="contact-card__value">{card.value}</span>
              </div>
              <i className="fas fa-arrow-right contact-card__arrow" />
            </a>
          ))}
        </div>

        <div className={`contact-socials-wrap${vCards ? ' animate-in' : ''}`} style={{ animationDelay: '0.4s' }}>
          <p>Follow our journey</p>
          <div className="contact-socials">
            <a href="https://www.facebook.com/profile.php?id=100086220636612" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><i className="fab fa-facebook-f" /></a>
            <a href="https://www.instagram.com/the.curiouscurtain/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><i className="fab fa-instagram" /></a>
          </div>
        </div>

        <div className={`contact-cta-btn${vCards ? ' animate-in' : ''}`} style={{ textAlign: 'center', marginTop: '40px', animationDelay: '0.5s' }}>
          <a href={WA_LINK} className="btn btn--primary btn--lg" target="_blank" rel="noopener noreferrer">
            <i className="fab fa-whatsapp" /> Chat on WhatsApp
          </a>
        </div>
      </section>

      <section className="contact-map section" ref={refMap} style={{ paddingTop: '40px' }}>
        <div className={`contact-map__inner${vMap ? ' animate-in' : ''}`}>
          <span className="section-tag" style={{ justifyContent: 'center', marginBottom: '8px' }}>Find Us</span>
          <h3 style={{ textAlign: 'center', marginBottom: '28px', color: 'var(--white)', fontFamily: 'var(--font-display)', fontSize: 'clamp(1.4rem,2.5vw,2rem)' }}>
            We're in Borivali, Mumbai
          </h3>
          <div className="contact-map__frame">
            <iframe
              title="The Curious Curtain Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4635.428150265768!2d72.82203817593869!3d19.2298911471217!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b1fbb33a452b%3A0x1a3172cdbb439c32!2sThe%20Curious%20Curtain.%20Acting%20l%20Dance%20l%20Music%20training!5e1!3m2!1sen!2sin!4v1797518037848!5m2!1sen!2sin"
              width="100%" height="100%" style={{ border: 0 }} allowFullScreen="" loading="lazy" referrerPolicy="strict-origin-when-cross-origin"
            />
            <a href="https://maps.app.goo.gl/CwM5X1JuHGthwRu86" target="_blank" rel="noopener noreferrer" className="contact-map__btn">
              <i className="fas fa-directions" /> Get Directions
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
