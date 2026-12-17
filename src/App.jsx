import { useState, useEffect, useRef } from 'react'
import { HashRouter, Routes, Route, Link, NavLink, useLocation } from 'react-router-dom'
import { motion, useInView as useFramerInView, AnimatePresence, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion'

const BASE = import.meta.env.BASE_URL

const WA_LINK = 'https://wa.me/918652199235?text=Hi,%20I%20would%20like%20to%20know%20more%20about%20The%20Curious%20Curtain'

function useInView(threshold = 0.15) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [threshold])
  return [ref, visible]
}

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  useEffect(() => {
    setScrolled(window.scrollY > 50)
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])

  const links = [
    { label: 'Home', to: '/' },
    { label: 'About', to: '/about' },
    { label: 'Services', to: '/services' },
    { label: 'Studio', to: '/studio' },
    { label: 'Contact', to: '/contact' },
  ]

  const solid = !isHome || scrolled

  return (
    <header className={`navbar${solid ? ' navbar--scrolled' : ''}`}>
      <Link to="/" className="navbar__logo">
        <img src={`${BASE}TCC_Logo_White.png`} alt="The Curious Curtain" />
      </Link>
      <nav className={`navbar__links${open ? ' navbar__links--open' : ''}`}>
        {links.map(l => (
          <NavLink key={l.label} to={l.to} onClick={() => setOpen(false)}
            className={({ isActive }) => isActive ? 'active' : ''}
            end={l.to === '/'}>
            {l.label}
          </NavLink>
        ))}
        <a href={WA_LINK} className="navbar__cta" target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>Book Now</a>
      </nav>
      <button className="navbar__toggle" onClick={() => setOpen(o => !o)} aria-label="Toggle menu">
        <i className={`fas ${open ? 'fa-times' : 'fa-bars'}`} />
      </button>
    </header>
  )
}

// ── CURSOR GLOW ────────────────────────────────────────────────────────────
function CursorGlow() {
  const x = useMotionValue(-200)
  const y = useMotionValue(-200)
  const springX = useSpring(x, { stiffness: 120, damping: 20 })
  const springY = useSpring(y, { stiffness: 120, damping: 20 })

  useEffect(() => {
    const move = (e) => { x.set(e.clientX); y.set(e.clientY) }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [])

  return (
    <>
      {/* large soft glow follows cursor */}
      <motion.div
        className="cursor-glow"
        style={{ left: springX, top: springY }}
      />
      {/* small dot */}
      <motion.div
        className="cursor-dot"
        style={{ left: x, top: y }}
      />
    </>
  )
}

// ── MAGNETIC BUTTON HOOK ────────────────────────────────────────────────────
function useMagnetic(strength = 0.35) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 200, damping: 18 })
  const sy = useSpring(y, { stiffness: 200, damping: 18 })

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const onMove = (e) => {
      const r = el.getBoundingClientRect()
      const cx = r.left + r.width / 2
      const cy = r.top + r.height / 2
      x.set((e.clientX - cx) * strength)
      y.set((e.clientY - cy) * strength)
    }
    const onLeave = () => { x.set(0); y.set(0) }
    el.addEventListener('mousemove', onMove)
    el.addEventListener('mouseleave', onLeave)
    return () => { el.removeEventListener('mousemove', onMove); el.removeEventListener('mouseleave', onLeave) }
  }, [])

  return { ref, style: { x: sx, y: sy } }
}

// ── HOME PAGE ──────────────────────────────────────────────────────────────

const WORDS = ['Perform.', 'Create.', 'Transform.', 'Connect.']

