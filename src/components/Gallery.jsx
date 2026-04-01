import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { galleryImages } from '../data/siteData'
import './Gallery.css'

export default function Gallery() {
  const [selected, setSelected] = useState(null)

  return (
    <section className="gallery section">
      <div className="container">
        <h2 className="section-title">From Our World</h2>
        <p className="section-subtitle">A glimpse into the gardens, workshops, and rituals behind every product.</p>
        <div className="gallery__grid">
          {galleryImages.map((img, i) => (
            <motion.div key={i} className="gallery__item"
              initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              onClick={() => setSelected(img)}>
              <img src={img.src} alt={img.alt} loading="lazy" />
              <div className="gallery__overlay"><span>View</span></div>
            </motion.div>
          ))}
        </div>
      </div>
      <AnimatePresence>
        {selected && (
          <motion.div className="gallery__lightbox" onClick={() => setSelected(null)}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.img src={selected.src} alt={selected.alt}
              initial={{ scale: 0.8 }} animate={{ scale: 1 }} exit={{ scale: 0.8 }} />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
