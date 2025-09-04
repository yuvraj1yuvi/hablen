import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="header">
      {/* Top Contact Bar */}
      {/* <div className="top-bar">
        <div className="container">
          <div className="top-bar-content">
            <div className="company-name">
              <span>Pumpskart - Dealers for Pumps and Motors</span>
            </div>
            <div className="contact-info">
              <div className="contact-item">
                <span className="icon">📞</span>
                <span>Call Us: +91-98447-44775</span>
              </div>
              <div className="contact-item">
                <span className="icon">✉️</span>
                <span>info@pumpskart.com</span>
              </div>
              <div className="contact-item">
                <span className="icon">👤</span>
                <span>Login</span>
              </div>
            </div>
          </div>
        </div>
      </div> */}

      {/* Main Navigation */}
      <div className="main-nav">
        <div className="container">
          <div className="nav-content">
            <div className="logo">
              <Link to="/">
                <img src="/hablen-logo.png" alt="Hablen Group" className="logo-img" />
              </Link>
            </div>

            <button className="menu-toggle" onClick={toggleMenu}>
              <span></span>
              <span></span>
              <span></span>
            </button>

            <div className="search-bar">
              <input type="text" placeholder="Search products..." />
              <button className="search-btn">SEARCH</button>
            </div>

            <div className="cart">
              <span className="cart-icon">🛒</span>
              <span className="cart-count">1</span>
            </div>
          </div>
        </div>
      </div>

      {/* Category Navigation */}
      <div className="category-nav">
        <div className="container">
          <div className="category-content">
            <button className="category-btn">
              <span className="icon">☰</span>
              <span>SHOP BY CATEGORY</span>
              <span className="arrow">▼</span>
            </button>
            <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
              <ul className="nav-list">
                <li><Link to="/" className="nav-link">Home</Link></li>
                <li><Link to="/products" className="nav-link">Openwell Pumps</Link></li>
                <li><Link to="/products" className="nav-link">Centrifugal Pumps</Link></li>
                <li><Link to="/products" className="nav-link">Self Priming Pumps</Link></li>
                <li><Link to="/products" className="nav-link">More</Link></li>
              </ul>
            </nav>
            <button className="contact-btn">Contact Us</button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
