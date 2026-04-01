import { motion } from 'framer-motion'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import { commitments, locations } from '../data/siteData'
import YouTubeEmbed from '../components/YouTubeEmbed'
import StatsBanner from '../components/StatsBanner'
import Newsletter from '../components/Newsletter'
import 'leaflet/dist/leaflet.css'
import './Commitments.css'

import L from 'leaflet'
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png'
import markerIcon from 'leaflet/dist/images/marker-icon.png'
import markerShadow from 'leaflet/dist/images/marker-shadow.png'

delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({ iconRetinaUrl: markerIcon2x, iconUrl: markerIcon, shadowUrl: markerShadow })

export default function Commitments() {
  return (
    <>
      {/* Hero */}
      <section className="page-hero" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1600&q=80)' }}>
        <div className="page-hero__overlay" />
        <div className="page-hero__content container">
          <h1>Our Commitments</h1>
          <p>Sustainability, transparency, and excellence — at the heart of everything we do.</p>
        </div>
      </section>

      {/* Commitments Grid */}
      <section className="commit-grid section">
        <div className="container">
          <h2 className="section-title">What We Stand For</h2>
          <p className="section-subtitle">
            As an "Entreprise à Mission," our social and environmental commitments are legally binding — not just marketing promises.
          </p>
          <div className="commit__grid">
            {commitments.map((c, i) => (
              <motion.div key={i} className="commit-card"
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
                <span className="commit-card__icon">{c.icon}</span>
                <h3>{c.title}</h3>
                <p>{c.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <StatsBanner />

      {/* Process */}
      <section className="process section">
        <div className="container process__grid">
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <span className="eyebrow">Our Process</span>
            <h2>From Field to Capsule</h2>
            <p>
              Our products are developed using a unique process combining cold extraction of active ingredients,
              synergistic ingredient formulation, natural preservation, and eco-responsible packaging.
            </p>
            <ul className="process__list">
              <li><strong>Cold Extraction</strong> — Preserves the full integrity of active ingredients without heat or solvents.</li>
              <li><strong>Synergistic Formulation</strong> — Ingredients are combined for maximum bioavailability and effectiveness.</li>
              <li><strong>Natural Preservation</strong> — No synthetic preservatives. Only nature-derived stabilizers.</li>
              <li><strong>Eco-Packaging</strong> — 100% recyclable materials. Zero single-use plastics.</li>
            </ul>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <img src="https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=800&q=80" alt="Our laboratory process" className="process__img" />
          </motion.div>
        </div>
      </section>

      {/* Video */}
      <section className="commit-video section">
        <div className="container">
          <h2 className="section-title">Our Sustainability Journey</h2>
          <p className="section-subtitle">See how we source, produce, and deliver — with the planet in mind at every step.</p>
          <div className="commit-video__wrapper">
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="NatureMama Heritage — Sustainability" />
          </div>
        </div>
      </section>

      {/* Locations Map */}
      <section className="commit-locations section">
        <div className="container">
          <h2 className="section-title">Find Us</h2>
          <p className="section-subtitle">Visit our laboratory in Annecy or one of our partner locations across France.</p>
          <div className="commit-locations__layout">
            <div className="commit-locations__list">
              {locations.map((loc, i) => (
                <motion.div key={i} className="location-card"
                  initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                  <h3>{loc.name}</h3>
                  <p>{loc.address}</p>
                  <span className="location-card__hours">Mon–Sat: 9h – 19h</span>
                </motion.div>
              ))}
            </div>
            <div className="commit-locations__map">
              <MapContainer center={[46.5, 2.5]} zoom={5} scrollWheelZoom={false}>
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {locations.map((loc, i) => (
                  <Marker key={i} position={[loc.lat, loc.lng]}>
                    <Popup><strong>{loc.name}</strong><br />{loc.address}</Popup>
                  </Marker>
                ))}
              </MapContainer>
            </div>
          </div>
        </div>
      </section>

      <Newsletter />
    </>
  )
}
