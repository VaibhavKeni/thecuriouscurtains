import { useState, useEffect, useRef } from 'react'
import { HashRouter, Routes, Route, Link, NavLink, useLocation } from 'react-router-dom'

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

// ── HOME PAGE ──────────────────────────────────────────────────────────────

const WORDS = ['Perform.', 'Create.', 'Transform.', 'Connect.']

function Hero() {
  const [wordIdx, setWordIdx] = useState(0)
  const [fade, setFade] = useState(true)
  useEffect(() => {
    const t = setInterval(() => {
      setFade(false)
      setTimeout(() => { setWordIdx(i => (i + 1) % WORDS.length); setFade(true) }, 350)
    }, 2200)
    return () => clearInterval(t)
  }, [])
  return (
    <section className="hero" id="home">
      <div className="hero__bg" />
      <div className="hero__overlay" />
      <div className="hero__content fade-in">
        <span className="hero__eyebrow">Borivali's Creative Hub</span>
        <h1>A Space to<br /><span className={`hero__word${fade ? ' hero__word--in' : ' hero__word--out'}`}>{WORDS[wordIdx]}</span></h1>
        <p className="hero__sub">Performing arts workshops, space rental &amp; creative experiences — all under one roof.</p>
        <div className="hero__btns">
          <a href={WA_LINK} className="btn btn--primary"><i className="fab fa-whatsapp" /> Book Now</a>
          <Link to="/services" className="btn btn--outline">Explore Services</Link>
        </div>
      </div>
      <div className="hero__scroll-hint">
        <span>Scroll</span>
        <div className="hero__scroll-line" />
      </div>
    </section>
  )
}

function StatsBar() {
  const [ref, visible] = useInView(0.3)
  const stats = [
    { num: '25+', label: 'Seat Venue' },
    { num: '4+', label: 'Art Forms' },
    { num: '400', label: 'Sq Ft Space' },
    { num: '∞', label: 'Curiosity' },
  ]
  return (
    <section className="stats-bar" ref={ref}>
      {stats.map((s, i) => (
        <div key={s.label} className={`stats-bar__item${visible ? ' animate-in' : ''}`} style={{ animationDelay: `${i * 0.1}s` }}>
          <span className="stats-bar__num">{s.num}</span>
          <span className="stats-bar__label">{s.label}</span>
        </div>
      ))}
    </section>
  )
}

const STORY_PANELS = [
  {
    tag: 'Our Beginning',
    heading: 'Born from a belief that every human is born to create.',
    body: 'Tucked in the heart of Borivali, The Curious Curtain started as a dream — a warm, intimate space where stories come alive and creativity has no ceiling.',
    img: `${BASE}tcc_space.jpg`,
  },
  {
    tag: 'Our Space',
    heading: 'A 400 sq ft stage that feels like home.',
    body: 'With 25 seats, a proper stage, AC, and a cozy vibe — our venue is perfect for open mics, intimate shows, workshops, shoots, and small gatherings.',
    img: `${BASE}tcc_aboutme.jpg`,
  },
  {
    tag: 'Our Programs',
    heading: 'From theatre to dance, music to voice.',
    body: 'We run transformative workshops for kids, teens, and adults. No prior experience needed — just curiosity and the willingness to show up.',
    img: `${BASE}aboutme_camp.jpg`,
  },
  {
    tag: 'Our Founder',
    heading: 'Guided by Trupti Gaikwad.',
    body: 'A trained actress, theatre practitioner, and educator driven by emotional intelligence and child psychology. Her mission: make performing arts accessible to every human being.',
    img: `${BASE}trupti_home.png`,
  },
]

