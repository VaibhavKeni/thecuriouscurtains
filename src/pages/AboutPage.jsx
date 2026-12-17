import { useRef } from 'react'
import { motion, useInView as useFramerInView } from 'framer-motion'
import { BASE, WA_LINK, fadeUp, fadeLeft, fadeRight, staggerContainer, listItem } from '../shared'
import '../styles/about.css'

const curtainReveal = {
  hidden: { clipPath: 'inset(0 100% 0 0)', opacity: 1 },
  visible: { clipPath: 'inset(0 0% 0 0)', opacity: 1, transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } },
}

const flipCard = {
  hidden: { opacity: 0, rotateY: -35, transformPerspective: 800, y: 24 },
  visible: { opacity: 1, rotateY: 0, transformPerspective: 800, y: 0, transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] } },
}

const ABOUT_OFFERS = [
  { tag: 'Venue', title: 'Space Rental', desc: 'Our intimate 25-seat venue, complete with a stage and cozy ambiance, is perfect for:', img: `${BASE}aboutme_space.jpg`, icon: 'fa-door-open', color: '#FD9800', items: ['Open Mic', 'Stand-up Comedy', 'Small Gatherings', 'Poetry Reading', 'Intimate Theatre Shows'], reverse: false },
  { tag: 'Programs', title: 'Programs for Transformation', desc: "We welcome everyone — kids exploring their talents, teens finding their voice, and adults embracing new skills. If you're curious, you belong here.", img: `${BASE}aboutme_camp.jpg`, icon: 'fa-star', color: '#a259f7', items: ['Acting Classes', 'Dance Classes', 'Music Classes', 'Voice & Speech Training'], reverse: true },
]

function AboutOfferRow({ offer, index }) {
  const ref = useRef(null)
  const isInView = useFramerInView(ref, { once: true, margin: '-80px' })
  const isReverse = offer.reverse
  return (
    <section ref={ref} className={`svc-row section${isReverse ? ' svc-row--reverse' : ''}`} style={{ position: 'relative', overflow: 'hidden' }}>
      <span className="svc-row__bg-num">0{index + 1}</span>
      <motion.div className="svc-row__text" variants={isReverse ? fadeRight : fadeLeft} initial="hidden" animate={isInView ? 'visible' : 'hidden'}>
        <div className="svc-row__icon-wrap" style={{ '--svc-color': offer.color }}><i className={`fas ${offer.icon}`} /></div>
        <span className="section-tag">{offer.tag}</span>
        <h2>{offer.title}</h2>
        <p>{offer.desc}</p>
        <motion.ul variants={staggerContainer} initial="hidden" animate={isInView ? 'visible' : 'hidden'}>
          {offer.items.map(item => (
            <motion.li key={item} variants={listItem}><span className="svc-row__bullet" style={{ background: offer.color }} />{item}</motion.li>
          ))}
        </motion.ul>
        <motion.a href={WA_LINK} className="btn btn--primary svc-row__cta" target="_blank" rel="noopener noreferrer" variants={fadeUp} initial="hidden" animate={isInView ? 'visible' : 'hidden'} whileHover={{ scale: 1.05, y: -3 }} whileTap={{ scale: 0.97 }} transition={{ delay: 0.6 }}>
          <i className="fab fa-whatsapp" /> Enquire Now
        </motion.a>
      </motion.div>
      <motion.div className="svc-row__img-wrap" variants={isReverse ? fadeLeft : fadeRight} initial="hidden" animate={isInView ? 'visible' : 'hidden'} style={{ '--svc-color': offer.color }}>
        <motion.div className="svc-row__img-inner" whileHover={{ scale: 1.03 }} transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}>
          <img src={offer.img} alt={offer.title} />
          <div className="svc-row__img-overlay" />
          <div className="svc-row__img-badge"><i className={`fas ${offer.icon}`} style={{ color: offer.color }} /><span>{offer.title}</span></div>
        </motion.div>
        <div className="svc-row__glow" />
      </motion.div>
    </section>
  )
}

