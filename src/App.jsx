import { useState, useEffect } from 'react'
import { HashRouter, Routes, Route, Link, NavLink, useLocation } from 'react-router-dom'
import { motion, useSpring, useMotionValue } from 'framer-motion'
import { BASE, WA_LINK } from './shared'
import './styles/global.css'

import HomePage    from './pages/HomePage'
import AboutPage   from './pages/AboutPage'
import ServicesPage from './pages/ServicesPage'
import StudioPage  from './pages/StudioPage'
import ContactPage from './pages/ContactPage'

// ── SCROLL TO TOP ──────────────────────────────────────────────────────────
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

// ── NAVBAR ─────────────────────────────────────────────────────────────────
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
    { label: 'Home',     to: '/' },
    { label: 'About',    to: '/about' },
    { label: 'Services', to: '/services' },
    { label: 'Studio',   to: '/studio' },
    { label: 'Contact',  to: '/contact' },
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

// ── CURSOR GLOW ─────────────────────────────────────────────────────────────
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
      <motion.div className="cursor-glow" style={{ left: springX, top: springY }} />
      <motion.div className="cursor-dot"  style={{ left: x, top: y }} />
    </>
  )
}

// ── FOOTER ──────────────────────────────────────────────────────────────────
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
            <a href="https://www.facebook.com/profile.php?id=100086220636612" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><i className="fab fa-facebook-f" /></a>
            <a href="https://www.instagram.com/the.curiouscurtain/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><i className="fab fa-instagram" /></a>
            <a href="https://www.youtube.com/@thecuriouscurtain" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><i className="fab fa-youtube" /></a>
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

// ── WHATSAPP BUBBLE ─────────────────────────────────────────────────────────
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

// ── APP ─────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <HashRouter>
      <CursorGlow />
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/"        element={<HomePage />} />
        <Route path="/about"   element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/studio"  element={<StudioPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
      <Footer />
      <WhatsAppBubble />
    </HashRouter>
  )
}
