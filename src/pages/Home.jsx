import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-content">
            <div className="hero-badge">
              <span>Premium Spice Exporters</span>
            </div>
            <h1 className="hero-title">
              Guntur Gold <span className="highlight">Exports</span>
            </h1>
            <p className="hero-description">
              Direct exporters of premium Turmeric Powder, Chilli Powder, and authentic spices 
              from Guntur, India. We bring farm-fresh quality to global markets with complete 
              traceability and export-grade packaging.
            </p>
            <div className="hero-actions">
              <Link to="/contact" className="btn-primary hero-btn">
                Get Free Quote
              </Link>
              <Link to="/products" className="btn-secondary hero-btn">
                View Products
              </Link>
            </div>
            <div className="hero-stats">
              <div className="stat">
                <span className="stat-number">500+</span>
                <span className="stat-label">Happy Clients</span>
              </div>
              <div className="stat">
                <span className="stat-number">50+</span>
                <span className="stat-label">Countries</span>
              </div>
              <div className="stat">
                <span className="stat-number">1000+</span>
                <span className="stat-label">Tonnes Exported</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-image-container">
              <img 
                className="hero-image" 
                src="/images/hero-spices.jpg" 
                alt="Premium spices from Guntur" 
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'block';
                }}
              />
              <div className="image-fallback" style={{display: 'none'}}>
                <div className="fallback-content">
                  <div className="fallback-icon">🌶️</div>
                  <h3>Guntur Gold Exports</h3>
                  <p>Premium Spices from Guntur</p>
                </div>
              </div>
              <div className="floating-card card-1">
                <span>🌶️</span>
                <span>Chilli Powder</span>
              </div>
              <div className="floating-card card-2">
                <span>🟡</span>
                <span>Turmeric</span>
              </div>
              <div className="floating-card card-3">
                <span>📦</span>
                <span>Export Ready</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="products-section">
        <div className="container">
          <div className="section-header">
            <h2>Our Premium Products</h2>
            <p className="section-subtitle">
              Quality spices sourced directly from Guntur farms, processed with care, and packed for global markets.
            </p>
          </div>

          <div className="products-grid">
            <div className="product-card">
              <div className="product-image">
                <img 
                  src="/images/turmeric-powder.jpg" 
                  alt="Turmeric powder" 
                  onError={(e) => {
                    e.target.style.display = 'none';
                    const fallback = e.target.parentElement.querySelector('.image-fallback');
                    if (fallback) fallback.style.display = 'flex';
                  }}
                />
                <div className="image-fallback" style={{display: 'none'}}>
                  <div className="fallback-icon">🟡</div>
                  <span>Turmeric Powder</span>
                </div>
                <div className="product-badge">Best Seller</div>
              </div>
              <div className="product-content">
                <h3>Turmeric Powder</h3>
                <p>High-curcumin turmeric with bright color and rich aroma. Available in multiple grades for different applications.</p>
                <div className="product-features">
                  <span>Curcumin: 2.5-5%</span>
                  <span>Moisture: &lt;12%</span>
                  <span>Export Grade</span>
                </div>
                <Link to="/products" className="btn-primary product-btn">
                  View Details
                </Link>
              </div>
            </div>

            <div className="product-card">
              <div className="product-image">
                <img 
                  src="/images/chilli-powder.jpg" 
                  alt="Chilli powder" 
                  onError={(e) => {
                    e.target.style.display = 'none';
                    const fallback = e.target.parentElement.querySelector('.image-fallback');
                    if (fallback) fallback.style.display = 'flex';
                  }}
                />
                <div className="image-fallback" style={{display: 'none'}}>
                  <div className="fallback-icon">🌶️</div>
                  <span>Chilli Powder</span>
                </div>
                <div className="product-badge">Popular</div>
              </div>
              <div className="product-content">
                <h3>Chilli Powder</h3>
                <p>Guntur's famous chillies known for vibrant red color and consistent heat. Perfect for food processing and retail.</p>
                <div className="product-features">
                  <span>Bright Red Color</span>
                  <span>30K-40K SHU</span>
                  <span>Consistent Heat</span>
                </div>
                <Link to="/products" className="btn-primary product-btn">
                  View Details
                </Link>
              </div>
            </div>

            <div className="product-card">
              <div className="product-image">
                <img 
                  src="/images/mixed-spices.jpg" 
                  alt="Mixed spices" 
                  onError={(e) => {
                    e.target.style.display = 'none';
                    const fallback = e.target.parentElement.querySelector('.image-fallback');
                    if (fallback) fallback.style.display = 'flex';
                  }}
                />
                <div className="image-fallback" style={{display: 'none'}}>
                  <div className="fallback-icon">🧂</div>
                  <span>Mixed Spices</span>
                </div>
                <div className="product-badge">Variety</div>
              </div>
              <div className="product-content">
                <h3>Other Spices</h3>
                <p>Coriander, cumin, fenugreek and custom spice blends. Flexible packing options for bulk and retail buyers.</p>
                <div className="product-features">
                  <span>Coriander</span>
                  <span>Cumin</span>
                  <span>Fenugreek</span>
                </div>
                <Link to="/products" className="btn-primary product-btn">
                  View All
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quality Assurance Section */}
      <section className="quality-section">
        <div className="container">
          <div className="quality-grid">
            <div className="quality-content">
              <h2>Quality You Can Trust</h2>
              <p>
                Every batch of our spices undergoes rigorous quality checks to ensure they meet 
                international standards. From farm to packaging, we maintain the highest levels 
                of hygiene and quality control.
              </p>
              <div className="quality-features">
                <div className="quality-feature">
                  <div className="feature-icon">🔬</div>
                  <div>
                    <h4>Lab Tested</h4>
                    <p>Regular testing for purity and quality</p>
                  </div>
                </div>
                <div className="quality-feature">
                  <div className="feature-icon">🌱</div>
                  <div>
                    <h4>Natural & Pure</h4>
                    <p>No additives or artificial colors</p>
                  </div>
                </div>
                <div className="quality-feature">
                  <div className="feature-icon">📊</div>
                  <div>
                    <h4>Consistent Quality</h4>
                    <p>Batch-to-batch consistency guaranteed</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="quality-image">
              <img 
                src="/images/quality-check.jpg" 
                alt="Quality checking process" 
                onError={(e) => {
                  e.target.style.display = 'none';
                  const fallback = e.target.parentElement.querySelector('.image-fallback');
                  if (fallback) fallback.style.display = 'flex';
                }}
              />
              <div className="image-fallback" style={{display: 'none'}}>
                <div className="fallback-content">
                  <div className="fallback-icon">⭐</div>
                  <h3>Quality Assured</h3>
                  <p>Premium Spice Quality</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certificates Section */}
      <section className="certificates-section">
        <div className="container">
          <div className="section-header">
            <h2>Quality Certifications</h2>
            <p className="section-subtitle">
              We maintain complete documentation and international certifications for seamless global exports.
            </p>
          </div>

          <div className="certificates-grid">
            <div className="certificate-card">
              <div className="cert-icon">📋</div>
              <h3>FSSAI License</h3>
              <p>Food Safety and Standards Authority of India registration for quality assurance.</p>
            </div>
            <div className="certificate-card">
              <div className="cert-icon">🌍</div>
              <h3>IEC Code</h3>
              <p>Import Export Code authorized by DGFT for international trade operations.</p>
            </div>
            <div className="certificate-card">
              <div className="cert-icon">⭐</div>
              <h3>Spice Board Registration</h3>
              <p>Official recognition from Spices Board India for export authorization.</p>
            </div>
            <div className="certificate-card">
              <div className="cert-icon">🔬</div>
              <h3>Lab Test Reports</h3>
              <p>Regular chemical & microbial analysis reports for quality verification.</p>
            </div>
            <div className="certificate-card">
              <div className="cert-icon">💧</div>
              <h3>Moisture Certificate</h3>
              <p>Quality control testing to ensure optimal moisture content levels.</p>
            </div>
            <div className="certificate-card">
              <div className="cert-icon">🚫</div>
              <h3>Pesticide Residue Report</h3>
              <p>Comprehensive safety screening for pesticide residue levels.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-choose-section">
        <div className="container">
          <div className="section-header">
            <h2>Why Choose Guntur Gold Exports</h2>
            <p className="section-subtitle">
              We combine decades of experience with modern processing to deliver the finest spices from Guntur to your doorstep.
            </p>
          </div>

          <div className="why-grid-perfect">
            <div className="why-card-perfect">
              <div className="why-icon">
                <img src="/images/farmer-connection.jpg" alt="Farmer connection" onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'block';
                }} />
                <span style={{display: 'none'}}>👨‍🌾</span>
              </div>
              <h3>Direct Farmer Connections</h3>
              <p>Strong direct relationships with Guntur farmers ensure traceability and consistent quality from source to shipment.</p>
            </div>
            
            <div className="why-card-perfect">
              <div className="why-icon">
                <img src="/images/turmeric-quality.jpg" alt="High quality turmeric" onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'block';
                }} />
                <span style={{display: 'none'}}>🟡</span>
              </div>
              <h3>High Curcumin Content</h3>
              <p>Premium turmeric varieties with high curcumin content for superior color, flavor, and health benefits.</p>
            </div>
            
            <div className="why-card-perfect">
              <div className="why-icon">
                <img src="/images/lab-testing.jpg" alt="Lab testing" onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'block';
                }} />
                <span style={{display: 'none'}}>🔬</span>
              </div>
              <h3>Rigorous Quality Testing</h3>
              <p>Every batch undergoes comprehensive lab testing including moisture, pesticides, and microbial screening.</p>
            </div>
            
            <div className="why-card-perfect">
              <div className="why-icon">
                <img src="/images/modern-facility.jpg" alt="Modern facility" onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'block';
                }} />
                <span style={{display: 'none'}}>🏭</span>
              </div>
              <h3>Modern Processing</h3>
              <p>State-of-the-art hygienic facilities and export-grade packing to preserve quality during transit.</p>
            </div>
            
            <div className="why-card-perfect">
              <div className="why-icon">
                <img src="/images/global-export.jpg" alt="Global export" onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'block';
                }} />
                <span style={{display: 'none'}}>🌍</span>
              </div>
              <h3>Global Export Experts</h3>
              <p>Experienced with international import regulations and buyer preferences across global markets.</p>
            </div>
            
            <div className="why-card-perfect">
              <div className="why-icon">
                <img src="/images/competitive-pricing.jpg" alt="Competitive pricing" onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'block';
                }} />
                <span style={{display: 'none'}}>💰</span>
              </div>
              <h3>Competitive Pricing</h3>
              <p>Direct sourcing eliminates middlemen, ensuring the best prices for bulk buyers worldwide.</p>
            </div>
          </div>

          <div className="why-choose-cta">
            <Link to="/about" className="btn-primary">
              Learn More About Us
            </Link>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="process-section">
        <div className="container">
          <div className="section-header">
            <h2>Our Export Process</h2>
            <p className="section-subtitle">
              From farm to your doorstep - our streamlined process ensures quality at every step.
            </p>
          </div>
          <div className="process-steps">
            <div className="process-step">
              <div className="step-number">01</div>
              <div className="step-icon">
                <img src="/images/sourcing.jpg" alt="Sourcing" onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'block';
                }} />
                <span style={{display: 'none'}}>👨‍🌾</span>
              </div>
              <h3>Direct Sourcing</h3>
              <p>We source directly from trusted farmers in Guntur region</p>
            </div>
            <div className="process-step">
              <div className="step-number">02</div>
              <div className="step-icon">
                <img src="/images/processing.jpg" alt="Processing" onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'block';
                }} />
                <span style={{display: 'none'}}>🏭</span>
              </div>
              <h3>Quality Processing</h3>
              <p>Modern hygienic processing with quality control checks</p>
            </div>
            <div className="process-step">
              <div className="step-number">03</div>
              <div className="step-icon">
                <img src="/images/testing.jpg" alt="Testing" onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'block';
                }} />
                <span style={{display: 'none'}}>🔬</span>
              </div>
              <h3>Lab Testing</h3>
              <p>Comprehensive testing for quality and safety standards</p>
            </div>
            <div className="process-step">
              <div className="step-number">04</div>
              <div className="step-icon">
                <img src="/images/packaging.jpg" alt="Packaging" onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'block';
                }} />
                <span style={{display: 'none'}}>📦</span>
              </div>
              <h3>Export Packaging</h3>
              <p>Professional packing for international shipping</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Source Premium Spices?</h2>
            <p>Join hundreds of satisfied clients worldwide who trust Guntur Gold Exports for their spice requirements.</p>
            <div className="cta-actions">
              <Link to="/contact" className="btn-primary cta-btn">
                Get Free Quote
              </Link>
              <Link to="/products" className="btn-secondary cta-btn">
                Browse Products
              </Link>
              <a 
                href="https://wa.me/917671939740" 
                className="btn-primary cta-btn"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp Now
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}