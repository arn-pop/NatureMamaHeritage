import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { categories } from '../data/siteData'
import StatsBanner from '../components/StatsBanner'
import TestimonialsCarousel from '../components/TestimonialsCarousel'
import Newsletter from '../components/Newsletter'
import Gallery from '../components/Gallery'
import YouTubeEmbed from '../components/YouTubeEmbed'
import './Home.css'

export default function Home() {
  const lines = categories.filter(c => c.key !== 'all')

  return (
    <>
      {/* Hero — full-screen video */}
      <section className="hero">
        <video className="hero__video" autoPlay muted loop playsInline>
          <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4" />
        </video>
        <div className="hero__overlay" />
        <div className="hero__content container">
          <motion.span className="hero__eyebrow"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            Born in the French Alps
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
            NatureMama<br /><em>Heritage</em>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>
            The power of nature for your well-being.<br />
            Ancestral plant wisdom fused with modern science.
          </motion.p>
          <motion.div className="hero__ctas"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}>
            <Link to="/products" className="btn btn-accent">Discover Our Products</Link>
            <Link to="/history" className="btn btn-outline">Our Story</Link>
          </motion.div>
        </div>
        <div className="hero__scroll"><span /></div>
      </section>

      {/* Mission */}
      <section className="mission section">
        <div className="container mission__grid">
          <motion.div className="mission__text"
            initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <span className="eyebrow">Our Mission</span>
            <h2>Democratizing Access to Natural Excellence</h2>
            <p>
              NatureMama Heritage creates food supplements of excellence, in harmony with nature and respectful
              of the environment. We combine ancestral plant wisdom with modern scientific innovation to offer
              natural solutions accessible to all.
            </p>
            <p>
              Every product features complete ingredient traceability, our patented cold-extraction process,
              and European organic certification. Because your well-being deserves nothing less.
            </p>
            <Link to="/commitments" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>Our Commitments</Link>
          </motion.div>
          <motion.div className="mission__image"
            initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <img src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80" alt="French Alps" />
          </motion.div>
        </div>
      </section>

      {/* Product Lines Preview */}
      <section className="lines section">
        <div className="container">
          <h2 className="section-title">Our Product Lines</h2>
          <p className="section-subtitle">Four ranges designed for every stage of life and every wellness goal.</p>
          <div className="lines__grid">
            {lines.map((line, i) => (
              <motion.div key={line.key} className="line-card"
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <span className="line-card__icon">{line.icon}</span>
                <h3>{line.label}</h3>
                <p>{
                  line.key === 'vitality' ? 'Natural energy boosters for active lifestyles. Ginseng, guarana, maca, and more.' :
                  line.key === 'serenity' ? 'Anti-stress and sleep solutions. Valerian, passionflower, ashwagandha.' :
                  line.key === 'immunity' ? 'Reinforce your natural defenses. Echinacea, propolis, elderberry.' :
                  'Gentle supplements adapted for younger users. Growth and immune support.'
                }</p>
                <Link to="/products" className="line-card__link">Explore →</Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <StatsBanner />

      {/* Video */}
      <section className="home-video section">
        <div className="container">
          <h2 className="section-title">From the Alps to You</h2>
          <p className="section-subtitle">Discover how we source, extract, and formulate our supplements.</p>
          <div className="home-video__wrapper">
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="NatureMama Heritage — Our Process" />
          </div>
        </div>
      </section>

      {/* Target Audience */}
      <section className="audience section">
        <div className="container">
          <h2 className="section-title">Made for You</h2>
          <p className="section-subtitle">Our products are crafted for those who seek a deeper connection with natural wellness.</p>
          <div className="audience__grid">
            {[
              { icon: '🌸', title: 'Wellness Seekers', desc: 'Health-conscious individuals aged 25–55 who prioritize natural, organic solutions over synthetic alternatives.' },
              { icon: '🌍', title: 'Eco-Conscious Consumers', desc: 'People who care deeply about sustainable sourcing, recyclable packaging, and ethical business practices.' },
              { icon: '👨‍👩‍👧‍👦', title: 'Families', desc: 'Parents seeking safe, gentle, and certified natural supplements for themselves and their children.' },
              { icon: '✨', title: 'Modern Professionals', desc: 'Urban professionals looking for natural energy, stress management, and immune support for demanding lifestyles.' },
            ].map((a, i) => (
              <motion.div key={i} className="audience__card"
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <span className="audience__icon">{a.icon}</span>
                <h3>{a.title}</h3>
                <p>{a.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <Gallery />

      {/* Testimonials */}
      <TestimonialsCarousel />

      {/* Newsletter */}
      <Newsletter />
    </>
  )
}
