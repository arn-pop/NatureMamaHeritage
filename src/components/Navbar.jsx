import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import './Navbar.css'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const { count } = useCart()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setMenuOpen(false), [location])

  const isHome = location.pathname === '/'
  const navClass = `navbar ${scrolled || !isHome ? 'navbar--solid' : ''}`

  return (
    <nav className={navClass}>
      <div className="navbar__inner container">
        <Link to="/" className="navbar__logo">
          <span className="navbar__logo-icon">🌿</span>
          NatureMama Heritage
        </Link>
        <button className={`navbar__toggle ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          <span /><span /><span />
        </button>
        <ul className={`navbar__links ${menuOpen ? 'navbar__links--open' : ''}`}>
          <li><Link to="/history">Our History</Link></li>
          <li><Link to="/products">Our Products</Link></li>
          <li><Link to="/commitments">Our Commitments</Link></li>
          <li>
            <Link to="/cart" className="navbar__cart">
              🛒{count > 0 && <span className="navbar__cart-badge">{count}</span>}
            </Link>
          </li>
          <li><Link to="/products" className="btn btn-primary btn-sm">Shop Now</Link></li>
        </ul>
      </div>
    </nav>
  )
}
