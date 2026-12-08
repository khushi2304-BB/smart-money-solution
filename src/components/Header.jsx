import { Link } from 'react-router-dom'

const NAV_LINKS = [
  { to: '/#products', label: 'Loans' },
  { to: '/#how', label: 'How It Works' },
  { to: '/#why', label: 'Why Us' },
  { to: '/#calc', label: 'EMI Calculator' },
  { to: '/#contact', label: 'Contact' },
]

export default function Header() {
  return (
    <header>
      <div className="wrap">
        <Link to="/" className="logo">
          Smart Money <span>Solution</span>
        </Link>
        <nav>
          {NAV_LINKS.map((l) => (
            <Link key={l.to} to={l.to}>
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
