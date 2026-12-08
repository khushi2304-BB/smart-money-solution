import { LOAN_PRODUCTS } from '../../data/loanProducts.js'

export default function LoanProducts() {
  return (
    <section id="products">
      <div className="wrap">
        <h2>Our Loan Products</h2>
        <p className="sub">
          From your first home to your next factory machine, we place your application with the
          lenders most likely to say yes on the best terms.
        </p>
        <div className="grid">
          {LOAN_PRODUCTS.map((p) => (
            <div className="card" key={p.title}>
              <div className="icon">{p.icon}</div>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <span className="tag">{p.tag}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
