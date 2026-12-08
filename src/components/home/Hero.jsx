import { Link } from 'react-router-dom'
import { STATS } from '../../data/site.js'

export default function Hero() {
  return (
    <>
      <section className="hero" style={{ paddingBottom: 120 }}>
        <div className="wrap">
          <h1>
            The right loan, from <em>300+ Banks &amp; NBFCs</em>, under one roof
          </h1>
          <p>
            We compare lenders, shortlist the best-fit offers and handle the paperwork, so you get
            faster approvals and better terms for every stage of your financial life.
          </p>
          <div className="actions">
            <Link className="btn" to="/#contact">
              Get a Free Loan Assessment
            </Link>
            <Link className="btn ghost" to="/#products">
              Explore Loan Products
            </Link>
          </div>
        </div>
      </section>

      <div className="wrap">
        <div className="stats">
          {STATS.map((s) => (
            <div className="stat" key={s.label}>
              <b>{s.value}</b>
              <small>{s.label}</small>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
