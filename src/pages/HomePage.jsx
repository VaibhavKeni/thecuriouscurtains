import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView as useFramerInView, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion'
import { BASE, WA_LINK, useMagnetic } from '../shared'
import '../styles/home.css'

const WORDS = ['Perform.', 'Create.', 'Transform.', 'Connect.']

function HeroMagneticBtn({ href, to, primary, children }) {
  const { ref, style } = useMagnetic(0.4)
  const cls = primary ? 'btn btn--primary' : 'btn btn--outline'
  return (
    <motion.div ref={ref} style={style} className="hero__magnetic-wrap">
      {href
        ? <a href={href} className={cls} target="_blank" rel="noopener noreferrer">{children}</a>
        : <Link to={to} className={cls}>{children}</Link>
      }
    </motion.div>
  )
}

function Hero() {
  const [wordIdx, setWordIdx] = useState(0)
  const [fade, setFade] = useState(true)
  const heroRef = useRef(null)
  const { scrollY } = useScroll()
  const bgY = useTransform(scrollY, [0, 600], [0, 120])
  const textY = useTransform(scrollY, [0, 600], [0, 60])
  const opacityOut = useTransform(scrollY, [0, 400], [1, 0])
  const mouseX = useMotionValue(0.5)
  const mouseY = useMotionValue(0.5)

  useEffect(() => {
    const onMove = (e) => {
      const r = heroRef.current?.getBoundingClientRect()
      if (!r) return
      mouseX.set((e.clientX - r.left) / r.width)
      mouseY.set((e.clientY - r.top) / r.height)
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  const glowX = useSpring(useTransform(mouseX, [0, 1], ['5%', '85%']), { stiffness: 60, damping: 20 })
  const glowY = useSpring(useTransform(mouseY, [0, 1], ['5%', '85%']), { stiffness: 60, damping: 20 })

  useEffect(() => {
    const t = setInterval(() => {
      setFade(false)
      setTimeout(() => { setWordIdx(i => (i + 1) % WORDS.length); setFade(true) }, 350)
    }, 2200)
    return () => clearInterval(t)
  }, [])

  const particles = Array.from({ length: 18 }, (_, i) => i)

  return (
    <section className="hero" id="home" ref={heroRef}>
      <motion.div className="hero__bg" style={{ y: bgY }} />
      <div className="hero__overlay" />
      <motion.div className="hero__cursor-glow" style={{ left: glowX, top: glowY }} />
      <div className="hero__particles" aria-hidden="true">
        {particles.map(i => (
          <motion.span key={i} className="hero__particle"
            style={{ left: `${5 + (i * 23 + i * i * 3) % 90}%`, top: `${10 + (i * 17 + i * i * 5) % 80}%`, width: `${2 + (i % 3)}px`, height: `${2 + (i % 3)}px` }}
            animate={{ y: [0, -(20 + (i % 3) * 15), 0], opacity: [0, 0.6, 0], scale: [0.5, 1.2, 0.5] }}
            transition={{ duration: 3 + (i % 4), repeat: Infinity, delay: i * 0.3, ease: 'easeInOut' }}
          />
        ))}
      </div>
      <motion.div className="hero__content" style={{ y: textY, opacity: opacityOut }}>
        <motion.span className="hero__eyebrow"
          initial={{ opacity: 0, x: -50, filter: 'blur(8px)' }}
          animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}>
          Borivali's Creative Hub
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, scale: 0.85, filter: 'blur(16px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}>
          A Space to<br />
          <span className={`hero__word${fade ? ' hero__word--in' : ' hero__word--out'}`}>{WORDS[wordIdx]}</span>
        </motion.h1>
        <motion.p className="hero__sub"
          initial={{ opacity: 0, y: 28, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.7, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}>
          Performing arts workshops, space rental &amp; creative experiences — all under one roof.
        </motion.p>
        <motion.div className="hero__btns"
          initial={{ opacity: 0, y: 36, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.75, ease: [0.34, 1.56, 0.64, 1] }}>
          <HeroMagneticBtn href={WA_LINK} primary><i className="fab fa-whatsapp" /> Book Now</HeroMagneticBtn>
          <HeroMagneticBtn to="/services">Explore Services</HeroMagneticBtn>
        </motion.div>
      </motion.div>
      <motion.div className="hero__scroll-hint" style={{ opacity: opacityOut }}>
        <motion.i className="fas fa-chevron-down hero__scroll-arrow"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }} />
      </motion.div>
    </section>
  )
}

function CountUp({ target, duration = 1.5 }) {
  const [val, setVal] = useState(0)
  const ref = useRef(null)
  const isInView = useFramerInView(ref, { once: true })
  const num = parseInt(target)
  const isNum = !isNaN(num)
  useEffect(() => {
    if (!isInView || !isNum) return
    let start = 0
    const step = num / (duration * 60)
    const timer = setInterval(() => {
      start += step
      if (start >= num) { setVal(num); clearInterval(timer) }
      else setVal(Math.floor(start))
    }, 1000 / 60)
    return () => clearInterval(timer)
  }, [isInView])
  return <span ref={ref}>{isNum ? val + (target.includes('+') ? '+' : '') : target}</span>
}

function StatsBar() {
  const ref = useRef(null)
  const isInView = useFramerInView(ref, { once: true, margin: '-40px' })
  const stats = [
    { num: '25+', label: 'Seat Venue' },
    { num: '4+', label: 'Art Forms' },
    { num: '400', label: 'Sq Ft Space' },
    { num: '∞', label: 'Curiosity' },
  ]
  return (
    <section className="stats-bar" ref={ref}>
      {stats.map((s, i) => (
        <motion.div key={s.label} className="stats-bar__item"
          initial={{ opacity: 0, rotateX: 70, y: 40 }}
          animate={isInView ? { opacity: 1, rotateX: 0, y: 0 } : {}}
          transition={{ duration: 0.65, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ scale: 1.08, y: -6, zIndex: 2 }}
          style={{ transformPerspective: 600 }}>
          <span className="stats-bar__num"><CountUp target={s.num} /></span>
          <span className="stats-bar__label">{s.label}</span>
        </motion.div>
      ))}
    </section>
  )
}

const STORY_PANELS = [
  { tag: 'Our Beginning', heading: 'Born from a belief that every human is born to create.', body: 'Tucked in the heart of Borivali, The Curious Curtain started as a dream — a warm, intimate space where stories come alive and creativity has no ceiling.', img: `${BASE}StudioGallary/TCC_group.jpeg`, pos: 'top center', fit: 'cover' },
  { tag: 'Our Space', heading: 'A 400 sq ft stage that feels like home.', body: 'With 25 seats, a proper stage, AC, and a cozy vibe — our venue is perfect for open mics, intimate shows, workshops, shoots, and small gatherings.', img: `${BASE}tcc_space.jpg`, pos: 'top center', fit: 'cover' },
  { tag: 'Our Programs', heading: 'From theatre to dance, music to voice.', body: 'We run transformative workshops for kids, teens, and adults. No prior experience needed — just curiosity and the willingness to show up.', img: `${BASE}StudioGallary/TCC_workshop.jpeg`, pos: 'center center', fit: 'contain' },
  { tag: 'Our Founder', heading: 'Guided by Trupti Gaikwad.', body: 'A trained actress, theatre practitioner, and educator driven by emotional intelligence and child psychology. Her mission: make performing arts accessible to every human being.', img: `${BASE}trupti_home.png`, pos: 'center center', fit: 'cover' },
]

function StoryScroller() {
  const [active, setActive] = useState(0)
  const [animating, setAnimating] = useState(false)
  const N = STORY_PANELS.length
  const timerRef = useRef(null)
  const ref = useRef(null)
  const isInView = useFramerInView(ref, { once: true, margin: '-60px' })

  const resetTimer = () => { clearInterval(timerRef.current); timerRef.current = setInterval(() => navigate(1), 5000) }
  const navigate = (dir) => { if (animating) return; setAnimating(true); setTimeout(() => { setActive(i => (i + dir + N) % N); setAnimating(false) }, 400); resetTimer() }
  const goTo = (idx) => { if (idx === active || animating) return; setAnimating(true); setTimeout(() => { setActive(idx); setAnimating(false) }, 400); resetTimer() }
  useEffect(() => { timerRef.current = setInterval(() => navigate(1), 5000); return () => clearInterval(timerRef.current) }, [])

  return (
    <section className="story section" ref={ref}>
      <motion.div className="story__head" initial={{ opacity: 0, y: 24 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
        <span className="section-tag">Our Story</span>
      </motion.div>
      <motion.div className="story__carousel" initial={{ opacity: 0, y: 48, scale: 0.97 }} animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}} transition={{ duration: 0.75, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}>
        <div className="story__slides">
          {STORY_PANELS.map((p, i) => (
            <div key={i} className={`story__slide${i === active ? ' story__slide--active' : ''}`}>
              <img src={p.img} alt={p.tag} className="story__slide-img" style={{ objectPosition: p.pos, objectFit: p.fit }} />
              <div className="story__slide-overlay" />
              <div className="story__slide-content">
                <span className="story__tag">{p.tag}</span>
                <h3>{p.heading}</h3>
                <p>{p.body}</p>
                <Link to="/about" className="btn btn--outline">Our Full Story</Link>
              </div>
            </div>
          ))}
        </div>
        <button className="story__arrow story__arrow--prev" onClick={() => navigate(-1)} aria-label="Previous"><i className="fas fa-chevron-left" /></button>
        <button className="story__arrow story__arrow--next" onClick={() => navigate(1)} aria-label="Next"><i className="fas fa-chevron-right" /></button>
        <div className="story__counter">
          <span className="story__counter-active">0{active + 1}</span>
          <span className="story__counter-sep" />
          <span className="story__counter-total">0{N}</span>
        </div>
        <div className="story__dots">
          {STORY_PANELS.map((_, i) => <button key={i} onClick={() => goTo(i)} className={`story__dot${i === active ? ' story__dot--active' : ''}`} aria-label={`Panel ${i + 1}`} />)}
        </div>
        <div className="story__progress"><div className="story__progress-fill" style={{ width: `${(active + 1) / N * 100}%` }} /></div>
      </motion.div>
    </section>
  )
}

const HOME_SERVICES = [
  { img: `${BASE}space_rental_home.png`, icon: 'fa-door-open', title: 'Space Rental', desc: 'Open mics, workshops, shoots, intimate shows & small gatherings.', to: '/studio' },
  { img: `${BASE}acting_home.png`, icon: 'fa-masks-theater', title: 'Acting', desc: 'Stage & screen acting, character building, theatre production.', to: '/services' },
  { img: `${BASE}dance_home.png`, icon: 'fa-music', title: 'Dance', desc: 'Bollywood, Hip Hop, Kathak, Freestyle & Folk Dance.', to: '/services' },
  { img: `${BASE}voice_home.png`, icon: 'fa-microphone', title: 'Voice & Speech', desc: 'Voice projection, diction, expressive reading & voice acting.', to: '/services' },
]

function TiltCard({ children, style }) {
  const ref = useRef(null)
  const rotateX = useMotionValue(0)
  const rotateY = useMotionValue(0)
  const srx = useSpring(rotateX, { stiffness: 200, damping: 20 })
  const sry = useSpring(rotateY, { stiffness: 200, damping: 20 })
  const onMove = (e) => { const r = ref.current.getBoundingClientRect(); rotateY.set(((e.clientX - (r.left + r.width / 2)) / (r.width / 2)) * 12); rotateX.set(-((e.clientY - (r.top + r.height / 2)) / (r.height / 2)) * 10) }
  const onLeave = () => { rotateX.set(0); rotateY.set(0) }
  return <motion.div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} style={{ rotateX: srx, rotateY: sry, transformPerspective: 800, ...style }}>{children}</motion.div>
}

function HomeServices() {
  const ref = useRef(null)
  const isInView = useFramerInView(ref, { once: true, margin: '-80px' })
  return (
    <section className="services section" ref={ref}>
      <motion.div className="services__header" initial={{ opacity: 0, y: 32, filter: 'blur(8px)' }} animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}>
        <span className="section-tag">What We Offer</span>
        <h2>Programs &amp; Spaces</h2>
        <p>Not just performance — transformation. Every program is designed to help you rediscover your voice, confidence, and creative self.</p>
      </motion.div>
      <div className="services__grid">
        {HOME_SERVICES.map((s, i) => (
          <motion.div key={s.title} initial={{ opacity: 0, y: 70, rotate: i % 2 === 0 ? -5 : 5 }} animate={isInView ? { opacity: 1, y: 0, rotate: 0 } : {}} transition={{ duration: 0.7, delay: 0.1 + i * 0.1, ease: [0.34, 1.2, 0.64, 1] }}>
            <TiltCard style={{ display: 'block' }}>
              <Link to={s.to} className="service-card">
                <div className="service-card__img">
                  <img src={s.img} alt={s.title} />
                  <div className="service-card__overlay"><i className={`fas ${s.icon}`} /></div>
                  <div className="service-card__shine" />
                </div>
                <div className="service-card__body">
                  <h4>{s.title}</h4>
                  <p>{s.desc}</p>
                  <span className="service-card__link">Learn more <i className="fas fa-arrow-right" /></span>
                </div>
              </Link>
            </TiltCard>
          </motion.div>
        ))}
      </div>
      <motion.div className="services__cta" initial={{ opacity: 0, scale: 0.9 }} animate={isInView ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 0.5, delay: 0.55, ease: [0.34, 1.56, 0.64, 1] }}>
        <motion.div whileHover={{ scale: 1.06, y: -4 }} whileTap={{ scale: 0.97 }}>
          <Link to="/services" className="btn btn--primary">View All Services</Link>
        </motion.div>
      </motion.div>
    </section>
  )
}

