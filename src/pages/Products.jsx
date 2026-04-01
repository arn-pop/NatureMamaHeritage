import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { products, categories } from '../data/siteData'
import { useCart } from '../context/CartContext'
import ProductQuiz from '../components/ProductQuiz'
import Newsletter from '../components/Newsletter'
import './Products.css'

export default function Products() {
  const [filter, setFilter] = useState('all')
  const [toast, setToast] = useState(null)
  const { addItem } = useCart()

  const filtered = filter === 'all' ? products : products.filter(p => p.category === filter)

  const handleAdd = (product) => {
    addItem(product)
    setToast(product.name)
    setTimeout(() => setToast(null), 2500)
  }

  return (
    <>
      {/* Hero */}
      <section className="page-hero" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=1600&q=80)' }}>
        <div className="page-hero__overlay" />
        <div className="page-hero__content container">
          <h1>Our Products</h1>
          <p>Food supplements of excellence. €25–45 per month of treatment.</p>
        </div>
      </section>

      {/* Product Lines Intro */}
      <section className="product-lines section">
        <div className="container">
          <h2 className="section-title">Four Lines, One Standard of Excellence</h2>
          <p className="section-subtitle">
            Each product is developed using our patented cold-extraction process, preserving the full integrity of active ingredients.
            100% natural, European organic certified.
          </p>
          <div className="product-lines__badges">
            {categories.filter(c => c.key !== 'all').map(c => (
              <div key={c.key} className="product-lines__badge" style={{ borderColor: c.color }}>
                <span>{c.icon}</span>
                <strong>{c.label}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="products-section section">
        <div className="container">
          <div className="products__filters">
            {categories.map(c => (
              <button key={c.key} className={`filter-btn ${filter === c.key ? 'active' : ''}`} onClick={() => setFilter(c.key)}>
                {c.icon && <span>{c.icon} </span>}{c.label}
              </button>
            ))}
          </div>
          <div className="products__grid">
            <AnimatePresence mode="popLayout">
              {filtered.map((p, i) => (
                <motion.div key={p.id} className="product-card"
                  initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: i * 0.06 }} layout>
                  <div className="product-card__image">
                    <img src={p.image} alt={p.name} loading="lazy" />
                    {p.badge && <span className="product-card__badge">{p.badge}</span>}
                    <div className="product-card__tags">
                      {p.tags.map(t => <span key={t}>{t}</span>)}
                    </div>
                  </div>
                  <div className="product-card__body">
                    <span className="product-card__category">{categories.find(c => c.key === p.category)?.icon} {p.category}</span>
                    <h3>{p.name}</h3>
                    <p>{p.description}</p>
                    <div className="product-card__footer">
                      <div>
                        <span className="product-card__price">€{p.price.toFixed(2)}</span>
                        <span className="product-card__period">/ month</span>
                      </div>
                      <button className="btn btn-primary" onClick={() => handleAdd(p)}>Add to Cart</button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Quiz */}
      <ProductQuiz />

      <Newsletter />

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div className="cart-toast" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}>
            🛒 <strong>{toast}</strong> added to cart
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
