import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* About Section */}
        <div className="footer-section">
          <h3>About Us</h3>
          <p>
            We are a community of believers dedicated to spreading the love of Christ 
            and serving our community with faith, hope, and love.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/pastors">Our Pastors</Link>
          <Link to="/sermons">Sermons</Link>
          <Link to="/bible">Bible Resources</Link>
          <Link to="/contact">Contact Us</Link>
        </div>

        {/* Contact Info */}
        <div className="footer-section">
          <h3>Contact</h3>
          <p>📍 123 Church Street, Nairobi, Kenya</p>
          <p>📧 info@church.com</p>
          <p>📱 +254 123 456 789</p>
        </div>

        {/* Service Times */}
        <div className="footer-section">
          <h3>Service Times</h3>
          <p>Sunday Worship: 9:00 AM & 11:00 AM</p>
          <p>Wednesday Service: 7:00 PM</p>
          <p>Friday Prayer: 6:00 PM</p>
        </div>
      </div>

      {/* Social Media Links */}
      <div className="footer-social">
        <h3>Follow Us</h3>
        <div className="social-links">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-icon">
            <span>f</span>
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-icon">
            <span>📷</span>
          </a>
          <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="social-icon">
            <span>▶️</span>
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon">
            <span>🐦</span>
          </a>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <p>&copy; {currentYear} Church App. All rights reserved.</p>
        <p>Built with ❤️ for our community</p>
      </div>
    </footer>
  );
}

export default Footer;