function ReelPreview() {
  const ref = useRef(null)
  const isInView = useFramerInView(ref, { once: true, margin: '-80px' })
  const [loaded, setLoaded] = useState(false)
  return (
    <section className="reel-section section" ref={ref}>
      <motion.div className="reel-section__text" initial={{ opacity: 0, x: -50 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}>
        <span className="section-tag">See Us Live</span>
        <h2>Watch Our Space in Action</h2>
        <p>Get a real feel of The Curious Curtain — the energy, the stage, the vibe. Watch our latest reel and imagine your next event here.</p>
        <div className="reel-section__actions">
          <motion.a href="https://www.instagram.com/reel/DK6dCFQzhiZ/" target="_blank" rel="noopener noreferrer" className="btn btn--primary" whileHover={{ scale: 1.05, y: -3 }} whileTap={{ scale: 0.97 }}><i className="fab fa-instagram" /> Watch on Instagram</motion.a>
          <motion.a href="https://www.instagram.com/the.curiouscurtain/" target="_blank" rel="noopener noreferrer" className="btn btn--outline-dark" whileHover={{ scale: 1.04, y: -3 }} whileTap={{ scale: 0.97 }}>Follow Us</motion.a>
        </div>
      </motion.div>
      <motion.div className="reel-section__phone" initial={{ opacity: 0, y: -80, rotate: -6 }} animate={isInView ? { opacity: 1, y: 0, rotate: 0 } : {}} transition={{ duration: 0.9, delay: 0.2, ease: [0.34, 1.4, 0.64, 1] }}>
        <div className="phone-mockup">
          <div className="phone-mockup__btn phone-mockup__btn--power" />
          <div className="phone-mockup__btn phone-mockup__btn--vol-up" />
          <div className="phone-mockup__btn phone-mockup__btn--vol-down" />
          <div className="phone-mockup__body">
            <div className="phone-mockup__top"><div className="phone-mockup__speaker" /><div className="phone-mockup__camera" /></div>
            <div className="phone-mockup__screen">
              <div className="phone-mockup__status"><span>9:41</span><div className="phone-mockup__status-icons"><i className="fas fa-signal" /><i className="fas fa-wifi" /><i className="fas fa-battery-three-quarters" /></div></div>
              {isInView && <iframe src="https://www.instagram.com/reel/DK6dCFQzhiZ/embed/" title="TCC Instagram Reel" frameBorder="0" scrolling="no" allowTransparency allow="autoplay; clipboard-write; encrypted-media; picture-in-picture" onLoad={() => setLoaded(true)} />}
              {(!isInView || !loaded) && <div className="phone-mockup__loader"><i className="fab fa-instagram" /><span>Loading reel…</span></div>}
            </div>
            <div className="phone-mockup__home" />
          </div>
          <div className="phone-mockup__glow" />
        </div>
      </motion.div>
    </section>
  )
}

function HomeFounder() {
  const ref = useRef(null)
  const isInView = useFramerInView(ref, { once: true, margin: '-80px' })
  return (
    <section className="founder section" ref={ref}>
      <motion.div className="founder__img" initial={{ opacity: 0, clipPath: 'circle(0% at 50% 50%)' }} animate={isInView ? { opacity: 1, clipPath: 'circle(75% at 50% 50%)' } : {}} transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}>
        <img src={`${BASE}trupti_home.png`} alt="Trupti Gaikwad" />
        <div className="founder__badge">Founder &amp; Facilitator</div>
      </motion.div>
      <div className="founder__text">
        {[{ el: 'span', cls: 'section-tag', content: 'Meet the Heart Behind TCC', delay: 0.2 }, { el: 'h2', cls: '', content: 'Trupti Gaikwad', delay: 0.35 }].map(({ el: El, cls, content, delay }) => (
          <motion.div key={content} initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }} animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}} transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}>
            <El className={cls || undefined}>{content}</El>
          </motion.div>
        ))}
        <motion.blockquote className="founder__quote" initial={{ opacity: 0, x: -30, borderLeftColor: 'transparent' }} animate={isInView ? { opacity: 1, x: 0, borderLeftColor: 'var(--orange)' } : {}} transition={{ duration: 0.7, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}>
          "My dream is to make performing arts accessible, therapeutic, and essential — not just for performers, but for every human being."
        </motion.blockquote>
        <motion.p initial={{ opacity: 0, y: 16 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.65 }} style={{ color: 'var(--text)', marginBottom: '32px', lineHeight: 1.8 }}>
          A trained actress, seasoned theatre practitioner, and educator driven by emotional intelligence and child psychology. Every session she leads is both impactful and deeply human.
        </motion.p>
        <motion.div initial={{ opacity: 0, scale: 0.88 }} animate={isInView ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 0.5, delay: 0.8, ease: [0.34, 1.56, 0.64, 1] }}>
          <motion.div whileHover={{ scale: 1.05, y: -3 }} whileTap={{ scale: 0.97 }}><Link to="/about" className="btn btn--primary">Read Her Story</Link></motion.div>
        </motion.div>
      </div>
    </section>
  )
}

