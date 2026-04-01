import { motion } from 'framer-motion'
import { timeline } from '../data/siteData'
import './Timeline.css'

export default function Timeline() {
  return (
    <section className="timeline section">
      <div className="container">
        <h2 className="section-title">Our Journey</h2>
        <p className="section-subtitle">From a grandmother's garden to a nationwide heritage brand.</p>
        <div className="timeline__track">
          {timeline.map((item, i) => (
            <motion.div key={i} className={`timeline__item ${i % 2 === 0 ? 'left' : 'right'}`}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}>
              <div className="timeline__dot" />
              <div className="timeline__content">
                <span className="timeline__year">{item.year}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