export default function AboutPage() {
  const heroRef = useRef(null)
  const isHeroInView = useFramerInView(heroRef, { once: true, margin: '-60px' })
  const storyRef = useRef(null)
  const isStoryInView = useFramerInView(storyRef, { once: true, margin: '-80px' })
  const headingRef = useRef(null)
  const isHeadingInView = useFramerInView(headingRef, { once: true, margin: '-60px' })
  const ctaRef = useRef(null)
  const isCtaInView = useFramerInView(ctaRef, { once: true, margin: '-60px' })

  return (
    <main className="page-main">
      {/* Hero */}
      <section className="page-hero about-page-hero section" ref={heroRef}>
        <div className="page-hero__inner">
          <div className="page-hero__text">
            {[
              { el: 'span', cls: 'section-tag', text: 'Who We Are', delay: 0 },
              { el: 'h2', text: 'About Us', delay: 0.1 },
              { el: 'p', text: "Tucked away in the heart of Borivali, The Curious Curtain is a cozy haven where everyone can create, connect, and grow. With a warm 25-seat space, we're here to bring your stories to life through performances and transformative workshops.", delay: 0.25 },
            ].map(({ el: El, cls, text, delay }) => (
              <motion.div key={text.slice(0, 10)} initial={{ opacity: 0, y: 32, filter: 'blur(8px)' }} animate={isHeroInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}} transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}>
                <El className={cls}>{text}</El>
              </motion.div>
            ))}
          </div>
          <motion.div className="page-hero__img" variants={curtainReveal} initial="hidden" animate={isHeroInView ? 'visible' : 'hidden'} transition={{ delay: 0.1 }}>
            <motion.img src={`${BASE}tcc_aboutme.jpg`} alt="The Curious Curtain" whileHover={{ scale: 1.04, filter: 'brightness(1.08)' }} transition={{ duration: 0.5 }} style={{ borderRadius: 'var(--radius)', width: '100%', objectFit: 'cover', aspectRatio: '4/3', display: 'block', boxShadow: 'var(--shadow-lg)' }} />
          </motion.div>
        </div>
      </section>

      {/* Story + Mission */}
      <section className="about-story section" ref={storyRef}>
        {[
          { icon: 'fa-book-open', color: '#FD9800', tag: 'Our Story', h2: 'Born to Create', p: "Founded by Trupti Gaikwad, The Curious Curtain was born from a belief that every human is born to create. In a world that often prioritizes results over expression, Trupti envisioned a space where creativity, emotion, and imagination are nurtured and celebrated. This is more than a venue — it's a community for dreamers, artists, and learners.", delay: 0 },
          { icon: 'fa-heart', color: '#a259f7', tag: 'Our Mission', h2: 'Inclusive by Design', p: "At The Curious Curtain, we provide an inclusive space where everyone — children, teens, and adults — can rediscover their inner voice, confidence, and emotional balance. No prior experience needed, just curiosity!", delay: 0.18 },
        ].map(({ icon, color, tag, h2, p, delay }) => (
          <motion.div key={tag} className="about-story__col about-story__card" variants={flipCard} initial="hidden" animate={isStoryInView ? 'visible' : 'hidden'} transition={{ delay }} whileHover={{ y: -6, boxShadow: `0 24px 56px rgba(0,0,0,0.35), 0 0 0 1px ${color}33` }}>
            <div className="about-story__card-icon" style={{ background: `${color}22`, borderColor: `${color}44`, color }}>
              <i className={`fas ${icon}`} />
            </div>
            <span className="section-tag">{tag}</span>
            <h2>{h2}</h2>
            <p>{p}</p>
          </motion.div>
        ))}
      </section>

      {/* What we offer heading */}
      <section className="section about-offer-heading" style={{ textAlign: 'center', paddingBottom: 0 }} ref={headingRef}>
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={isHeadingInView ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}>
          <span className="section-tag" style={{ justifyContent: 'center' }}>Explore</span>
          <h2>What we offer</h2>
        </motion.div>
      </section>

      {/* Offer rows */}
      {ABOUT_OFFERS.map((offer, i) => <AboutOfferRow key={offer.title} offer={offer} index={i} />)}

      {/* CTA */}
      <section className="contact-cta section" ref={ctaRef}>
        <motion.div initial={{ opacity: 0, y: 40 }} animate={isCtaInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}>
          <h2 style={{ marginBottom: '12px', color: 'var(--white)' }}>Join Us</h2>
          <p style={{ marginBottom: '28px', color: 'var(--text)' }}>Ready to perform, learn, or grow?<br />Book our space or join a workshop today!</p>
          <div className="about-cta-pulse-wrap">
            <motion.div className="about-cta-pulse-ring" animate={isCtaInView ? { scale: [1, 1.5, 1.8], opacity: [0.5, 0.2, 0] } : {}} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut', delay: 0.5 }} />
            <motion.a href={WA_LINK} className="btn btn--primary btn--lg" whileHover={{ scale: 1.06, y: -4 }} whileTap={{ scale: 0.96 }}>Connect</motion.a>
          </div>
        </motion.div>
      </section>
    </main>
  )
}
