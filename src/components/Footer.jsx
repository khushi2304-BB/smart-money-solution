import { Link } from 'react-router-dom'
import { CONTACT } from '../data/site.js'

const QUICK_LINKS = [
  { to: '/#products', label: 'Loan Products' },
  { to: '/#how', label: 'How It Works' },
  { to: '/#calc', label: 'EMI Calculator' },
  { to: '/#contact', label: 'Contact Us' },
  { to: '/privacy-policy', label: 'Privacy Policy' },
]

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="fgrid">
          <div>
            <h4>Smart Money Solution</h4>
            <p>
              A loan distribution firm connecting borrowers with 300+ banks and NBFCs for home,
              business, personal, education, auto and project financing.
            </p>
          </div>
          <div>
            <h4>Quick Links</h4>
            {QUICK_LINKS.map((l) => (
              <Link key={l.to} to={l.to}>
                {l.label}
              </Link>
            ))}
          </div>
          <div>
            <h4>Contact</h4>
            <a href={`tel:${CONTACT.phoneHref}`}>{CONTACT.phone}</a>
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            <p>{CONTACT.hours}</p>
          </div>
        </div>
        <div className="disc">
          Smart Money Solution is a loan distribution service and is not a bank or NBFC. Loans are
          subject to lender approval, eligibility, credit assessment and applicable terms. Interest
          rates, fees and tenures are indicative and set by the respective lenders. This website does
          not constitute financial advice. © {new Date().getFullYear()} Smart Money Solution. All
          rights reserved.
        </div>
      </div>
    </footer>
  )
}
