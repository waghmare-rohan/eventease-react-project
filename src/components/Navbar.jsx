import { useState } from 'react'

const links = ['Home', 'About', 'Events', 'Workshops', 'Contact']

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const closeMenu = () => setIsOpen(false)

  return (
    <nav className="navbar navbar-expand-lg sticky-top bg-white border-bottom" aria-label="Primary">
      <div className="container">
        <a className="navbar-brand brand" href="#home" onClick={closeMenu}>
          <span className="icon-box filled"><i className="bi bi-ticket-perforated" /></span> EventEase
        </a>
        <button className="navbar-toggler" type="button" onClick={() => setIsOpen(!isOpen)} aria-expanded={isOpen} aria-label="Toggle navigation menu">
          <span className="navbar-toggler-icon" />
        </button>
        <div className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`}>
          <ul className="navbar-nav mx-auto">
            {links.map((link) => (
              <li className="nav-item" key={link}>
                <a className="nav-link px-3" href={`#${link.toLowerCase()}`} onClick={closeMenu}>{link}</a>
              </li>
            ))}
          </ul>
          <a className="btn btn-coral" href="#register" onClick={closeMenu}>Register Now</a>
        </div>
      </div>
    </nav>
  )
}
