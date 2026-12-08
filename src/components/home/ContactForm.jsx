import { useState } from 'react'
import { Link } from 'react-router-dom'
import { LOAN_TYPES } from '../../data/site.js'

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false)

  // Same behaviour as the original static site: show a confirmation and
  // reset the form. Wire this to your backend API when it is ready.
  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    e.target.reset()
  }

  return (
    <div id="contact">
      <div className="panel">
        <h3>Get a Free Loan Assessment</h3>
        <p>
          Fill in your details and a Smart Money Solution advisor will call you within one working
          day.
        </p>
        <form onSubmit={handleSubmit}>
          <div className="row">
            <div>
              <label htmlFor="n">Full Name</label>
              <input id="n" name="name" required placeholder="Your name" />
            </div>
            <div>
              <label htmlFor="p">Mobile Number</label>
              <input id="p" name="phone" type="tel" required placeholder="+91 XXXXX XXXXX" />
            </div>
          </div>

          <label htmlFor="e">Email</label>
          <input id="e" name="email" type="email" placeholder="you@example.com" />

          <div className="row">
            <div>
              <label htmlFor="l">Loan Type</label>
              <select id="l" name="loanType">
                {LOAN_TYPES.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="a">Amount Required (₹)</label>
              <input id="a" name="amount" type="number" min="0" placeholder="e.g. 2500000" />
            </div>
          </div>

          <button className="btn" type="submit" style={{ width: '100%' }}>
            Request Callback
          </button>
          <div className={`ok${submitted ? ' show' : ''}`} role="status">
            Thank you! Our advisor will contact you shortly.
          </div>
          <p className="note">
            By submitting, you agree to be contacted about loan options. We never share your data
            without consent. See our{' '}
            <Link to="/privacy-policy" style={{ textDecoration: 'underline' }}>
              Privacy Policy
            </Link>
            .
          </p>
        </form>
      </div>
    </div>
  )
}
