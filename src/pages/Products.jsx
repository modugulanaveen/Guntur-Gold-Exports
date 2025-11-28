import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Products() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const products = [
    {
      id: 1,
      name: "Turmeric Powder",
      description: "High-curcumin turmeric powder available in multiple grades. Perfect for food processing, pharmaceutical, and retail markets.",
      specs: ["Curcumin: 2.5-5%", "Moisture: <12%", "Packing: 25kg bags", "Shelf Life: 24 months"],
      image: "/images/turmeric-powder.jpg",
      grades: ["Premium", "Standard", "Commercial"]
    },
    {
      id: 2,
      name: "Chilli Powder",
      description: "Guntur's famous chilli powder known for its vibrant color and consistent heat level. Ideal for food manufacturers and retailers.",
      specs: ["Color: Bright Red", "Pungency: 30,000-40,000 SHU", "Packing: Custom", "Shelf Life: 18 months"],
      image: "/images/chilli-powder.jpg",
      grades: ["Extra Hot", "Medium", "Mild"]
    },
    {
      id: 3,
      name: "Coriander Powder",
      description: "Aromatic coriander powder with fresh flavor profile. Sourced from quality seeds and ground to perfection.",
      specs: ["Aroma: Fresh", "Texture: Fine", "Packing: 25kg bags", "Shelf Life: 18 months"],
      image: "/images/coriander-powder.jpg",
      grades: ["Premium", "Standard"]
    },
    {
      id: 4,
      name: "Cumin Powder",
      description: "Rich, aromatic cumin powder with distinctive flavor. Essential for spice blends and culinary applications.",
      specs: ["Aroma: Strong", "Color: Brown", "Packing: 25kg bags", "Shelf Life: 18 months"],
      image: "/images/cumin-powder.jpg",
      grades: ["Premium", "Standard"]
    },
    {
      id: 5,
      name: "Spice Blends",
      description: "Custom spice blends prepared to your specifications. Perfect for restaurants, food processors, and retail brands.",
      specs: ["Custom Formulations", "Hygienic Processing", "Private Labeling", "Quality Assurance"],
      image: "/images/spice-blends.jpg",
      grades: ["Custom"]
    },
    {
      id: 6,
      name: "Whole Spices",
      description: "Premium whole spices including turmeric fingers, chillies, coriander seeds, and cumin seeds.",
      specs: ["Whole Form", "Sun Dried", "Carefully Sorted", "Export Quality"],
      image: "/images/whole-spices.jpg",
      grades: ["Premium", "Standard"]
    }
  ];

  const handleQuoteRequest = (productName) => {
    window.open(`https://wa.me/917671939740?text=Hello! I'm interested in ${productName}. Please share details and pricing.`, '_blank');
  };

  return (
    <div className="container">
      <div className="products-header">
        <h1>Our Products</h1>
        <p className="help-text">
          Premium quality spices from Guntur, India. Available for bulk export with complete documentation.
        </p>
      </div>

      <div className="products-grid">
        {products.map(product => (
          <div key={product.id} className="product-card">
            <div className="product-image">
              <img 
                src={product.image} 
                alt={product.name}
                onError={(e) => {
                  e.target.style.display = 'none';
                  const fallback = e.target.parentElement.querySelector('.image-fallback');
                  if (fallback) fallback.style.display = 'flex';
                }}
              />
              <div className="image-fallback" style={{display: 'none'}}>
                <div className="fallback-icon">
                  {product.id === 1 ? '🟡' : 
                   product.id === 2 ? '🌶️' : 
                   product.id === 3 ? '🌿' : 
                   product.id === 4 ? '🟤' : 
                   product.id === 5 ? '🧂' : '📦'}
                </div>
                <span>{product.name}</span>
              </div>
              <div className="product-badge">
                {product.grades[0]}
              </div>
            </div>
            <div className="product-content">
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              
              <div style={{marginTop: '15px'}}>
                <strong>Available Grades:</strong>
                <div style={{display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '5px'}}>
                  {product.grades.map((grade, index) => (
                    <span key={index} style={{
                      background: 'rgba(211, 84, 0, 0.1)',
                      color: '#d35400',
                      padding: '4px 8px',
                      borderRadius: '6px',
                      fontSize: '12px',
                      fontWeight: '600'
                    }}>
                      {grade}
                    </span>
                  ))}
                </div>
              </div>

              <div style={{marginTop: '15px'}}>
                <strong>Key Specifications:</strong>
                <ul style={{paddingLeft: '20px', marginTop: '8px', color: 'var(--muted)'}}>
                  {product.specs.map((spec, index) => (
                    <li key={index} style={{marginBottom: '4px', fontSize: '0.9rem'}}>
                      {spec}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="card-actions" style={{marginTop: '20px', display: 'flex', gap: '10px'}}>
                <button 
                  className="btn-primary" 
                  onClick={() => handleQuoteRequest(product.name)}
                  style={{flex: 1}}
                >
                  Get Quote
                </button>
                <Link to="/contact" className="btn-ghost" style={{flex: 1, textAlign: 'center'}}>
                  Contact Sales
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bulk Order Section */}
      <section className="certificates-section" style={{marginTop: '50px'}}>
        <h2 style={{textAlign: 'center', marginBottom: '30px'}}>Bulk Export Services</h2>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginTop: '20px'}}>
          <div className="why-card-perfect">
            <div className="why-icon">
              <span>📦</span>
            </div>
            <h3>Custom Packing</h3>
            <p>Available in 25kg bags, 1kg retail packs, or custom packaging as per buyer requirements.</p>
          </div>
          <div className="why-card-perfect">
            <div className="why-icon">
              <span>⭐</span>
            </div>
            <h3>Quality Assurance</h3>
            <p>Every batch tested for quality, purity, and safety standards before shipping.</p>
          </div>
          <div className="why-card-perfect">
            <div className="why-icon">
              <span>📄</span>
            </div>
            <h3>Documentation</h3>
            <p>Complete export documentation including certificates of origin, phytosanitary certificates.</p>
          </div>
          <div className="why-card-perfect">
            <div className="why-icon">
              <span>🚚</span>
            </div>
            <h3>Logistics</h3>
            <p>Door-to-door logistics support with reliable shipping partners worldwide.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section" style={{marginTop: '50px'}}>
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Order?</h2>
            <p>Contact us for bulk pricing, samples, and custom requirements.</p>
            <div className="cta-actions">
              <Link to="/contact" className="btn-primary cta-btn">
                Get Quote Now
              </Link>
              <a 
                href="https://wa.me/917671939740" 
                className="btn-secondary cta-btn"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}