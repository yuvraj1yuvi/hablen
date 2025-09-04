import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home: React.FC = () => {
  const featuredProducts = [
    {
      id: 1,
      name: "V-GUARD SIETA PLUS 25L VERTICAL STORAGE GEYSER",
      originalPrice: "₹14,859",
      salePrice: "₹8,650",
      image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&h=300&fit=crop",
      category: "Geysers",
      onSale: true
    },
    {
      id: 2,
      name: "1 Hp Texmo Aquatex Pressure Booster Pump With 24 Ltrs Tank",
      originalPrice: "₹23,160",
      salePrice: "₹22,300",
      image: "https://images.unsplash.com/photo-1565814636199-ae8133055c1c?w=400&h=300&fit=crop",
      category: "Pressure Boosters",
      onSale: true
    },
    {
      id: 3,
      name: "5 HP Lubi Horizontal Openwell Submersible Pump 3Phase",
      originalPrice: "₹27,610",
      salePrice: "₹24,000",
      image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&h=300&fit=crop",
      category: "Openwell Pumps",
      onSale: true
    },
    {
      id: 4,
      name: "3HP Lubi Openwell Submersible Pump LHL-2AH 3 Phase",
      originalPrice: "₹24,650",
      salePrice: "₹22,000",
      image: "https://images.unsplash.com/photo-1565814636199-ae8133055c1c?w=400&h=300&fit=crop",
      category: "Openwell Pumps",
      onSale: true
    },
    {
      id: 5,
      name: "1.5 HP Lubi LHMS-115/9 Openwell Pump - Without Starter",
      originalPrice: "₹19,630",
      salePrice: "₹16,300",
      image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&h=300&fit=crop",
      category: "Openwell Pumps",
      onSale: true
    }
  ];

  const categories = [
    { name: "Openwell Pumps", count: "19", icon: "💧" },
    { name: "Centrifugal Pumps", count: "2", icon: "🌊" },
    { name: "Self Priming Pumps", count: "5", icon: "⚡" },
    { name: "Borewell Pumps", count: "7", icon: "🔧" },
    { name: "Pressure Boosters", count: "2", icon: "📈" },
    { name: "Sewage Pumps", count: "1", icon: "🚰" },
    { name: "Borewell Scanning", count: "2", icon: "🔍" },
    { name: "Starters / Panel Boards", count: "0", icon: "⚙️" },
    { name: "Water Level Controllers", count: "1", icon: "📊" },
    { name: "Borewell Cables", count: "1", icon: "🔌" },
    { name: "Geysers", count: "1", icon: "🔥" },
    { name: "Spares / Accessories", count: "0", icon: "🔩" }
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <div className="hero-subtitle">Pumps & Motors Experts</div>
              <h1>TRUSTED SINCE 1994</h1>
              <div className="hero-description">30 + Years of Pumping Excellence</div>
              <div className="hero-actions">
                <Link to="/products" className="btn btn-primary">SHOP NOW</Link>
              </div>
            </div>
                          <div className="hero-image">
                <img src='pump1.png' alt="Centrifugal Pump" />
              </div>
          </div>
          <div className="hero-sidebar">
            <div className="sidebar-card top-brands">
              <h3>TOP BRANDS</h3>
              <p>Best Prices</p>
              <Link to="/products" className="shop-link">Shop Now</Link>
              <div className="card-image">
                <img src="https://images.unsplash.com/photo-1565814636199-ae8133055c1c?w=200&h=150&fit=crop" alt="Openwell Submersible Pump" />
              </div>
            </div>
            <div className="sidebar-card leading-brands">
              <h3>LEADING BRANDS</h3>
              <p>SS Borewell Pumps</p>
              <Link to="/products" className="shop-link">Shop Now</Link>
              <div className="card-image">
                <img src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=200&h=150&fit=crop" alt="Borewell Pump" />
              </div>
            </div>
          </div>
        </div>
        <div className="floating-buttons">
          <div className="floating-btn phone-btn">📞</div>
          <div className="floating-btn whatsapp-btn">💬</div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <h3>500+</h3>
              <p>Projects Completed</p>
            </div>
            <div className="stat-item">
              <h3>25+</h3>
              <p>Years Experience</p>
            </div>
            <div className="stat-item">
              <h3>99%</h3>
              <p>Client Satisfaction</p>
            </div>
            <div className="stat-item">
              <h3>24/7</h3>
              <p>Support Available</p>
            </div>
          </div>
        </div>
      </section>

      {/* Promotional Banners */}
      <section className="promotional-banners">
        <div className="container">
          <div className="banners-grid">
            <div className="banner yellow-banner">
              <div className="banner-content">
                <h3>SET IT</h3>
                <h2>ON DUTY</h2>
                <h3>ALWAYS</h3>
                <Link to="/products" className="banner-link">Shop Now</Link>
              </div>
              <div className="banner-image">
                <img src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=300&h=200&fit=crop" alt="Centrifugal Pump" />
              </div>
            </div>
            <div className="banner blue-banner">
              <div className="banner-content">
                <h4>PANEL BOARDS</h4>
                <h2>STARTERS</h2>
                <h3>PUMP ON</h3>
                <Link to="/products" className="banner-link">Shop Now</Link>
              </div>
              <div className="banner-image">
                <img src="https://images.unsplash.com/photo-1565814636199-ae8133055c1c?w=300&h=200&fit=crop" alt="Panel Board" />
              </div>
            </div>
            <div className="banner orange-banner">
              <div className="banner-content">
                <h4>BIG DISCOUNT</h4>
                <h2>WATER</h2>
                <h3>PUMPS</h3>
                <Link to="/products" className="banner-link">Shop Now</Link>
              </div>
              <div className="banner-image">
                <img src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=300&h=200&fit=crop" alt="Water Pumps" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories">
        <div className="container">
          <div className="section-header">
            <h2>Shop by Categories</h2>
            <p>Check out all the feature categories for simple product discovery.</p>
          </div>
          <div className="categories-grid">
            {categories.map((category, index) => (
              <div key={index} className="category-card">
                <div className="category-image">
                  {(() => {
                    const base = index % 2 === 0 ? 'pump1' : 'pump2';
                    const primary = `/${base}.png`;
                    const fallback = `/${base}.jpg`;
                    return (
                      <img
                        src={primary}
                        alt={category.name}
                        onError={(e) => {
                          if (!e.currentTarget.dataset.fallback) {
                            e.currentTarget.src = fallback;
                            e.currentTarget.dataset.fallback = '1';
                          }
                        }}
                      />
                    );
                  })()}
                </div>
                <h3>{category.name}</h3>
                <p>({category.count})</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-products">
        <div className="container">
          <div className="section-header">
            <h2>Featured Products</h2>
            <p>Check out our collection of the top Featured Products that encourage conversion.</p>
          </div>
          <div className="products-grid">
            {featuredProducts.map((product) => (
              <div key={product.id} className="product-card">
                <div className="product-image">
                  <img src={product.image} alt={product.name} />
                  {product.onSale && <div className="sale-tag">Sale!</div>}
                </div>
                <div className="product-info">
                  <h3>{product.name}</h3>
                  <div className="product-pricing">
                    <span className="original-price">{product.originalPrice}</span>
                    <span className="sale-price">{product.salePrice}</span>
                  </div>
                  <div className="product-actions">
                    <button className="btn btn-primary">ADD TO CART</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-choose-us">
        <div className="container">
          <div className="section-header">
            <h2>Why Choose Hablen Group?</h2>
            <p>We deliver excellence in every project with our commitment to quality and innovation</p>
          </div>
          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-icon">🏆</div>
              <h3>Premium Quality</h3>
              <p>All our products meet the highest industry standards and undergo rigorous quality testing.</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">⚡</div>
              <h3>Fast Delivery</h3>
              <p>Quick and reliable delivery across all regions with our efficient logistics network.</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">🛠️</div>
              <h3>Expert Support</h3>
              <p>Our technical team provides comprehensive support and maintenance services.</p>
            </div>
            <div className="feature-item">
              <div className="feature-icon">💰</div>
              <h3>Competitive Pricing</h3>
              <p>Best-in-class pricing without compromising on quality or service excellence.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Get Started?</h2>
            <p>Contact us today for a personalized quote and expert consultation</p>
            <div className="cta-actions">
              <Link to="/contact" className="btn btn-primary">Contact Us</Link>
              <Link to="/products" className="btn btn-outline">Browse Products</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Scroll to Top Button */}
      <div className="scroll-to-top">
        <button className="scroll-btn">↑</button>
      </div>
    </div>
  );
};

export default Home;
