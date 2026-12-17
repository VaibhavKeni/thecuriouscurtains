import { useRef } from 'react'
import { motion, useInView as useFramerInView } from 'framer-motion'
import { BASE, WA_LINK, fadeUp, fadeLeft, fadeRight, staggerContainer, listItem } from '../shared'
import '../styles/services.css'

const SERVICES_LIST = [
  { title: 'Acting Classes', desc: 'Master the art of performance on stage and screen.', img: `${BASE}acting.jpg`, items: ['Stage Acting', 'Screen Acting', 'Character Building', 'Content Development', 'Theatre Production'], icon: 'fa-masks-theater', color: '#e05c2a', reverse: false },
  { title: 'Dance Classes', desc: 'Move to the rhythm of your choice.', img: `${BASE}dance.jpg`, items: ['Bollywood', 'Hip Hop', 'Freestyle', 'Folk Dance', 'Kathak'], icon: 'fa-music', color: '#a259f7', reverse: true },
  { title: 'Music Classes', desc: 'Find your voice and understand melody.', img: `${BASE}music.jpg`, items: ['Light Vocal', 'Voice Modulation', 'Basic Music Theory'], icon: 'fa-headphones', color: '#1db6a0', reverse: false },
  { title: 'Voice & Speech Training', desc: 'Speak with confidence and clarity.', img: `${BASE}voice.jpg`, items: ['Voice Projection', 'Voice Acting', 'Diction & Clarity', 'Expressive Reading'], icon: 'fa-microphone', color: '#f7c948', reverse: true },
  { title: 'Space Rental', desc: 'Our intimate 25-seat venue, complete with a stage and cozy ambiance, is perfect for:', img: `${BASE}tcc_aboutme.jpg`, items: ['Open Mic', 'Stand-up Comedy', 'Small Gatherings', 'Poetry Reading', 'Intimate Theatre Shows'], icon: 'fa-door-open', color: '#FD9800', reverse: false },
]

function ServiceRow({ service, index }) {
  const ref = useRef(null)
  const isInView = useFramerInView(ref, { once: true, margin: '-80px' })
  const isReverse = service.reverse
  return (
    <section ref={ref} className={`svc-row section${isReverse ? ' svc-row--reverse' : ''}`} style={{ position: 'relative', overflow: 'hidden' }}>
      <span className="svc-row__bg-num">0{index + 1}</span>
      <motion.div className="svc-row__text" variants={isReverse ? fadeRight : fadeLeft} initial="hidden" animate={isInView ? 'visible' : 'hidden'}>
        <div className="svc-row__icon-wrap" style={{ '--svc-color': service.color }}><i className={`fas ${service.icon}`} /></div>
        <span className="section-tag">{service.title}</span>
        <h2>{service.title}</h2>
        <p>{service.desc}</p>
        <motion.ul variants={staggerContainer} initial="hidden" animate={isInView ? 'visible' : 'hidden'}>
          {service.items.map(item => (
            <motion.li key={item} variants={listItem}><span className="svc-row__bullet" style={{ background: service.color }} />{item}</motion.li>
          ))}
        </motion.ul>
        <motion.a href={WA_LINK} className="btn btn--primary svc-row__cta" target="_blank" rel="noopener noreferrer" variants={fadeUp} initial="hidden" animate={isInView ? 'visible' : 'hidden'} whileHover={{ scale: 1.05, y: -3 }} whileTap={{ scale: 0.97 }} transition={{ delay: 0.6 }}>
          <i className="fab fa-whatsapp" /> Enquire Now
        </motion.a>
      </motion.div>
      <motion.div className="svc-row__img-wrap" variants={isReverse ? fadeLeft : fadeRight} initial="hidden" animate={isInView ? 'visible' : 'hidden'} style={{ '--svc-color': service.color }}>
        <motion.div className="svc-row__img-inner" whileHover={{ scale: 1.03 }} transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}>
          <img src={service.img} alt={service.title} />
          <div className="svc-row__img-overlay" />
          <div className="svc-row__img-badge"><i className={`fas ${service.icon}`} /><span>{service.title}</span></div>
        </motion.div>
        <div className="svc-row__glow" />
      </motion.div>
    </section>
  )
}

export default function ServicesPage() {
  const heroRef = useRef(null)
  const isHeroInView = useFramerInView(heroRef, { once: true })
  return (
    <main className="page-main">
      <section className="services-page-hero section" ref={heroRef}>
        <motion.div variants={fadeUp} initial="hidden" animate={isHeroInView ? 'visible' : 'hidden'} className="services-page-hero__inner">
          <span className="section-tag">What We Offer</span>
          <h2 style={{ color: 'var(--white)', fontSize: 'clamp(2.4rem,5vw,3.6rem)' }}>Our Services</h2>
          <p style={{ color: 'var(--text)', maxWidth: '540px', margin: '0 auto' }}>From stage to screen, rhythm to voice — every program is designed to help you grow.</p>
        </motion.div>
        <div className="services-hero-icons" aria-hidden="true">
          {['fa-masks-theater', 'fa-music', 'fa-headphones', 'fa-microphone', 'fa-door-open'].map((icon, i) => (
            <motion.span key={icon} className="services-hero-icon" animate={{ y: [0, -14, 0], opacity: [0.12, 0.22, 0.12] }} transition={{ duration: 3 + i * 0.7, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }}>
              <i className={`fas ${icon}`} />
            </motion.span>
          ))}
        </div>
      </section>
      {SERVICES_LIST.map((s, i) => <ServiceRow key={s.title} service={s} index={i} />)}
      <section className="contact-cta section">
        <div>
          <h2 style={{ marginBottom: '12px', color: 'var(--white)' }}>Join Us</h2>
          <p style={{ marginBottom: '28px', color: 'var(--text)' }}>Ready to perform, learn, or grow?<br />Book our space or join a workshop today!</p>
          <a href={WA_LINK} className="btn btn--primary btn--lg">Connect</a>
        </div>
      </section>
    </main>
  )
}