function StoryScroller() {
  const [active, setActive] = useState(0)
  const [dir, setDir] = useState(1) // 1 = forward, -1 = backward
  const [animating, setAnimating] = useState(false)
  const N = STORY_PANELS.length
  const timerRef = useRef(null)

  const resetTimer = () => {
    clearInterval(timerRef.current)
    timerRef.current = setInterval(() => navigate(1), 5000)
  }

  const navigate = (direction) => {
    if (animating) return
    setDir(direction)
    setAnimating(true)
    setTimeout(() => {
      setActive(i => (i + direction + N) % N)
      setAnimating(false)
    }, 400)
    resetTimer()
  }

  const goTo = (idx) => {
    if (idx === active || animating) return
    setDir(idx > active ? 1 : -1)
    setAnimating(true)
    setTimeout(() => {
      setActive(idx)
      setAnimating(false)
    }, 400)
    resetTimer()
  }

  useEffect(() => {
    timerRef.current = setInterval(() => navigate(1), 5000)
    return () => clearInterval(timerRef.current)
  }, [])

  return (
    <section className="story section">
      <div className="story__head">
        <span className="section-tag">Our Story</span>
      </div>

      {/* ── Main carousel ── */}
      <div className="story__carousel">

        {/* slides */}
        <div className="story__slides">
          {STORY_PANELS.map((p, i) => (
            <div
              key={i}
              className={`story__slide${i === active ? ' story__slide--active' : ''}`}
            >
              <img src={p.img} alt={p.tag} className="story__slide-img" />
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

        {/* arrows */}
        <button className="story__arrow story__arrow--prev" onClick={() => navigate(-1)} aria-label="Previous">
          <i className="fas fa-chevron-left" />
        </button>
        <button className="story__arrow story__arrow--next" onClick={() => navigate(1)} aria-label="Next">
          <i className="fas fa-chevron-right" />
        </button>

        {/* counter */}
        <div className="story__counter">
          <span className="story__counter-active">0{active + 1}</span>
          <span className="story__counter-sep" />
          <span className="story__counter-total">0{N}</span>
        </div>

        {/* dots */}
        <div className="story__dots">
          {STORY_PANELS.map((_, i) => (
            <button key={i} onClick={() => goTo(i)}
              className={`story__dot${i === active ? ' story__dot--active' : ''}`}
              aria-label={`Panel ${i + 1}`} />
          ))}
        </div>

        {/* progress bar */}
        <div className="story__progress">
          <div className="story__progress-fill" style={{ width: `${(active + 1) / N * 100}%` }} />
        </div>
      </div>

    </section>
  )
}

const HOME_SERVICES = [
  { img: `${BASE}space_rental_home.png`, icon: 'fa-door-open', title: 'Space Rental', desc: 'Open mics, workshops, shoots, intimate shows & small gatherings.', to: '/studio' },
  { img: `${BASE}acting_home.png`, icon: 'fa-masks-theater', title: 'Acting', desc: 'Stage & screen acting, character building, theatre production.', to: '/services' },
  { img: `${BASE}dance_home.png`, icon: 'fa-music', title: 'Dance', desc: 'Bollywood, Hip Hop, Kathak, Freestyle & Folk Dance.', to: '/services' },
  { img: `${BASE}voice_home.png`, icon: 'fa-microphone', title: 'Voice & Speech', desc: 'Voice projection, diction, expressive reading & voice acting.', to: '/services' },
]

function HomeServices() {
  const [ref, visible] = useInView()
  return (
    <section className="services section" ref={ref}>
      <div className={`services__header${visible ? ' animate-in' : ''}`}>
        <span className="section-tag">What We Offer</span>
        <h2>Programs &amp; Spaces</h2>
        <p>Not just performance — transformation. Every program is designed to help you rediscover your voice, confidence, and creative self.</p>
      </div>
      <div className="services__grid">
        {HOME_SERVICES.map((s, i) => (
          <Link key={s.title} to={s.to} className={`service-card${visible ? ' animate-in' : ''}`} style={{ animationDelay: `${0.1 + i * 0.1}s` }}>
            <div className="service-card__img">
              <img src={s.img} alt={s.title} />
              <div className="service-card__overlay">
                <i className={`fas ${s.icon}`} />
              </div>
            </div>
            <div className="service-card__body">
              <h4>{s.title}</h4>
              <p>{s.desc}</p>
              <span className="service-card__link">Learn more <i className="fas fa-arrow-right" /></span>
            </div>
          </Link>
        ))}
      </div>
      <div className="services__cta">
        <Link to="/services" className={`btn btn--primary${visible ? ' animate-in' : ''}`} style={{ animationDelay: '0.5s' }}>View All Services</Link>
      </div>
    </section>
  )
}

function ReelPreview() {
  const [ref, visible] = useInView(0.2)
  const [loaded, setLoaded] = useState(false)
  return (
    <section className="reel-section section" ref={ref}>
      <div className={`reel-section__text${visible ? ' animate-left' : ''}`}>
        <span className="section-tag">See Us Live</span>
        <h2>Watch Our Space in Action</h2>
        <p>Get a real feel of The Curious Curtain — the energy, the stage, the vibe. Watch our latest reel and imagine your next event here.</p>
        <div className="reel-section__actions">
          <a href="https://www.instagram.com/reel/DK6dCFQzhiZ/" target="_blank" rel="noopener noreferrer" className="btn btn--primary">
            <i className="fab fa-instagram" /> Watch on Instagram
          </a>
          <a href="https://www.instagram.com/the.curiouscurtain/" target="_blank" rel="noopener noreferrer" className="btn btn--outline-dark">
            Follow Us
          </a>
        </div>
      </div>
      <div className={`reel-section__phone${visible ? ' animate-right' : ''}`} style={{ animationDelay: '0.15s' }}>
        <div className="phone-mockup">

          {/* side buttons */}
          <div className="phone-mockup__btn phone-mockup__btn--power" />
          <div className="phone-mockup__btn phone-mockup__btn--vol-up" />
          <div className="phone-mockup__btn phone-mockup__btn--vol-down" />

          {/* phone body */}
          <div className="phone-mockup__body">

            {/* top bar: speaker + camera */}
            <div className="phone-mockup__top">
              <div className="phone-mockup__speaker" />
              <div className="phone-mockup__camera" />
            </div>

            {/* screen */}
            <div className="phone-mockup__screen">
              {/* status bar */}
              <div className="phone-mockup__status">
                <span>9:41</span>
                <div className="phone-mockup__status-icons">
                  <i className="fas fa-signal" />
                  <i className="fas fa-wifi" />
                  <i className="fas fa-battery-three-quarters" />
                </div>
              </div>

              {visible && (
                <iframe
                  src="https://www.instagram.com/reel/DK6dCFQzhiZ/embed/"
                  title="TCC Instagram Reel"
                  frameBorder="0"
                  scrolling="no"
                  allowTransparency
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture"
                  onLoad={() => setLoaded(true)}
                />
              )}
              {(!visible || !loaded) && (
                <div className="phone-mockup__loader">
                  <i className="fab fa-instagram" />
                  <span>Loading reel…</span>
                </div>
              )}
            </div>

            {/* home indicator */}
            <div className="phone-mockup__home" />
          </div>

          {/* glow behind phone */}
          <div className="phone-mockup__glow" />
        </div>
      </div>
    </section>
  )
}

function HomeFounder() {
  const [ref, visible] = useInView()
  return (
    <section className="founder section" ref={ref}>
      <div className={`founder__img${visible ? ' animate-left' : ''}`}>
        <img src={`${BASE}trupti_home.png`} alt="Trupti Gaikwad" />
        <div className="founder__badge">Founder &amp; Facilitator</div>
      </div>
      <div className={`founder__text${visible ? ' animate-right' : ''}`} style={{ animationDelay: '0.15s' }}>
        <span className="section-tag">Meet the Heart Behind TCC</span>
        <h2>Trupti Gaikwad</h2>
        <blockquote className="founder__quote">
          "My dream is to make performing arts accessible, therapeutic, and essential — not just for performers, but for every human being."
        </blockquote>
        <p>A trained actress, seasoned theatre practitioner, and educator driven by emotional intelligence and child psychology. Every session she leads is both impactful and deeply human.</p>
        <Link to="/about" className="btn btn--primary">Read Her Story</Link>
      </div>
    </section>
  )
}

function Quote() {
  const [ref, visible] = useInView()
  return (
    <section className="quote" ref={ref}>
      <blockquote className={visible ? 'animate-in' : ''}>
        "Whether you're hosting, rehearsing, or revealing something new — we're eager to connect with you."
      </blockquote>
    </section>
  )
}

function HomeCTA() {
  const [ref, visible] = useInView()
  return (
    <section className="home-cta section" ref={ref}>
      <div className={`home-cta__inner${visible ? ' animate-in' : ''}`}>
        <span className="section-tag">Ready to Begin?</span>
        <h2>Book the Space or Join a Workshop</h2>
        <p>Whether you're an artist, a dreamer, or just curious — there's a place for you here.</p>
        <div className="home-cta__btns">
          <a href={WA_LINK} className="btn btn--primary btn--lg"><i className="fab fa-whatsapp" /> Let's Connect</a>
          <Link to="/services" className="btn btn--outline-dark btn--lg">Browse Programs</Link>
        </div>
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

function AboutPage() {
  const [ref1, v1] = useInView()
  const [ref2, v2] = useInView()
  const [ref3, v3] = useInView()
  const [ref4, v4] = useInView()
  const [ref5, v5] = useInView()

  return (
    <main className="page-main">
      <section className="page-hero section">
        <div className="page-hero__inner">
          <div className="page-hero__text">
            <h2>About Us</h2>
            <p>Tucked away in the heart of Borivali, The Curious Curtain is a cozy haven where everyone can create, connect, and grow. With a warm 25-seat space, we're here to bring your stories to life through performances and transformative workshops.</p>
          </div>
          <div className="page-hero__img">
            <img src={`${BASE}tcc_aboutme.jpg`} alt="The Curious Curtain" />
          </div>
        </div>
      </section>

      <section className="about-story section" ref={ref1}>
        <div className={`about-story__col${v1 ? ' animate-in' : ''}`}>
          <h2>Our Story</h2>
          <p>Founded by Trupti Gaikwad, The Curious Curtain was born from a belief that every human is born to create. In a world that often prioritizes results over expression, Trupti envisioned a space where creativity, emotion, and imagination are nurtured and celebrated. This is more than a venue—it's a community for dreamers, artists, and learners.</p>
        </div>
        <div className={`about-story__col${v1 ? ' animate-in' : ''}`} style={{ animationDelay: '0.2s' }}>
          <h2>Our Mission</h2>
          <p>At The Curious Curtain, we provide an inclusive space where everyone—children, teens, and adults—can rediscover their inner voice, confidence, and emotional balance. No prior experience needed, just curiosity!</p>
        </div>
      </section>

      <section className="section" style={{ textAlign: 'center', paddingBottom: 0 }} ref={ref2}>
        <h2 className={v2 ? 'animate-in' : ''}>What we offer</h2>
      </section>

      <section className="about-offer section" ref={ref3}>
        <div className={`about-offer__img${v3 ? ' animate-in' : ''}`}>
          <img src={`${BASE}aboutme_space.jpg`} alt="Space Rental" />
        </div>
        <div className={`about-offer__text${v3 ? ' animate-in' : ''}`} style={{ animationDelay: '0.2s' }}>
          <h2>Space Rental</h2>
          <p>Our intimate 25-seat venue, complete with a stage and cozy ambiance, is perfect for:</p>
          <ul>
            <li>Open Mic</li>
            <li>Stand-up Comedy</li>
            <li>Small Gatherings</li>
            <li>Poetry Reading</li>
            <li>Intimate Theatre Shows</li>
          </ul>
        </div>
      </section>

      <section className="about-offer about-offer--reverse section" ref={ref4}>
        <div className={`about-offer__text${v4 ? ' animate-in' : ''}`}>
          <h2>Programs for Transformation</h2>
          <p>We welcome everyone—kids exploring their talents, teens finding their voice, and adults embracing new skills.</p>
          <p>If you're curious, you belong here.</p>
          <ul>
            <li>Acting Classes</li>
            <li>Dance Classes</li>
            <li>Music Classes</li>
            <li>Voice &amp; Speech Training</li>
          </ul>
        </div>
        <div className={`about-offer__img${v4 ? ' animate-in' : ''}`} style={{ animationDelay: '0.2s' }}>
          <img src={`${BASE}aboutme_camp.jpg`} alt="Programs" />
        </div>
      </section>

      <section className="contact-cta section" ref={ref5}>
        <div className={v5 ? 'animate-in' : ''}>
          <h2 style={{ marginBottom: '12px', color: 'var(--dark)' }}>Join Us</h2>
          <p style={{ marginBottom: '28px', color: 'var(--text)' }}>Ready to perform, learn, or grow?<br />Book our space or join a workshop today!</p>
          <a href={WA_LINK} className="btn btn--primary btn--lg">Connect</a>
        </div>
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
    reverse: false,
  },
  {
    title: 'Dance Classes',
    desc: 'Move to the rhythm of your choice.',
    img: `${BASE}dance.jpg`,
    items: ['Bollywood', 'Hip Hop', 'Freestyle', 'Folk Dance', 'Kathak'],
    reverse: true,
  },
  {
    title: 'Music Classes',
    desc: 'Find your voice and understand melody.',
    img: `${BASE}music.jpg`,
    items: ['Light Vocal', 'Voice Modulation', 'Basic Music Theory'],
    reverse: false,
  },
  {
    title: 'Voice & Speech Training',
    desc: 'Speak with confidence and clarity.',
    img: `${BASE}voice.jpg`,
    items: ['Voice Projection', 'Voice Acting', 'Diction & Clarity', 'Expressive Reading'],
    reverse: true,
  },
  {
    title: 'Space Rental',
    desc: 'Our intimate 25-seat venue, complete with a stage and cozy ambiance, is perfect for:',
    img: `${BASE}tcc_aboutme.jpg`,
    items: ['Open Mic', 'Stand-up Comedy', 'Small Gatherings', 'Poetry Reading', 'Intimate Theatre Shows'],
    reverse: false,
  },
]

function ServiceRow({ service }) {
  const [ref, visible] = useInView()
  return (
    <section className={`svc-row section${service.reverse ? ' svc-row--reverse' : ''}`} ref={ref}>
      <div className={`svc-row__text${visible ? ' animate-in' : ''}`}>
        <h2>{service.title}</h2>
        <p>{service.desc}</p>
        <ul>
          {service.items.map(item => <li key={item}>{item}</li>)}
        </ul>
      </div>
      <div className={`svc-row__img${visible ? ' animate-in' : ''}`} style={{ animationDelay: '0.2s' }}>
        <img src={service.img} alt={service.title} />
      </div>
    </section>
  )
}

function ServicesPage() {
  const [ref, visible] = useInView()
  return (
    <main className="page-main">
      <section className="section" style={{ textAlign: 'center', paddingBottom: 0 }} ref={ref}>
        <h2 className={visible ? 'animate-in' : ''} style={{ color: 'var(--dark)' }}>SERVICES</h2>
      </section>
      {SERVICES_LIST.map((s, i) => <ServiceRow key={s.title} service={s} index={i} />)}
      <section className="contact-cta section">
        <div>
          <h2 style={{ marginBottom: '12px', color: 'var(--dark)' }}>Join Us</h2>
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
    <main className="page-main">
      <section className="studio-hero section" ref={ref1}>
        <div className={`studio-hero__text${v1 ? ' animate-in' : ''}`}>
          <span className="studio__label">Our Space</span>
          <h2>Available on rental basis</h2>
          <p>Our space can be used for conducting open mics, workshops, small gatherings, and intimate theatre shows, among other events.</p>
          <a href={WA_LINK} className="btn btn--primary">Contact now</a>
        </div>
        <div className={`studio-hero__play${v1 ? ' animate-in' : ''}`} style={{ animationDelay: '0.2s' }}>
          <a href="https://www.instagram.com/reel/DK6dCFQzhiZ/" target="_blank" rel="noopener noreferrer" className="play-btn" aria-label="Watch reel">
            <i className="fas fa-play" />
          </a>
        </div>
      </section>

      <section className="studio-gallery section" ref={ref2}>
        <div className={`studio-gallery__grid${v2 ? ' animate-in' : ''}`}>
          {[`${BASE}studio1.png`, `${BASE}studio2.png`, `${BASE}studio3.png`, `${BASE}studio4.png`].map((src, i) => (
            <img key={i} src={src} alt={`Studio ${i + 1}`} />
          ))}
        </div>
      </section>

      <section className="studio-amenities section" ref={ref3}>
        <h2 className={v3 ? 'animate-in' : ''} style={{ textAlign: 'center', marginBottom: '40px', color: 'var(--dark)' }}>Space Amenities</h2>
        <div className={`amenities-grid${v3 ? ' animate-in' : ''}`} style={{ animationDelay: '0.15s' }}>
          {AMENITIES.map(a => (
            <div key={a.label} className="amenity-card">
              <img src={a.icon} alt={a.label} />
              <span>{a.label}</span>
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '40px' }}>
          <a href={WA_LINK} className="btn btn--primary btn--lg">Book Now</a>
        </div>
      </section>
    </main>
  )
}

// ── CONTACT PAGE ───────────────────────────────────────────────────────────

function ContactPage() {
  const [ref, visible] = useInView()
  return (
    <main className="page-main">
      <section className="contact-page section" ref={ref}>
        <div className={`contact-page__inner${visible ? ' animate-in' : ''}`}>
          <h2>Get In Touch</h2>
          <p>We'd love to hear from you. Whether you want to book our space, join a workshop, or just say hello — reach out!</p>
          <div className="contact-info">
            <div className="contact-info__item">
              <i className="fas fa-envelope" />
              <span>the.curiouscurtain@gmail.com</span>
            </div>
            <div className="contact-info__item">
              <i className="fab fa-whatsapp" />
              <a href={WA_LINK} target="_blank" rel="noopener noreferrer">+91 86521 99235</a>
            </div>
            <div className="contact-info__item">
              <i className="fas fa-map-marker-alt" />
              <span>Borivali, Mumbai</span>
            </div>
          </div>
          <div className="contact-socials">
            <a href="https://www.facebook.com/profile.php?id=100086220636612" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <i className="fab fa-facebook-f" />
            </a>
            <a href="https://www.instagram.com/the.curiouscurtain/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <i className="fab fa-instagram" />
            </a>
          </div>
          <a href={WA_LINK} className="btn btn--primary btn--lg" style={{ marginTop: '32px' }}>
            Chat on WhatsApp
          </a>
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
