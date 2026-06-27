import '../styles/navbar.css'

export default function Navbar({ visible }) {
  return (
    <nav className={`navbar ${visible ? 'navbar--visible' : ''}`}>
      <div className="navbar__logo">SOLE</div>
      <ul className="navbar__links">
        <li className="navbar__link">Men</li>
        <li className="navbar__link">Women</li>
        <li className="navbar__link">New Arrivals</li>
        <li className="navbar__link">Sale</li>
      </ul>
      <div className="navbar__icons">
        <span className="navbar__icon" role="button" aria-label="Search">🔍</span>
        <span className="navbar__icon" role="button" aria-label="Cart">🛒</span>
      </div>
    </nav>
  )
}
