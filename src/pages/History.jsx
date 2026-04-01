import { motion } from 'framer-motion'
import Timeline from '../components/Timeline'
import YouTubeEmbed from '../components/YouTubeEmbed'
import StatsBanner from '../components/StatsBanner'
import Gallery from '../components/Gallery'
import Newsletter from '../components/Newsletter'
import './History.css'

export default function History() {
  return (
    <>
      {/* Hero */}
      <section className="page-hero" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=80)' }}>
        <div className="page-hero__overlay" />
        <div className="page-hero__content container">
          <motion.span className="hero__eyebrow-tag"
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            Born in the French Alps, 2023
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
            Our History
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>
            The meeting of ancestral plant wisdom and modern scientific innovation.
          </motion.p>
        </div>
      </section>

      {/* Heritage Inserts */}
      <section className="heritage section">
        <div className="container">
          <h2 className="section-title">A Family Passion Passed Down Through Generations</h2>
          <div className="heritage__grid">
            {[
              {
                tag: 'Roots',
                title: 'Family Tradition',
                text: 'A family passion for natural remedies passed down through generations in the French countryside.',
                image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800&q=80',
              },
              {
                tag: '2023',
                title: 'Foundation',
                text: 'NatureMama Heritage was born from the meeting of ancestral secrets and modern scientific validation.',
                image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=800&q=80',
              },
              {
                tag: 'Today',
                title: 'Excellence',
                text: 'High-quality, certified organic natural food supplements, made in France with complete traceability.',
                image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&q=80',
              },
            ].map((item, i) => (
              <motion.div key={i} className="heritage__card"
                initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.15, duration: 0.6 }}>
                <div className="heritage__card-img">
                  <img src={item.image} alt={item.title} loading="lazy" />
                  <span className="heritage__card-tag">{item.tag}</span>
                </div>
                <div className="heritage__card-body">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Origin Story */}
      <section className="origin section">
        <div className="container origin__grid">
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <span className="eyebrow">Where It All Began</span>
            <h2>Inspired by the Richness of French Biodiversity</h2>
            <p>
              NatureMama Heritage was born in 2023 in the heart of the French Alps, inspired by the extraordinary
              richness of French biodiversity and a deep desire to offer natural solutions accessible to all.
            </p>
            <p>
              Our founders were driven by a simple but powerful conviction: the most effective wellness solutions
              are those that honor ancestral knowledge while embracing the rigor of modern science. The French Alps,
              with their exceptional botanical heritage, provided the perfect cradle for this vision.
            </p>
            <p>
              Today, NatureMama Heritage embodies the meeting of two worlds — the timeless wisdom of plant medicine
              and the precision of contemporary extraction science — united in service of your well-being.
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <img src="https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800&q=80" alt="Alpine botanical garden" className="origin__img" />
          </motion.div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="philosophy section">
        <div className="container">
          <div className="philosophy__inner">
            <motion.blockquote
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              "Our mission is to democratize access to high-quality natural solutions while preserving natural
              resources for future generations."
              <cite>— NatureMama Heritage, Founding Charter</cite>
            </motion.blockquote>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <Timeline />

      {/* Stats */}
      <StatsBanner />

      {/* Video */}
      <section className="history-video section">
        <div className="container">
          <h2 className="section-title">Our Story in Motion</h2>
          <p className="section-subtitle">From Alpine meadows to your daily ritual — discover the journey behind every capsule.</p>
          <div className="history-video__wrapper">
            <YouTubeEmbed videoId="dQw4w9WgXcQ" title="NatureMama Heritage — Our Story" />
          </div>
        </div>
      </section>

      {/* Differentiation */}
      <section className="differentiation section">
        <div className="container">
          <h2 className="section-title">What Makes Us Different</h2>
          <p className="section-subtitle">Four pillars that define the NatureMama Heritage standard.</p>
          <div className="diff__grid">
            {[
              { icon: '🔍', title: 'Complete Traceability', desc: 'Every ingredient is traceable from its source to your supplement. We publish full ingredient origins on every product.' },
              { icon: '🤝', title: 'Exclusive Local Partnerships', desc: 'We work exclusively with certified organic producers in the French Alps and surrounding regions, supporting local agriculture.' },
              { icon: '⚗️', title: 'Patented Extraction Process', desc: 'Our cold-extraction technology preserves the full integrity of active ingredients — no heat, no solvents, no compromise.' },
              { icon: '🏆', title: 'Dual Certification', desc: 'European organic certification and the "Entreprise à Mission" label — legally binding commitments to quality and sustainability.' },
            ].map((d, i) => (
              <motion.div key={i} className="diff-card"
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <span>{d.icon}</span>
                <h3>{d.title}</h3>
                <p>{d.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <Gallery />

      <Newsletter />
    </>
  )
}
