import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLinkClick = () => {
    setMenuOpen(false)
  }

  return (
    <header className="site-header">
      <div className="navbar-inner">
        <Link to="/" className="brand-link" onClick={handleLinkClick}>
          <span className="brand-mark" aria-hidden="true">
            W
          </span>
          <span>Waymark</span>
        </Link>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>

        <nav
          id="primary-navigation"
          aria-label="Primary navigation"
          className={`nav-menu ${menuOpen ? 'is-open' : ''}`}
        >
          <ul className="nav-links">
            <li>
              <NavLink
                to="/"
                end
                onClick={handleLinkClick}
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'active' : ''}`
                }
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/dashboard"
                onClick={handleLinkClick}
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'active' : ''}`
                }
              >
                Dashboard
              </NavLink>
            </li>
          </ul>

          <div className="nav-auth-actions">
            <NavLink
              to="/login"
              onClick={handleLinkClick}
              className={({ isActive }) =>
                `btn btn-outline nav-btn ${isActive ? 'active-auth' : ''}`
              }
            >
              Login
            </NavLink>
            <NavLink
              to="/signup"
              onClick={handleLinkClick}
              className={({ isActive }) =>
                `btn btn-primary nav-btn ${isActive ? 'active-auth-solid' : ''}`
              }
            >
              Signup
            </NavLink>
          </div>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
