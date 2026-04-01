import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { quizQuestions, products } from '../data/siteData'
import { useCart } from '../context/CartContext'
import './ProductQuiz.css'

export default function ProductQuiz() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState([])
  const [results, setResults] = useState(null)
  const { addItem } = useCart()

  const handleAnswer = (value) => {
    const newAnswers = [...answers, value]
    if (step < quizQuestions.length - 1) {
      setAnswers(newAnswers)
      setStep(step + 1)
    } else {
      const [goal] = newAnswers
      const matched = products.filter(p => p.goal === goal).slice(0, 2)
      setResults(matched.length ? matched : products.slice(0, 2))
    }
  }

  const reset = () => { setStep(0); setAnswers([]); setResults(null) }

  return (
    <section className="quiz section">
      <div className="container quiz__inner">
        <h2 className="section-title">Find Your Ideal Supplement</h2>
        <p className="section-subtitle">Answer 3 quick questions and we'll recommend the perfect NatureMama ritual for your needs.</p>
        <div className="quiz__card">
          <AnimatePresence mode="wait">
            {!results ? (
              <motion.div key={step} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }}>
                <div className="quiz__progress">
                  {quizQuestions.map((_, i) => (
                    <span key={i} className={`quiz__dot ${i <= step ? 'active' : ''}`} />
                  ))}
                </div>
                <h3>{quizQuestions[step].question}</h3>
                <div className="quiz__options">
                  {quizQuestions[step].options.map((opt, i) => (
                    <button key={i} className="quiz__option" onClick={() => handleAnswer(opt.value)}>
                      {opt.text}
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div key="results" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <h3 className="quiz__results-title">Your Recommended Products 🌿</h3>
                <div className="quiz__results">
                  {results.map(p => (
                    <div key={p.id} className="quiz__result-card">
                      <img src={p.image} alt={p.name} />
                      <div>
                        <strong>{p.name}</strong>
                        <span>€{p.price.toFixed(2)} / month</span>
                        <button className="btn btn-primary" onClick={() => addItem(p)}>Add to Cart</button>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="quiz__retake" onClick={reset}>Retake Quiz</button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
