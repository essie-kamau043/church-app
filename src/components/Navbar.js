import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';
import logoImg from "../images/dc-logo.jpeg";
function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <div className="nav-container">
        <img src={logoImg} alt="Church Logo" className="church-logo" />

        {/* Hamburger button — visible only on mobile via CSS */}
        <button
          className={`nav-toggle ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(prev => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul className={`nav-menu ${menuOpen ? 'open' : ''}`}>
          {[
            { path: '/',         label: 'Home'    },
            { path: '/pastors',  label: 'Pastors' },
            { path: '/sermons',  label: 'Sermons' },
            { path: '/bible',    label: 'Bible'   },
            { path: '/contact',  label: 'Contact' },
          ].map(({ path, label }) => (
            <li className="nav-item" key={path}>
              <Link
                to={path}
                className={`nav-link ${location.pathname === path ? 'active' : ''}`}
                onClick={closeMenu}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;