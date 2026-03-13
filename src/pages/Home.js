import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';
import churchImg from "../images/billboard.jpeg";
import logoImg from "../images/dc-logo.jpeg";
function Home() {
  return (
    <div className="home-page">

      {/* Hero Section with Background Image */}
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <img src={logoImg} alt="Church Logo" className="church-logo" />
          <h1>Welcome to Our Church Community</h1>
          <p>Connect, Grow, and Worship Together</p>
          <div className="hero-buttons">
            <Link to="/sermons" className="cta-button primary">
              🎵 Listen to Latest Sermons
            </Link>
            <Link to="/contact" className="cta-button secondary">
              📞 Get Connected
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section with Icons */}
      <section className="features-section">
        <h2>What We Offer</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <div className="feature-icon">👥</div>
            </div>
            <h3>Meet Our Pastors</h3>
            <p>Get to know the spiritual leaders guiding our church community.</p>
            <Link to="/pastors" className="feature-link">Learn More →</Link>
          </div>

          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <div className="feature-icon">🎵</div>
            </div>
            <h3>Sermon Archive</h3>
            <p>Access past sermons in audio and video format anytime, anywhere.</p>
            <Link to="/sermons" className="feature-link">Browse Sermons →</Link>
          </div>

          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <div className="feature-icon">📖</div>
            </div>
            <h3>Bible Resources</h3>
            <p>Daily devotionals, Bible verses, and study materials for spiritual growth.</p>
            <Link to="/bible" className="feature-link">Explore Resources →</Link>
          </div>

          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <div className="feature-icon">📞</div>
            </div>
            <h3>Get in Touch</h3>
            <p>Connect with our church staff and follow us on social media.</p>
            <Link to="/contact" className="feature-link">Contact Us →</Link>
          </div>
        </div>
      </section>

      {/* Church Image Section */}
      <section className="church-image-section">
        <div className="church-image-container">
          <img src={churchImg} alt="Our Church" className="church-image" />
          <div className="church-image-overlay">
            <h2>Our Beautiful Church Home</h2>
            <p>A place of worship, fellowship, and community</p>
          </div>
        </div>
      </section>

      {/* Quick Info Section */}
      <section className="info-section">
        <div className="info-container">
          <div className="info-card">
            <div className="info-icon">📅</div>
            <h3>Service Times</h3>
            <p>Sunday: 9:00 AM &amp; 11:00 AM</p>
            <p>Wednesday: 7:00 PM</p>
          </div>

          <div className="info-card">
            <div className="info-icon">📍</div>
            <h3>Location</h3>
            <p>123 Church Street</p>
            <p>Nairobi, Kenya</p>
          </div>

          <div className="info-card">
            <div className="info-icon">🙏</div>
            <h3>Prayer Request</h3>
            <p>We're here to pray for you</p>
            <Link to="/contact" className="info-link">Submit Request</Link>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="cta-section">
        <h2>Join Our Community Today</h2>
        <p>Experience faith, fellowship, and spiritual growth</p>
        <div className="cta-buttons">
          <Link to="/contact" className="cta-primary">Get Connected</Link>
          <Link to="/sermons" className="cta-secondary">Watch Latest Sermon</Link>
        </div>
      </section>

    </div>
  );
}

export default Home;