function Quote() {
  const ref = useRef(null)
  const isInView = useFramerInView(ref, { once: true, margin: '-60px' })
  return (
    <section className="quote" ref={ref}>
      <motion.blockquote initial={{ opacity: 0, scale: 0.94, filter: 'blur(10px)' }} animate={isInView ? { opacity: 1, scale: 1, filter: 'blur(0px)' } : {}} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}>
        "Whether you're hosting, rehearsing, or revealing something new — we're eager to connect with you."
      </motion.blockquote>
    </section>
  )
}

function HomeCTA() {
  const ref = useRef(null)
  const isInView = useFramerInView(ref, { once: true, margin: '-60px' })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['-10%', '10%'])
  const mag1 = useMagnetic(0.45)
  const mag2 = useMagnetic(0.45)
  return (
    <section className="home-cta section" ref={ref} style={{ overflow: 'hidden' }}>
      <motion.div className="home-cta__orb" style={{ y: bgY }} aria-hidden="true" />
      <div className="home-cta__inner">
        <motion.span className="section-tag" initial={{ opacity: 0, x: -20 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.5 }} style={{ display: 'inline-flex', justifyContent: 'center', marginBottom: '16px' }}>Ready to Begin?</motion.span>
        <motion.h2 initial={{ opacity: 0, y: 28, filter: 'blur(8px)' }} animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}} transition={{ duration: 0.65, delay: 0.1 }}>Book the Space or Join a Workshop</motion.h2>
        <motion.p initial={{ opacity: 0, y: 16 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.22 }} style={{ color: 'var(--text)', fontSize: '1.05rem', marginBottom: '36px' }}>Whether you're an artist, a dreamer, or just curious — there's a place for you here.</motion.p>
        <motion.div className="home-cta__btns" initial={{ opacity: 0, y: 24 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.35 }}>
          <motion.div ref={mag1.ref} style={mag1.style}><motion.a href={WA_LINK} className="btn btn--primary btn--lg" whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.96 }}><i className="fab fa-whatsapp" /> Let's Connect</motion.a></motion.div>
          <motion.div ref={mag2.ref} style={mag2.style}><motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}><Link to="/services" className="btn btn--outline-dark btn--lg">Browse Programs</Link></motion.div></motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsBar />
      <StoryScroller />
      <HomeServices />
      <ReelPreview />
      <HomeFounder />
      <Quote />
      <HomeCTA />
    </>
  )
}
