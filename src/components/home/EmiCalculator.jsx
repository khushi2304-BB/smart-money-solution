import { useState } from 'react'

const fmt = (n) => Math.round(n).toLocaleString('en-IN')

function computeEmi(principal, annualRate, years) {
  const r = annualRate / 12 / 100
  const n = years * 12
  const emi = r === 0 ? principal / n : (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
  return { emi, total: emi * n, interest: emi * n - principal }
}

export default function EmiCalculator() {
  const [amount, setAmount] = useState(2500000)
  const [rate, setRate] = useState(9)
  const [tenure, setTenure] = useState(20)

  const { emi, total, interest } = computeEmi(amount, rate, tenure)

  return (
    <div>
      <h2>EMI Calculator</h2>
      <p className="sub">
        Estimate your monthly instalment before you apply. Figures are indicative; final rates depend
        on the lender and your profile.
      </p>
      <div className="calc">
        <label htmlFor="amt" className="lbl" style={{ color: 'var(--ink)' }}>
          <span>Loan Amount</span>
          <span>₹ {fmt(amount)}</span>
        </label>
        <input
          type="range"
          id="amt"
          min="100000"
          max="10000000"
          step="50000"
          value={amount}
          onChange={(e) => setAmount(+e.target.value)}
        />

        <label htmlFor="rate" className="lbl" style={{ color: 'var(--ink)' }}>
          <span>Interest Rate (p.a.)</span>
          <span>{rate.toFixed(2)}%</span>
        </label>
        <input
          type="range"
          id="rate"
          min="6"
          max="20"
          step="0.1"
          value={rate}
          onChange={(e) => setRate(+e.target.value)}
        />

        <label htmlFor="ten" className="lbl" style={{ color: 'var(--ink)' }}>
          <span>Tenure</span>
          <span>
            {tenure} {tenure === 1 ? 'year' : 'years'}
          </span>
        </label>
        <input
          type="range"
          id="ten"
          min="1"
          max="30"
          step="1"
          value={tenure}
          onChange={(e) => setTenure(+e.target.value)}
        />

        <div className="out">
          <div style={{ color: 'var(--muted)' }}>Estimated Monthly EMI</div>
          <b>₹ {fmt(emi)}</b>
          <div style={{ color: 'var(--muted)', fontSize: '.9rem', marginTop: 6 }}>
            Total payable: ₹ {fmt(total)} &nbsp;|&nbsp; Interest: ₹ {fmt(interest)}
          </div>
        </div>
      </div>
    </div>
  )
}
