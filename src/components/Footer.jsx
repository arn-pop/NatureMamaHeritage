import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <h3>🌿 NatureMama Heritage</h3>
          <p>The power of nature for your well-being.<br />Born in the French Alps. Made for everyone.</p>
          <div className="footer__badges">
            <span>🌱 Organic Certified</span>
            <span>🏔️ Mission-Driven Company</span>
          </div>
        </div>
        <div className="footer__col">
          <h4>Explore</h4>
          <Link to="/">Home</Link>
          <Link to="/history">Our History</Link>
          <Link to="/products">Our Products</Link>
          <Link to="/commitments">Our Commitments</Link>
        </div>
        <div className="footer__col">
          <h4>Our Lines</h4>
          <Link to="/products">⚡ Vitality Line</Link>
          <Link to="/products">🧘 Serenity Line</Link>
          <Link to="/products">🛡️ Immunity Line</Link>
          <Link to="/products">🌱 Children's Line</Link>
        </div>
        <div className="footer__col">
          <h4>Connect</h4>
          <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
          <a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a>
          <a href="mailto:hello@naturemamaheritage.com">hello@naturemamaheritage.com</a>
          <a href="#">Personalized Consultation</a>
        </div>
      </div>
      <div className="footer__bottom container">
        <p>&copy; {new Date().getFullYear()} NatureMama Heritage — Entreprise à Mission. All rights reserved.</p>
        <p className="footer__legal">Food supplements — not a substitute for a varied and balanced diet. Keep out of reach of children.</p>
      </div>
    </footer>
  )
}