function Hero() {
  const [wordIdx, setWordIdx] = useState(0)
  const [fade, setFade] = useState(true)
  const heroRef = useRef(null)
  const { scrollY } = useScroll()
  // parallax layers
  const bgY   = useTransform(scrollY, [0, 600], [0, 120])
  const textY = useTransform(scrollY, [0, 600], [0, 60])
  const opacityOut = useTransform(scrollY, [0, 400], [1, 0])

  // cursor reactive glow inside hero
  const mouseX = useMotionValue(0.5)
  const mouseY = useMotionValue(0.5)
  useEffect(() => {
    const onMove = (e) => {
      const r = heroRef.current?.getBoundingClientRect()
      if (!r) return
      mouseX.set((e.clientX - r.left) / r.width)
      mouseY.set((e.clientY - r.top)  / r.height)
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])
  const glowX = useSpring(useTransform(mouseX, [0,1], ['5%','85%']), { stiffness: 60, damping: 20 })
  const glowY = useSpring(useTransform(mouseY, [0,1], ['5%','85%']), { stiffness: 60, damping: 20 })

  useEffect(() => {
    const t = setInterval(() => {
      setFade(false)
      setTimeout(() => { setWordIdx(i => (i + 1) % WORDS.length); setFade(true) }, 350)
    }, 2200)
    return () => clearInterval(t)
  }, [])

  // particles
  const particles = Array.from({ length: 18 }, (_, i) => i)

  return (
    <section className="hero" id="home" ref={heroRef}>
      {/* parallax bg */}
      <motion.div className="hero__bg" style={{ y: bgY }} />
      <div className="hero__overlay" />

      {/* cursor-reactive glow */}
      <motion.div
        className="hero__cursor-glow"
        style={{ left: glowX, top: glowY }}
      />

      {/* floating particles */}
      <div className="hero__particles" aria-hidden="true">
        {particles.map(i => (
          <motion.span
            key={i}
            className="hero__particle"
            style={{
              left: `${5 + (i * 23 + i * i * 3) % 90}%`,
              top:  `${10 + (i * 17 + i * i * 5) % 80}%`,
              width:  `${2 + (i % 3)}px`,
              height: `${2 + (i % 3)}px`,
            }}
            animate={{
              y: [0, -(20 + (i % 3) * 15), 0],
              opacity: [0, 0.6, 0],
              scale: [0.5, 1.2, 0.5],
            }}
            transition={{
              duration: 3 + (i % 4),
              repeat: Infinity,
              delay: i * 0.3,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* content with scroll parallax */}
      <motion.div className="hero__content" style={{ y: textY, opacity: opacityOut }}>
        <motion.span
          className="hero__eyebrow"
          initial={{ opacity: 0, x: -50, filter: 'blur(8px)' }}
          animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          Borivali's Creative Hub
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, scale: 0.85, filter: 'blur(16px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          A Space to<br />
          <span className={`hero__word${fade ? ' hero__word--in' : ' hero__word--out'}`}>{WORDS[wordIdx]}</span>
        </motion.h1>

        <motion.p
          className="hero__sub"
          initial={{ opacity: 0, y: 28, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.7, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          Performing arts workshops, space rental &amp; creative experiences — all under one roof.
        </motion.p>

        <motion.div
          className="hero__btns"
          initial={{ opacity: 0, y: 36, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.75, ease: [0.34, 1.56, 0.64, 1] }}
        >
          <HeroMagneticBtn href={WA_LINK} primary><i className="fab fa-whatsapp" /> Book Now</HeroMagneticBtn>
          <HeroMagneticBtn to="/services">Explore Services</HeroMagneticBtn>
        </motion.div>
      </motion.div>

      <motion.div className="hero__scroll-hint" style={{ opacity: opacityOut }}>
        <motion.i
          className="fas fa-chevron-down hero__scroll-arrow"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </section>
  )
}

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

// Stats — count-up numbers + rotate-in from bottom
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
    { num: '4+',  label: 'Art Forms' },
    { num: '400', label: 'Sq Ft Space' },
    { num: '∞',   label: 'Curiosity' },
  ]
  return (
    <section className="stats-bar" ref={ref}>
      {stats.map((s, i) => (
        <motion.div
          key={s.label}
          className="stats-bar__item"
          initial={{ opacity: 0, rotateX: 70, y: 40 }}
          animate={isInView ? { opacity: 1, rotateX: 0, y: 0 } : {}}
          transition={{ duration: 0.65, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ scale: 1.08, y: -6, zIndex: 2 }}
          style={{ transformPerspective: 600 }}
        >
          <span className="stats-bar__num"><CountUp target={s.num} /></span>
          <span className="stats-bar__label">{s.label}</span>
        </motion.div>
      ))}
    </section>
  )
}

const STORY_PANELS = [
  {
    tag: 'Our Beginning',
    heading: 'Born from a belief that every human is born to create.',
    body: 'Tucked in the heart of Borivali, The Curious Curtain started as a dream — a warm, intimate space where stories come alive and creativity has no ceiling.',
    img: `${BASE}StudioGallary/TCC_group.jpeg`,
    pos: 'top center',
    fit: 'cover',
  },
  {
    tag: 'Our Space',
    heading: 'A 400 sq ft stage that feels like home.',
    body: 'With 25 seats, a proper stage, AC, and a cozy vibe — our venue is perfect for open mics, intimate shows, workshops, shoots, and small gatherings.',
    img: `${BASE}tcc_space.jpg`,
    pos: 'top center',
    fit: 'cover',
  },
  {
    tag: 'Our Programs',
    heading: 'From theatre to dance, music to voice.',
    body: 'We run transformative workshops for kids, teens, and adults. No prior experience needed — just curiosity and the willingness to show up.',
    img: `${BASE}music.png`,
    pos: 'center center',
    fit: 'fill',
  },
  {
    tag: 'Our Founder',
    heading: 'Guided by Trupti Gaikwad.',
    body: 'A trained actress, theatre practitioner, and educator driven by emotional intelligence and child psychology. Her mission: make performing arts accessible to every human being.',
    img: `${BASE}trupti_home.png`,
    pos: 'center center',
    fit: 'cover',
  },
]

function StoryScroller() {
  const [active, setActive] = useState(0)
  const [animating, setAnimating] = useState(false)
  const N = STORY_PANELS.length
  const timerRef = useRef(null)
  const ref = useRef(null)
  const isInView = useFramerInView(ref, { once: true, margin: '-60px' })

  const resetTimer = () => {
    clearInterval(timerRef.current)
    timerRef.current = setInterval(() => navigate(1), 5000)
  }
  const navigate = (direction) => {
    if (animating) return
    setAnimating(true)
    setTimeout(() => { setActive(i => (i + direction + N) % N); setAnimating(false) }, 400)
    resetTimer()
  }
  const goTo = (idx) => {
    if (idx === active || animating) return
    setAnimating(true)
    setTimeout(() => { setActive(idx); setAnimating(false) }, 400)
    resetTimer()
  }
  useEffect(() => {
    timerRef.current = setInterval(() => navigate(1), 5000)
    return () => clearInterval(timerRef.current)
  }, [])

  return (
    <section className="story section" ref={ref}>
      <motion.div
        className="story__head"
        initial={{ opacity: 0, y: 24 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <span className="section-tag">Our Story</span>
      </motion.div>

      <motion.div
        className="story__carousel"
        initial={{ opacity: 0, y: 48, scale: 0.97 }}
        animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
        transition={{ duration: 0.75, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="story__slides">
          {STORY_PANELS.map((p, i) => (
            <div key={i} className={`story__slide${i === active ? ' story__slide--active' : ''}`}>
              <img src={p.img} alt={p.tag} className="story__slide-img" style={{ objectPosition: p.pos || 'top center', objectFit: p.fit || 'cover' }} />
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
          {STORY_PANELS.map((_, i) => (
            <button key={i} onClick={() => goTo(i)} className={`story__dot${i === active ? ' story__dot--active' : ''}`} aria-label={`Panel ${i + 1}`} />
          ))}
        </div>
        <div className="story__progress">
          <div className="story__progress-fill" style={{ width: `${(active + 1) / N * 100}%` }} />
        </div>
      </motion.div>
    </section>
  )
}

const HOME_SERVICES = [
  { img: `${BASE}space_rental_home.png`, icon: 'fa-door-open',    title: 'Space Rental', desc: 'Open mics, workshops, shoots, intimate shows & small gatherings.', to: '/studio' },
  { img: `${BASE}acting_home.png`,       icon: 'fa-masks-theater', title: 'Acting',       desc: 'Stage & screen acting, character building, theatre production.',   to: '/services' },
  { img: `${BASE}dance_home.png`,        icon: 'fa-music',         title: 'Dance',        desc: 'Bollywood, Hip Hop, Kathak, Bharatnatyam, Freestyle & Folk Dance.',               to: '/services' },
  { img: `${BASE}voice_home.png`,        icon: 'fa-microphone',    title: 'Voice & Speech', desc: 'Voice projection, diction, expressive reading & voice acting.',  to: '/services' },
]

// Service cards — 3D mouse tilt
function TiltCard({ children, className, style }) {
  const ref = useRef(null)
  const rotateX = useMotionValue(0)
  const rotateY = useMotionValue(0)
  const srx = useSpring(rotateX, { stiffness: 200, damping: 20 })
  const sry = useSpring(rotateY, { stiffness: 200, damping: 20 })

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect()
    const cx = r.left + r.width / 2
    const cy = r.top + r.height / 2
    rotateY.set(((e.clientX - cx) / (r.width / 2)) * 12)
    rotateX.set(-((e.clientY - cy) / (r.height / 2)) * 10)
  }
  const onLeave = () => { rotateX.set(0); rotateY.set(0) }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 800, ...style }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

function HomeServices() {
  const ref = useRef(null)
  const isInView = useFramerInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="services section" ref={ref}>
      <motion.div
        className="services__header"
        initial={{ opacity: 0, y: 32, filter: 'blur(8px)' }}
        animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <span className="section-tag">What We Offer</span>
        <h2>Programs &amp; Spaces</h2>
        <p>Not just performance — transformation. Every program is designed to help you rediscover your voice, confidence, and creative self.</p>
      </motion.div>

      <div className="services__grid">
        {HOME_SERVICES.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 70, rotate: i % 2 === 0 ? -5 : 5 }}
            animate={isInView ? { opacity: 1, y: 0, rotate: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 + i * 0.1, ease: [0.34, 1.2, 0.64, 1] }}
          >
            <TiltCard style={{ display: 'block' }}>
              <Link to={s.to} className="service-card">
                <div className="service-card__img">
                  <img src={s.img} alt={s.title} />
                  <div className="service-card__overlay">
                    <i className={`fas ${s.icon}`} />
                  </div>
                  {/* shine sweep */}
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

      <motion.div
        className="services__cta"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={isInView ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 0.5, delay: 0.55, ease: [0.34, 1.56, 0.64, 1] }}
      >
        <motion.div whileHover={{ scale: 1.06, y: -4 }} whileTap={{ scale: 0.97 }}>
          <Link to="/services" className="btn btn--primary">View All Services</Link>
        </motion.div>
      </motion.div>
    </section>
  )
}

// Reel — text typewriter-style reveal, phone drops in from top
function ReelPreview() {
  const ref = useRef(null)
  const isInView = useFramerInView(ref, { once: true, margin: '-80px' })
  const [loaded, setLoaded] = useState(false)

  return (
    <section className="reel-section section" ref={ref}>
      <motion.div
        className="reel-section__text"
        initial={{ opacity: 0, x: -50 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
      >
        <span className="section-tag">See Us Live</span>
        <h2>Watch Our Space in Action</h2>
        <p>Get a real feel of The Curious Curtain — the energy, the stage, the vibe. Watch our latest reel and imagine your next event here.</p>
        <div className="reel-section__actions">
          <motion.a
            href="https://www.instagram.com/reel/DK6dCFQzhiZ/"
            target="_blank" rel="noopener noreferrer"
            className="btn btn--primary"
            whileHover={{ scale: 1.05, y: -3 }} whileTap={{ scale: 0.97 }}
          >
            <i className="fab fa-instagram" /> Watch on Instagram
          </motion.a>
          <motion.a
            href="https://www.instagram.com/the.curiouscurtain/"
            target="_blank" rel="noopener noreferrer"
            className="btn btn--outline-dark"
            whileHover={{ scale: 1.04, y: -3 }} whileTap={{ scale: 0.97 }}
          >
            Follow Us
          </motion.a>
        </div>
      </motion.div>

      {/* phone drops in from above with bounce */}
      <motion.div
        className="reel-section__phone"
        initial={{ opacity: 0, y: -80, rotate: -6 }}
        animate={isInView ? { opacity: 1, y: 0, rotate: 0 } : {}}
        transition={{ duration: 0.9, delay: 0.2, ease: [0.34, 1.4, 0.64, 1] }}
      >
        <div className="phone-mockup">
          <div className="phone-mockup__btn phone-mockup__btn--power" />
          <div className="phone-mockup__btn phone-mockup__btn--vol-up" />
          <div className="phone-mockup__btn phone-mockup__btn--vol-down" />
          <div className="phone-mockup__body">
            <div className="phone-mockup__top">
              <div className="phone-mockup__speaker" />
              <div className="phone-mockup__camera" />
            </div>
            <div className="phone-mockup__screen">
              <div className="phone-mockup__status">
                <span>9:41</span>
                <div className="phone-mockup__status-icons">
                  <i className="fas fa-signal" />
                  <i className="fas fa-wifi" />
                  <i className="fas fa-battery-three-quarters" />
                </div>
              </div>
              {isInView && (
                <iframe
                  src="https://www.instagram.com/reel/DK6dCFQzhiZ/embed/"
                  title="TCC Instagram Reel"
                  frameBorder="0" scrolling="no" allowTransparency
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture"
                  onLoad={() => setLoaded(true)}
                />
              )}
              {(!isInView || !loaded) && (
                <div className="phone-mockup__loader">
                  <i className="fab fa-instagram" />
                  <span>Loading reel…</span>
                </div>
              )}
            </div>
            <div className="phone-mockup__home" />
          </div>
          <div className="phone-mockup__glow" />
        </div>
      </motion.div>
    </section>
  )
}

// Founder — image morphs in with clip-path diamond reveal, text word-by-word
function HomeFounder() {
  const ref = useRef(null)
  const isInView = useFramerInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="founder section" ref={ref}>
      {/* image: clip-path circle expand */}
      <motion.div
        className="founder__img"
        initial={{ opacity: 0, clipPath: 'circle(0% at 50% 50%)' }}
        animate={isInView ? { opacity: 1, clipPath: 'circle(75% at 50% 50%)' } : {}}
        transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
      >
        <img src={`${BASE}trupti_home.png`} alt="Trupti Gaikwad" />
        <div className="founder__badge">Founder &amp; Facilitator</div>
      </motion.div>

      {/* text: each block cascades down */}
      <div className="founder__text">
        {[
          { el: 'span', cls: 'section-tag', content: 'Meet the Heart Behind TCC', delay: 0.2 },
          { el: 'h2',   cls: '',            content: 'Trupti Gaikwad',             delay: 0.35 },
        ].map(({ el: El, cls, content, delay }) => (
          <motion.div
            key={content}
            initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
            animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
            transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
          >
            <El className={cls || undefined}>{content}</El>
          </motion.div>
        ))}

        <motion.blockquote
          className="founder__quote"
          initial={{ opacity: 0, x: -30, borderLeftColor: 'transparent' }}
          animate={isInView ? { opacity: 1, x: 0, borderLeftColor: 'var(--orange)' } : {}}
          transition={{ duration: 0.7, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          "My dream is to make performing arts accessible, therapeutic, and essential — not just for performers, but for every human being."
        </motion.blockquote>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
          style={{ color: 'var(--text)', marginBottom: '32px', lineHeight: 1.8 }}
        >
          A trained actress, seasoned theatre practitioner, and educator driven by emotional intelligence and child psychology. Every session she leads is both impactful and deeply human.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.88 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
        >
          <motion.div whileHover={{ scale: 1.05, y: -3 }} whileTap={{ scale: 0.97 }}>
            <Link to="/about" className="btn btn--primary">Read Her Story</Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

// Quote — letter-by-letter reveal using clip-path
function Quote() {
  const ref = useRef(null)
  const isInView = useFramerInView(ref, { once: true, margin: '-60px' })

  return (
    <section className="quote" ref={ref}>
      <motion.blockquote
        initial={{ opacity: 0, scale: 0.94, filter: 'blur(10px)' }}
        animate={isInView ? { opacity: 1, scale: 1, filter: 'blur(0px)' } : {}}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      >
        "Whether you're hosting, rehearsing, or revealing something new — we're eager to connect with you."
      </motion.blockquote>
    </section>
  )
}

// Home CTA — scroll-driven parallax + magnetic buttons
function HomeCTA() {
  const ref = useRef(null)
  const isInView = useFramerInView(ref, { once: true, margin: '-60px' })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['-10%', '10%'])

  const mag1 = useMagnetic(0.45)
  const mag2 = useMagnetic(0.45)

  return (
    <section className="home-cta section" ref={ref} style={{ overflow: 'hidden' }}>
      {/* parallax background orb */}
      <motion.div className="home-cta__orb" style={{ y: bgY }} aria-hidden="true" />

      <div className="home-cta__inner">
        <motion.span
          className="section-tag"
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          style={{ display: 'inline-flex', justifyContent: 'center', marginBottom: '16px' }}
        >
          Ready to Begin?
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 28, filter: 'blur(8px)' }}
          animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          Book the Space or Join a Workshop
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.22 }}
          style={{ color: 'var(--text)', fontSize: '1.05rem', marginBottom: '36px' }}
        >
          Whether you're an artist, a dreamer, or just curious — there's a place for you here.
        </motion.p>

        <motion.div
          className="home-cta__btns"
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.35 }}
        >
          <motion.div ref={mag1.ref} style={mag1.style}>
            <motion.a
              href={WA_LINK}
              className="btn btn--primary btn--lg"
              whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.96 }}
            >
              <i className="fab fa-whatsapp" /> Let's Connect
            </motion.a>
          </motion.div>
          <motion.div ref={mag2.ref} style={mag2.style}>
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
              <Link to="/services" className="btn btn--outline-dark btn--lg">Browse Programs</Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

function HomePage() {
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

// ── ABOUT PAGE ─────────────────────────────────────────────────────────────

const ABOUT_OFFERS = [
  {
    tag: 'Venue',
    title: 'Space Rental',
    desc: 'Our intimate 25-seat venue, complete with a stage and cozy ambiance, is perfect for:',
    img: `${BASE}aboutme_space.jpg`,
    icon: 'fa-door-open',
    color: '#FD9800',
    items: ['Open Mic', 'Stand-up Comedy', 'Small Gatherings', 'Poetry Reading', 'Intimate Theatre Shows'],
    reverse: false,
  },
  {
    tag: 'Programs',
    title: 'Programs for Transformation',
    desc: "We welcome everyone — kids exploring their talents, teens finding their voice, and adults embracing new skills. If you're curious, you belong here.",
    img: `${BASE}aboutme_camp.jpg`,
    icon: 'fa-star',
    color: '#a259f7',
    items: ['Acting Classes', 'Dance Classes', 'Music Classes', 'Voice & Speech Training'],
    reverse: true,
  },
]

// About-specific Framer Motion variants
const curtainReveal = {
  hidden: { clipPath: 'inset(0 100% 0 0)', opacity: 1 },
  visible: { clipPath: 'inset(0 0% 0 0)', opacity: 1, transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] } },
}
const flipCard = {
  hidden: { opacity: 0, rotateY: -35, transformPerspective: 800, y: 24 },
  visible: { opacity: 1, rotateY: 0, transformPerspective: 800, y: 0, transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] } },
}
const zoomOut = {
  hidden: { opacity: 0, scale: 1.18 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.85, ease: [0.4, 0, 0.2, 1] } },
}
const blurDown = {
  hidden: { opacity: 0, y: -28, filter: 'blur(10px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] } },
}
const scalePopItem = {
  hidden: { opacity: 0, scale: 0.75 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.38, ease: [0.34, 1.56, 0.64, 1] } },
}
const staggerPop = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.35 } },
}

