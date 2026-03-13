import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';
import logoImg from '../images/dc-logo.jpeg';
function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <img src={logoImg} alt="Church Logo" className="church-logo" />
        </Link>
        <ul className="nav-menu">
          <li className="nav-item">
            <Link to="/" className="nav-link">Home</Link>
          </li>
          <li className="nav-item">
            <Link to="/pastors" className="nav-link">Pastors</Link>
          </li>
          <li className="nav-item">
            <Link to="/sermons" className="nav-link">Sermons</Link>
          </li>
          <li className="nav-item">
            <Link to="/bible" className="nav-link">Bible</Link>
          </li>
          <li className="nav-item">
            <Link to="/contact" className="nav-link">Contact</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;