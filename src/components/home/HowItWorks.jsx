import { STEPS, WHY_US } from '../../data/site.js'

export default function HowItWorks() {
  return (
    <section id="how" className="alt">
      <div className="wrap split">
        <div>
          <h2>How It Works</h2>
          <p className="sub" style={{ marginBottom: 24 }}>
            Four simple steps from enquiry to disbursal. Our team handles the lender coordination so
            you can focus on what matters.
          </p>
          <div className="steps">
            {STEPS.map((s) => (
              <div className="step" key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
        <div id="why">
          <h2>Why Smart Money Solution?</h2>
          <p className="sub" style={{ marginBottom: 20 }}>
            Access to many lenders means more choice, better comparison and a stronger negotiating
            position for you.
          </p>
          <ul className="checks">
            {WHY_US.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