function AboutOfferRow({ offer, index }) {
  const ref = useRef(null)
  const isInView = useFramerInView(ref, { once: true, margin: '-80px' })
  const isReverse = offer.reverse

  return (
    <section
      ref={ref}
      className={`svc-row section${isReverse ? ' svc-row--reverse' : ''}`}
      style={{ position: 'relative', overflow: 'hidden' }}
    >
      <span className="svc-row__bg-num">0{index + 1}</span>

      {/* Text */}
      <motion.div
        className="svc-row__text"
        variants={isReverse ? fadeRight : fadeLeft}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        <div className="svc-row__icon-wrap" style={{ '--svc-color': offer.color }}>
          <i className={`fas ${offer.icon}`} />
        </div>
        <span className="section-tag">{offer.tag}</span>
        <h2>{offer.title}</h2>
        <p>{offer.desc}</p>
        <motion.ul
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {offer.items.map(item => (
            <motion.li key={item} variants={listItem}>
              <span className="svc-row__bullet" style={{ background: offer.color }} />
              {item}
            </motion.li>
          ))}
        </motion.ul>
        <motion.a
          href={WA_LINK}
          className="btn btn--primary svc-row__cta"
          target="_blank"
          rel="noopener noreferrer"
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          whileHover={{ scale: 1.05, y: -3 }}
          whileTap={{ scale: 0.97 }}
          transition={{ delay: 0.6 }}
        >
          <i className="fab fa-whatsapp" /> Enquire Now
        </motion.a>
      </motion.div>

      {/* Image */}
      <motion.div
        className="svc-row__img-wrap"
        variants={isReverse ? fadeLeft : fadeRight}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        style={{ '--svc-color': offer.color }}
      >
        <motion.div
          className="svc-row__img-inner"
          whileHover={{ scale: 1.03 }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        >
          <img src={offer.img} alt={offer.title} />
          <div className="svc-row__img-overlay" />
          <div className="svc-row__img-badge">
            <i className={`fas ${offer.icon}`} style={{ color: offer.color }} />
            <span>{offer.title}</span>
          </div>
        </motion.div>
        <div className="svc-row__glow" />
      </motion.div>
    </section>
  )
}

function AboutPage() {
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

      {/* ── Hero — curtain wipe image, word-by-word text ── */}
      <section className="page-hero about-page-hero section" ref={heroRef}>
        <div className="page-hero__inner">
          <div className="page-hero__text">
            {[
              { el: 'span', cls: 'section-tag', text: 'Who We Are', delay: 0 },
              { el: 'h2', text: 'About Us', delay: 0.1 },
              { el: 'p', text: "Tucked away in the heart of Borivali, The Curious Curtain is a cozy haven where everyone can create, connect, and grow. With a warm 25-seat space, we're here to bring your stories to life through performances and transformative workshops.", delay: 0.25 },
            ].map(({ el: El, cls, text, delay }) => (
              <motion.div
                key={text.slice(0, 10)}
                initial={{ opacity: 0, y: 32, filter: 'blur(8px)' }}
                animate={isHeroInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
                transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
              >
                <El className={cls}>{text}</El>
              </motion.div>
            ))}
          </div>

          {/* curtain wipe */}
          <motion.div
            className="page-hero__img"
            variants={curtainReveal}
            initial="hidden"
            animate={isHeroInView ? 'visible' : 'hidden'}
            transition={{ delay: 0.1 }}
          >
            <motion.img
              src={`${BASE}tcc_aboutme.jpg`}
              alt="The Curious Curtain"
              whileHover={{ scale: 1.04, filter: 'brightness(1.08)' }}
              transition={{ duration: 0.5 }}
              style={{ borderRadius: 'var(--radius)', width: '100%', objectFit: 'cover', aspectRatio: '4/3', display: 'block', boxShadow: 'var(--shadow-lg)' }}
            />
          </motion.div>
        </div>
      </section>

      {/* ── Story + Mission — flip cards ── */}
      <section className="about-story section" ref={storyRef}>
        {[
          { icon: 'fa-book-open', color: '#FD9800', tag: 'Our Story', h2: 'Born to Create', p: "Founded by Trupti Gaikwad, The Curious Curtain was born from a belief that every human is born to create. In a world that often prioritizes results over expression, Trupti envisioned a space where creativity, emotion, and imagination are nurtured and celebrated. This is more than a venue — it's a community for dreamers, artists, and learners.", delay: 0 },
          { icon: 'fa-heart', color: '#a259f7', tag: 'Our Mission', h2: 'Inclusive by Design', p: "At The Curious Curtain, we provide an inclusive space where everyone — children, teens, and adults — can rediscover their inner voice, confidence, and emotional balance. No prior experience needed, just curiosity!", delay: 0.18 },
        ].map(({ icon, color, tag, h2, p, delay }) => (
          <motion.div
            key={tag}
            className="about-story__col about-story__card"
            variants={flipCard}
            initial="hidden"
            animate={isStoryInView ? 'visible' : 'hidden'}
            transition={{ delay }}
            whileHover={{ y: -6, boxShadow: `0 24px 56px rgba(0,0,0,0.35), 0 0 0 1px ${color}33` }}
          >
            <div className="about-story__card-icon" style={{ background: `${color}22`, borderColor: `${color}44`, color }}>
              <i className={`fas ${icon}`} />
            </div>
            <span className="section-tag">{tag}</span>
            <h2>{h2}</h2>
            <p>{p}</p>
          </motion.div>
        ))}
      </section>

      {/* ── What we offer heading ── */}
      <section className="section about-offer-heading" style={{ textAlign: 'center', paddingTop: 0, paddingBottom: 50, fontSize: 25}} ref={headingRef}>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isHeadingInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
        >
          <span className="section-tag" style={{ justifyContent: 'center' }}>Explore</span>
          <h2>What we offer</h2>
        </motion.div>
      </section>

      {/* ── Offer rows ── */}
      {ABOUT_OFFERS.map((offer, i) => (
        <AboutOfferRow key={offer.title} offer={offer} index={i} />
      ))}

      {/* ── CTA with pulse ring ── */}
      <section className="contact-cta section" ref={ctaRef}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isCtaInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 style={{ marginBottom: '12px', color: 'var(--white)' }}>Join Us</h2>
          <p style={{ marginBottom: '28px', color: 'var(--text)' }}>Ready to perform, learn, or grow?<br />Book our space or join a workshop today!</p>
          <div className="about-cta-pulse-wrap">
            <motion.div
              className="about-cta-pulse-ring"
              animate={isCtaInView ? { scale: [1, 1.5, 1.8], opacity: [0.5, 0.2, 0] } : {}}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut', delay: 0.5 }}
            />
            <motion.a
              href={WA_LINK}
              className="btn btn--primary btn--lg"
              whileHover={{ scale: 1.06, y: -4 }}
              whileTap={{ scale: 0.96 }}
            >Connect</motion.a>
          </div>
        </motion.div>
      </section>
    </main>
  )
}

// ── SERVICES PAGE ──────────────────────────────────────────────────────────

const SERVICES_LIST = [
  {
    title: 'Acting Classes',
    desc: 'Master the art of performance on stage and screen.',
    img: `${BASE}acting.jpg`,
    items: ['Stage Acting', 'Screen Acting', 'Character Building', 'Content Development', 'Theatre Production'],
    icon: 'fa-masks-theater',
    color: '#e05c2a',
    reverse: false,
  },
  {
    title: 'Dance Classes',
    desc: 'Move to the rhythm of your choice.',
    img: `${BASE}dance.jpg`,
    items: ['Bollywood', 'Hip Hop', 'Freestyle', 'Folk Dance', 'Kathak'],
    icon: 'fa-music',
    color: '#a259f7',
    reverse: true,
  },
  {
    title: 'Music Classes',
    desc: 'Find your voice and understand melody.',
    img: `${BASE}music.jpg`,
    items: ['Light Vocal', 'Voice Modulation', 'Basic Music Theory'],
    icon: 'fa-headphones',
    color: '#1db6a0',
    reverse: false,
  },
  {
    title: 'Voice & Speech Training',
    desc: 'Speak with confidence and clarity.',
    img: `${BASE}voice.jpg`,
    items: ['Voice Projection', 'Voice Acting', 'Diction & Clarity', 'Expressive Reading'],
    icon: 'fa-microphone',
    color: '#f7c948',
    reverse: true,
  },
  {
    title: 'Space Rental',
    desc: 'Our intimate 25-seat venue, complete with a stage and cozy ambiance, is perfect for:',
    img: `${BASE}tcc_aboutme.jpg`,
    items: ['Open Mic', 'Stand-up Comedy', 'Small Gatherings', 'Poetry Reading', 'Intimate Theatre Shows'],
    icon: 'fa-door-open',
    color: '#FD9800',
    reverse: false,
  },
]

// Framer Motion variants
const fadeUp = {
  hidden: { opacity: 0, y: 48 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
}
const fadeLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
}
const fadeRight = {
  hidden: { opacity: 0, x: 60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
}
const scaleUp = {
  hidden: { opacity: 0, scale: 0.88 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
}
const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.3 } },
}
const listItem = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: 'easeOut' } },
}

