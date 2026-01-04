import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { sampleProducts } from '../../data/sampleProducts';
import Navbar from '../Navbar';
import './ProductList.css';

const ProductList = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [filteredProducts, setFilteredProducts] = useState(sampleProducts);
  const categories = ['All', 'Laptops', 'Computers', 'PC Components', 'CCTV'];
  const productCardsRef = useRef([]);

  useEffect(() => {
    const newFiltered = selectedCategory === 'All'
      ? sampleProducts
      : sampleProducts.filter(p => p.category === selectedCategory);
    
    setFilteredProducts(newFiltered);
    
    // Reset animations
    setTimeout(() => {
      productCardsRef.current.forEach((card, idx) => {
        if (card) {
          card.style.animation = 'none';
          setTimeout(() => {
            card.style.animation = `fadeInUp 0.6s ease-out ${idx * 0.1}s both`;
          }, 10);
        }
      });
    }, 100);
  }, [selectedCategory]);

  useEffect(() => {
    // Intersection Observer for scroll animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.1 }
    );
    
    productCardsRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });
    
    return () => observer.disconnect();
  }, [filteredProducts]);

  return (
    <div className="products-page">
      <Navbar />
      <div className="products-container">
        <div className="products-header animate-fade-in-up">
          <h1>Our Products</h1>
          <p>Explore our collection with immersive 3D viewing</p>
        </div>

        <div className="category-filters animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          {categories.map(category => (
            <button
              key={category}
              className={`filter-btn ${selectedCategory === category ? 'active' : ''} animate-scale-in`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="products-grid">
          {filteredProducts.map((product, idx) => (
            <Link
              key={product.id}
              to={`/products/${product.id}`}
              className="product-card animate-fade-in-up"
              ref={(el) => (productCardsRef.current[idx] = el)}
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <div className="product-image-container">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="product-image"
                />
                {product.discount > 0 && (
                  <span className="discount-badge animate-bounce-in">-{product.discount}%</span>
                )}
                {product.has3D && (
                  <span className="badge-3d animate-pulse-slow">3D View</span>
                )}
              </div>
              
              <div className="product-info">
                <span className="product-category">{product.category}</span>
                <h3 className="product-name">{product.name}</h3>
                
                <div className="product-rating">
                  <span className="stars">★★★★★</span>
                  <span className="rating-text">({product.rating}) {product.reviews} reviews</span>
                </div>

                <div className="product-price">
                  {product.discount > 0 && (
                    <span className="original-price">₹{product.price.toLocaleString('en-IN')}</span>
                  )}
                  <span className="current-price">
                    ₹{(product.price * (1 - product.discount / 100)).toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                  </span>
                </div>

                <div className="product-stock">
                  {product.stock > 0 ? (
                    <span className="in-stock">✓ In Stock ({product.stock} available)</span>
                  ) : (
                    <span className="out-of-stock">Out of Stock</span>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductList;
