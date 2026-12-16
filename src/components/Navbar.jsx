import { useState, useEffect } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import './Navbar.css'

const navItems = [
  { label: 'Home', path: '/', icon: 'home' },
  { label: 'Register', path: '/register', icon: 'register' },
  { label: 'Workshops', path: '/workshops', icon: 'workshops' },
  { label: 'Events', path: '/events', icon: 'events' },
  { label: 'Timeline', path: '/timeline', icon: 'timeline' },
  { label: 'Sponsors', path: '/sponsors', icon: 'sponsors' },
  { label: 'Helpline', path: '/helpline', icon: 'helpline' },
]

function NavIcon({ name }) {
  const icons = {
    home: <><path d="m3 10 9-7 9 7" /><path d="M5 9v11h14V9M9 20v-6h6v6" /></>,
    register: <><rect x="5" y="4" width="14" height="17" rx="2" /><path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h4" /></>,
    events: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 11h18M8 15h.01M12 15h.01M16 15h.01" /></>,
    timeline: <><path d="M12 3v18M5 6h.01M5 12h.01M5 18h.01M8 6h11M8 12h11M8 18h11" /></>,
    workshops: <><path d="M14.7 6.3a5 5 0 0 0-6.4 6.4L3 18l3 3 5.3-5.3a5 5 0 0 0 6.4-6.4L15 12l-3-3z" /><path d="m14 10 3-3" /></>,
    sponsors: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="10" cy="7" r="4" /><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
    helpline: <><path d="M3 14v-3a9 9 0 0 1 18 0v3" /><path d="M3 14h4v6H6a3 3 0 0 1-3-3zM21 14h-4v6h1a3 3 0 0 0 3-3z" /><path d="M17 20a7 7 0 0 1-5 2" /></>,
  }

  return (
    <svg
      className="nav-icon-svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {icons[name]}
    </svg>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  return (
    <>
      {/* Desktop top navbar */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <NavLink to="/" className="nav-logo">
            <img src="/image.png" alt="JNTUK logo" className="nav-logo-img" />
            <div className="nav-logo-text">
              <span className="logo-text">ENCURSO</span>
              <span className="logo-year">2K26</span>
            </div>
          </NavLink>

          <ul className="nav-links">
            {navItems.map(item => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                  end={item.path === '/'}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <NavLink to="/" className="nav-logo-right">
            <img src="/logo.png" alt="ENCURSO logo" className="nav-logo-img" />
          </NavLink>
        </div>
      </nav>

      {/* Mobile bottom tab bar */}
      <nav className="mobile-bottom-nav">
        {navItems.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `bottom-nav-item ${isActive ? 'active' : ''}`}
            end={item.path === '/'}
          >
            <span className="bottom-nav-icon"><NavIcon name={item.icon} /></span>
            <span className="bottom-nav-label">{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </>
  )
}
