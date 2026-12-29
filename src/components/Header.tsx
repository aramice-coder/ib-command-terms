import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <header className="header">
      <Link to="/" className="brand">
        <img src="./ib-world-school.png" alt="IB World School" width="494" height="486" />
        <span>IB 반응지시어</span>
      </Link>
      <Link to="/profile" className="profile-button" aria-label="내 프로필">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="8.5" r="4" />
          <path d="M4 20.5c.8-4 4-6 8-6s7.2 2 8 6" />
        </svg>
      </Link>
    </header>
  )
}
