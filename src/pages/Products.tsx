import React, { useState } from 'react';
import './Products.css';

const Products: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Products', count: 45 },
    { id: 'pumps', name: 'Industrial Pumps', count: 15 },
    { id: 'motors', name: 'Electric Motors', count: 12 },
    { id: 'valves', name: 'Control Valves', count: 10 },
    { id: 'monitoring', name: 'Monitoring Systems', count: 8 }
  ];

  const products = [
    {
      id: 1,
      name: "Centrifugal Water Pump - 5HP",
      price: 2850,
      originalPrice: 3200,
      category: "pumps",
      image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&h=300&fit=crop",
      rating: 4.8,
      reviews: 24,
      inStock: true,
      badge: "Best Seller"
    },
    {
      id: 2,
      name: "High-Efficiency Motor - 3HP",
      price: 1950,
      originalPrice: 2200,
      category: "motors",
      image: "https://images.unsplash.com/photo-1565814636199-ae8133055c1c?w=400&h=300&fit=crop",
      rating: 4.9,
      reviews: 18,
      inStock: true,
      badge: "New"
    },
    {
      id: 3,
      name: "Pressure Control Valve - 2 Inch",
      price: 850,
      originalPrice: 950,
      category: "valves",
      image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&h=300&fit=crop",
      rating: 4.7,
      reviews: 12,
      inStock: true,
      badge: "Sale"
    },
    {
      id: 4,
      name: "Digital Pressure Monitor",
      price: 1200,
      originalPrice: 1400,
      category: "monitoring",
      image: "https://images.unsplash.com/photo-1565814636199-ae8133055c1c?w=400&h=300&fit=crop",
      rating: 4.6,
      reviews: 8,
      inStock: false,
      badge: "Out of Stock"
    },
    {
      id: 5,
      name: "Submersible Pump - 7.5HP",
      price: 3200,
      originalPrice: 3600,
      category: "pumps",
      image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&h=300&fit=crop",
      rating: 4.9,
      reviews: 31,
      inStock: true,
      badge: "Premium"
    },
    {
      id: 6,
      name: "Variable Speed Motor - 5HP",
      price: 2450,
      originalPrice: 2800,
      category: "motors",
      image: "https://images.unsplash.com/photo-1565814636199-ae8133055c1c?w=400&h=300&fit=crop",
      rating: 4.8,
      reviews: 15,
      inStock: true,
      badge: "Eco-Friendly"
    },
    {
      id: 7,
      name: "Ball Valve - 4 Inch",
      price: 650,
      originalPrice: 750,
      category: "valves",
      image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&h=300&fit=crop",
      rating: 4.5,
      reviews: 9,
      inStock: true,
      badge: "Economy"
    },
    {
      id: 8,
      name: "Flow Rate Sensor",
      price: 950,
      originalPrice: 1100,
      category: "monitoring",
      image: "https://images.unsplash.com/photo-1565814636199-ae8133055c1c?w=400&h=300&fit=crop",
      rating: 4.7,
      reviews: 6,
      inStock: true,
      badge: "Smart"
    }
  ];

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  const formatPrice = (price: number) => `$${price.toLocaleString()}`;

  return (
    <div className="products-page">
      <div className="container">
        {/* Page Header */}
        <div className="page-header">
          <h1>Our Products</h1>
          <p>Discover our comprehensive range of industrial equipment and solutions</p>
        </div>

        {/* Category Filter */}
        <div className="category-filter">
          <div className="filter-tabs">
            {categories.map((category) => (
              <button
                key={category.id}
                className={`filter-tab ${selectedCategory === category.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category.id)}
              >
                {category.name}
                <span className="count">({category.count})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="products-grid">
          {filteredProducts.map((product) => (
            <div key={product.id} className={`product-card ${!product.inStock ? 'out-of-stock' : ''}`}>
              <div className="product-image">
                <img src={product.image} alt={product.name} />
                <div className={`product-badge ${product.badge.toLowerCase().replace(' ', '-')}`}>
                  {product.badge}
                </div>
                {!product.inStock && (
                  <div className="out-of-stock-overlay">
                    <span>Out of Stock</span>
                  </div>
                )}
              </div>
              
              <div className="product-info">
                <h3>{product.name}</h3>
                
                <div className="product-rating">
                  <div className="stars">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className={`star ${i < Math.floor(product.rating) ? 'filled' : ''}`}>
                        ★
                      </span>
                    ))}
                  </div>
                  <span className="rating-text">
                    {product.rating} ({product.reviews} reviews)
                  </span>
                </div>

                <div className="product-pricing">
                  <span className="current-price">{formatPrice(product.price)}</span>
                  {product.originalPrice > product.price && (
                    <span className="original-price">{formatPrice(product.originalPrice)}</span>
                  )}
                </div>

                <div className="product-actions">
                  <button 
                    className="btn btn-primary" 
                    disabled={!product.inStock}
                  >
                    {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                  </button>
                  <button className="btn btn-outline">View Details</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Products Message */}
        {filteredProducts.length === 0 && (
          <div className="no-products">
            <h3>No products found</h3>
            <p>Try selecting a different category or check back later for new products.</p>
          </div>
        )}

        {/* Product Stats */}
        <div className="product-stats">
          <div className="stat-item">
            <h3>45+</h3>
            <p>Products Available</p>
          </div>
          <div className="stat-item">
            <h3>4.8</h3>
            <p>Average Rating</p>
          </div>
          <div className="stat-item">
            <h3>24/7</h3>
            <p>Customer Support</p>
          </div>
          <div className="stat-item">
            <h3>99%</h3>
            <p>On-Time Delivery</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
