import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useCart } from '../context/CartContext'
import './Cart.css'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_RE = /^[+]?[\d\s\-().]{7,20}$/

function validateForm(form) {
  const errors = {}
  if (!form.fullName.trim()) errors.fullName = 'Full name is required'
  if (!EMAIL_RE.test(form.email)) errors.email = 'Please enter a valid email address'
  if (!form.street.trim()) errors.street = 'Street and house number are required'
  if (!form.zip.trim()) errors.zip = 'Postal code is required'
  if (!form.city.trim()) errors.city = 'City is required'
  if (!PHONE_RE.test(form.phone)) errors.phone = 'Please enter a valid phone number'
  return errors
}

export default function Cart() {
  const { items, removeItem, updateQty, clearCart, total, count } = useCart()
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [orderNumber, setOrderNumber] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [apiError, setApiError] = useState(null)
  const [errors, setErrors] = useState({})
  const [form, setForm] = useState({
    fullName: '', email: '', street: '', zip: '', city: '', phone: '',
  })

  const shipping = total >= 50 ? 0 : 4.90
  const grandTotal = total + shipping

  const updateField = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors(prev => { const n = { ...prev }; delete n[field]; return n })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationErrors = validateForm(form)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setSubmitting(true)
    setApiError(null)

    const orderNum = `NM-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`

    const payload = {
      orderNumber: orderNum,
      customer: { ...form },
      items: items.map(i => ({ id: i.id, name: i.name, price: i.price, qty: i.qty, category: i.category })),
      subtotal: total,
      shipping,
      total: grandTotal,
      senderEmail: import.meta.env.VITE_SENDER_EMAIL || 'orders@naturemamaheritage.com',
      senderName: import.meta.env.VITE_SENDER_NAME || 'NatureMama Heritage',
    }

    try {
      const apiUrl = import.meta.env.VITE_API_URL || ''
      const res = await fetch(`${apiUrl}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw new Error(body.message || `Server error (${res.status})`)
      }

      setOrderNumber(orderNum)
      clearCart()
      setOrderPlaced(true)
    } catch (err) {
      setApiError(err.message || 'Unable to place order. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (orderPlaced) {
    return (
      <div className="cart-success">
        <motion.div className="cart-success__inner"
          initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
          <span className="cart-success__icon">🌿</span>
          <h2>Thank You for Your Order!</h2>
          <p className="cart-success__order-num">Order <strong>{orderNumber}</strong></p>
          <p>A confirmation email has been sent to <strong>{form.email}</strong> with your order summary.</p>
          <p className="cart-success__sub">Your wellness journey starts now.</p>
          <Link to="/products" className="btn btn-primary">Continue Shopping</Link>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="cart-page">
      <div className="cart-page__hero">
        <div className="container">
          <h1>Shopping Cart</h1>
          <p>{count > 0 ? `${count} item${count > 1 ? 's' : ''} in your cart` : 'Your cart is empty'}</p>
        </div>
      </div>

      <div className="container cart-page__layout">
        {items.length === 0 ? (
          <div className="cart-empty">
            <span>🛒</span>
            <h3>Your cart is empty</h3>
            <p>Discover our natural food supplements and find the perfect ritual for your well-being.</p>
            <Link to="/products" className="btn btn-primary">Explore Products</Link>
          </div>
        ) : (
          <>
            {/* Cart Items */}
            <div className="cart-items">
              <div className="cart-items__header">
                <h2>Your Selection</h2>
                <button className="cart-clear" onClick={clearCart}>Clear all</button>
              </div>
              <AnimatePresence>
                {items.map(item => (
                  <motion.div key={item.id} className="cart-item"
                    initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20, height: 0 }}>
                    <img src={item.image} alt={item.name} />
                    <div className="cart-item__info">
                      <span className="cart-item__category">{item.category}</span>
                      <h3>{item.name}</h3>
                      <p>{item.description.slice(0, 80)}...</p>
                    </div>
                    <div className="cart-item__controls">
                      <div className="cart-item__qty">
                        <button onClick={() => updateQty(item.id, item.qty - 1)}>−</button>
                        <span>{item.qty}</span>
                        <button onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
                      </div>
                      <span className="cart-item__price">€{(item.price * item.qty).toFixed(2)}</span>
                      <button className="cart-item__remove" onClick={() => removeItem(item.id)}>✕</button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Order Summary + Checkout */}
            <div className="cart-sidebar">
              <div className="cart-summary">
                <h2>Order Summary</h2>
                <div className="cart-summary__lines">
                  <div><span>Subtotal</span><span>€{total.toFixed(2)}</span></div>
                  <div><span>Shipping</span><span>{shipping === 0 ? 'Free 🎉' : `€${shipping.toFixed(2)}`}</span></div>
                  {shipping > 0 && <p className="cart-summary__free-hint">Add €{(50 - total).toFixed(2)} more for free shipping</p>}
                  <div className="cart-summary__total"><span>Total</span><span>€{grandTotal.toFixed(2)}</span></div>
                </div>
                <div className="cart-summary__badges">
                  <span>🌱 Organic Certified</span>
                  <span>🔒 Secure Payment</span>
                  <span>📦 Eco Packaging</span>
                </div>
              </div>

              <form className="cart-checkout" onSubmit={handleSubmit} noValidate>
                <h2>Delivery Details</h2>
                <div className="cart-checkout__grid">
                  <div className="cart-checkout__field cart-checkout__full">
                    <input placeholder="Full name" value={form.fullName}
                      onChange={e => updateField('fullName', e.target.value)}
                      className={errors.fullName ? 'input-error' : ''} required />
                    {errors.fullName && <span className="field-error">{errors.fullName}</span>}
                  </div>
                  <div className="cart-checkout__field cart-checkout__full">
                    <input type="email" placeholder="Email address" value={form.email}
                      onChange={e => updateField('email', e.target.value)}
                      className={errors.email ? 'input-error' : ''} required />
                    {errors.email && <span className="field-error">{errors.email}</span>}
                  </div>
                  <div className="cart-checkout__field cart-checkout__full">
                    <input placeholder="Street and house number" value={form.street}
                      onChange={e => updateField('street', e.target.value)}
                      className={errors.street ? 'input-error' : ''} required />
                    {errors.street && <span className="field-error">{errors.street}</span>}
                  </div>
                  <div className="cart-checkout__field">
                    <input placeholder="Postal code" value={form.zip}
                      onChange={e => updateField('zip', e.target.value)}
                      className={errors.zip ? 'input-error' : ''} required />
                    {errors.zip && <span className="field-error">{errors.zip}</span>}
                  </div>
                  <div className="cart-checkout__field">
                    <input placeholder="City" value={form.city}
                      onChange={e => updateField('city', e.target.value)}
                      className={errors.city ? 'input-error' : ''} required />
                    {errors.city && <span className="field-error">{errors.city}</span>}
                  </div>
                  <div className="cart-checkout__field cart-checkout__full">
                    <input type="tel" placeholder="Phone number (e.g. +33 6 12 34 56 78)" value={form.phone}
                      onChange={e => updateField('phone', e.target.value)}
                      className={errors.phone ? 'input-error' : ''} required />
                    {errors.phone && <span className="field-error">{errors.phone}</span>}
                  </div>
                </div>

                {apiError && (
                  <div className="cart-checkout__error">
                    ⚠️ {apiError}
                  </div>
                )}

                <button type="submit" className="btn btn-primary cart-checkout__submit" disabled={submitting}>
                  {submitting ? 'Placing order...' : `Place Order — €${grandTotal.toFixed(2)}`}
                </button>
                <p className="cart-checkout__legal">
                  Food supplements — not a substitute for a varied and balanced diet.
                </p>
              </form>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
