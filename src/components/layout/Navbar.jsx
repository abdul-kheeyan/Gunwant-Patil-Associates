import { useEffect, useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { firm, navigation } from '../../data/content'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    return () => document.body.classList.remove('menu-open')
  }, [open])

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <Link className="brand" to="/" onClick={() => setOpen(false)} aria-label="Gunwant Patil & Associates home">
          <span className="brand__name">{firm.name}</span>
          <span className="brand__title">{firm.title}</span>
        </Link>
        <nav className="navbar__desktop" aria-label="Primary navigation">
          {navigation.map((item) => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'} end={item.to === '/'}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <Link className="navbar__cta" to="/contact">Contact Details</Link>
        <button className="menu-toggle" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <div className={`mobile-drawer ${open ? 'mobile-drawer--open' : ''}`}>
        <nav aria-label="Mobile navigation">
          {navigation.map((item) => (
            <NavLink key={item.to} to={item.to} onClick={() => setOpen(false)} end={item.to === '/'}>
              {item.label}
            </NavLink>
          ))}
          <Link className="button button--gold" to="/contact" onClick={() => setOpen(false)}>Contact Details</Link>
        </nav>
      </div>
    </header>
  )
}
