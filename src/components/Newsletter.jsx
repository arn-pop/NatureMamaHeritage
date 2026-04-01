import { useState } from 'react'
import { motion } from 'framer-motion'
import './Newsletter.css'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email) setSubmitted(true)
  }

  return (
    <section className="newsletter">
      <div className="container newsletter__inner">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <span className="newsletter__eyebrow">Join the Community</span>
          <h2>Receive Nature's Wisdom</h2>
          <p>Subscribe for wellness tips, exclusive offers, and new product launches. Join our engaged community of natural wellness enthusiasts.</p>
          {submitted ? (
            <div className="newsletter__success">
              🌿 Welcome to the NatureMama Heritage community! Check your inbox for a special welcome offer.
            </div>
          ) : (
            <form className="newsletter__form" onSubmit={handleSubmit}>
              <input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="btn btn-accent">Subscribe</button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  )
}