function ServiceRow({ service, index }) {
  const ref = useRef(null)
  const isInView = useFramerInView(ref, { once: true, margin: '-80px' })
  const isReverse = service.reverse

  return (
    <section
      ref={ref}
      className={`svc-row section${isReverse ? ' svc-row--reverse' : ''}`}
      style={{ position: 'relative', overflow: 'hidden' }}
    >
      {/* Subtle background number */}
      <span className="svc-row__bg-num">0{index + 1}</span>

      {/* Text side */}
      <motion.div
        className="svc-row__text"
        variants={isReverse ? fadeRight : fadeLeft}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        <div className="svc-row__icon-wrap" style={{ '--svc-color': service.color }}>
          <i className={`fas ${service.icon}`} />
        </div>
        <span className="section-tag">{service.title}</span>
        <h2>{service.title}</h2>
        <p>{service.desc}</p>
        <motion.ul
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {service.items.map(item => (
            <motion.li key={item} variants={listItem}>
              <span className="svc-row__bullet" style={{ background: service.color }} />
              {item}
            </motion.li>
          ))}
        </motion.ul>
        <motion.a
          href={WA_LINK}
          className="btn btn--primary svc-row__cta"
          target="_blank"
          rel="noopener noreferrer"
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          whileHover={{ scale: 1.05, y: -3 }}
          whileTap={{ scale: 0.97 }}
          transition={{ delay: 0.6 }}
        >
          <i className="fab fa-whatsapp" /> Enquire Now
        </motion.a>
      </motion.div>

      {/* Image side */}
      <motion.div
        className="svc-row__img-wrap"
        variants={isReverse ? fadeLeft : fadeRight}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        style={{ '--svc-color': service.color }}
      >
        <motion.div
          className="svc-row__img-inner"
          whileHover={{ scale: 1.03 }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        >
          <img src={service.img} alt={service.title} />
          <div className="svc-row__img-overlay" />
          <div className="svc-row__img-badge">
            <i className={`fas ${service.icon}`} />
            <span>{service.title}</span>
          </div>
        </motion.div>
        <div className="svc-row__glow" />
      </motion.div>
    </section>
  )
}

function ServicesPage() {
  const heroRef = useRef(null)
  const isHeroInView = useFramerInView(heroRef, { once: true })

  return (
    <main className="page-main">

      {/* ── Hero ── */}
      <section className="services-page-hero section" ref={heroRef}>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={isHeroInView ? 'visible' : 'hidden'}
          className="services-page-hero__inner"
        >
          <span className="section-tag">What We Offer</span>
          <h2 style={{ color: 'var(--white)', fontSize: 'clamp(2.4rem,5vw,3.6rem)' }}>Our Services</h2>
          <p style={{ color: 'var(--text)', maxWidth: '540px', margin: '0 auto' }}>
            From stage to screen, rhythm to voice — every program is designed to help you grow.
          </p>
        </motion.div>

        {/* Floating icons in hero */}
        <div className="services-hero-icons" aria-hidden="true">
          {['fa-masks-theater','fa-music','fa-headphones','fa-microphone','fa-door-open'].map((icon, i) => (
            <motion.span
              key={icon}
              className="services-hero-icon"
              animate={{ y: [0, -14, 0], opacity: [0.12, 0.22, 0.12] }}
              transition={{ duration: 3 + i * 0.7, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }}
            >
              <i className={`fas ${icon}`} />
            </motion.span>
          ))}
        </div>
      </section>

      {/* ── Service rows ── */}
      {SERVICES_LIST.map((s, i) => <ServiceRow key={s.title} service={s} index={i} />)}

      {/* ── CTA ── */}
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

// ── STUDIO PAGE ────────────────────────────────────────────────────────────

function StudioPage() {
  const [ref1, v1] = useInView()
  const [ref2, v2] = useInView()
  const [ref3, v3] = useInView()

  const AMENITIES = [
    { icon: `${BASE}ac_org.svg`, label: 'AC' },
    { icon: `${BASE}area_org.svg`, label: '400 sq ft' },
    { icon: `${BASE}metro_org.svg`, label: 'Near Metro' },
    { icon: `${BASE}washroom_orange.svg`, label: 'Washroom' },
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
          {[
            { src: `${BASE}StudioGallary/TCC_group.jpeg`,                            alt: 'TCC Group' },
            { src: `${BASE}StudioGallary/TCC_workshop.jpeg`,                          alt: 'Workshop' },
            { src: `${BASE}StudioGallary/TCC_Clay_workshop.jpeg`,                     alt: 'Clay Workshop' },
            { src: `${BASE}StudioGallary/WhatsApp Image 2026-12-17 at 2.11.18 PM.jpeg`, alt: 'Session' },
            { src: `${BASE}StudioGallary/WhatsApp Image 2026-12-17 at 2.11.20 PM.jpeg`, alt: 'Session' },
            { src: `${BASE}StudioGallary/WhatsApp Image 2026-12-17 at 2.11.21 PM.jpeg`, alt: 'Session' },
            { src: `${BASE}StudioGallary/WhatsApp Image 2026-12-17 at 2.11.21 PM (1).jpeg`, alt: 'Session' },
            { src: `${BASE}StudioGallary/WhatsApp Image 2026-12-17 at 2.11.22 PM.jpeg`, alt: 'Session' },
            { src: `${BASE}StudioGallary/WhatsApp Image 2026-12-17 at 2.11.22 PM (1).jpeg`, alt: 'Session' },
            { src: `${BASE}StudioGallary/WhatsApp Image 2026-12-17 at 2.11.23 PM (2).jpeg`, alt: 'Session' },
            { src: `${BASE}StudioGallary/WhatsApp Image 2026-12-17 at 2.11.24 PM.jpeg`, alt: 'Performance' },
            { src: `${BASE}StudioGallary/music.png`,                                  alt: 'Music' },
          ].map((img, i) => (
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

// ── CONTACT PAGE ───────────────────────────────────────────────────────────

function ContactPage() {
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
              <div className="contact-card__icon">
                <i className={`fas ${card.icon}`} />
              </div>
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
            <a href="https://www.facebook.com/profile.php?id=100086220636612" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <i className="fab fa-facebook-f" />
            </a>
            <a href="https://www.instagram.com/the.curiouscurtain/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <i className="fab fa-instagram" />
            </a>
          </div>
        </div>

        <div className={`contact-cta-btn${vCards ? ' animate-in' : ''}`} style={{ textAlign: 'center', marginTop: '40px', animationDelay: '0.5s' }}>
          <a href={WA_LINK} className="btn btn--primary btn--lg" target="_blank" rel="noopener noreferrer">
            <i className="fab fa-whatsapp" /> Chat on WhatsApp
          </a>
        </div>
      </section>

      {/* ── Map ── */}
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
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
            <a
              href="https://maps.app.goo.gl/CwM5X1JuHGthwRu86"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-map__btn"
            >
              <i className="fas fa-directions" /> Get Directions
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}

// ── SHARED ─────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__grid">
        <div className="footer__col">
          <img src={`${BASE}logo_footer.png`} alt="The Curious Curtain" />
        </div>
        <div className="footer__col">
          <p>Space available for rent and performing arts.</p>
        </div>
        <div className="footer__col">
          <h3>LET'S TALK</h3>
          <p>the.curiouscurtain@gmail.com</p>
        </div>
        <div className="footer__col">
          <h3>STAY CONNECTED</h3>
          <div className="footer__social">
            <a href="https://www.facebook.com/profile.php?id=100086220636612" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <i className="fab fa-facebook-f" />
            </a>
            <a href="https://www.instagram.com/the.curiouscurtain/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <i className="fab fa-instagram" />
            </a>
            <a href="https://www.youtube.com/@thecuriouscurtain" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
              <i className="fab fa-youtube" />
            </a>
          </div>
        </div>
      </div>
      <div className="footer__bottom">
        <span>Copyright © 2026 The Curious Curtain</span>
        <span>Powered by The Curious Curtain</span>
      </div>
    </footer>
  )
}

function WhatsAppBubble() {
  return (
    <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="wa-bubble" aria-label="Chat on WhatsApp">
      <svg viewBox="0 0 24 24" width="28" height="28" fill="white">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.884 3.485" />
      </svg>
      <span>Chat with us</span>
    </a>
  )
}

export default function App() {
  return (
    <HashRouter>
      <CursorGlow />
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/studio" element={<StudioPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
      <Footer />
      <WhatsAppBubble />
    </HashRouter>
  )
}
