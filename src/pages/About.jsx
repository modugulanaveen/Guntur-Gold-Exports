import React from "react";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <div className="container">
      <div className="about-content">
        <h1>About Guntur Gold Exports</h1>
        
        <div className="hero-grid" style={{margin: '40px 0'}}>
          <div>
            <p style={{fontSize: '1.1rem', lineHeight: '1.7', marginBottom: '20px'}}>
              <strong>Guntur Gold Exports</strong> is a vertically integrated spice exporter based in Guntur, India — 
              the world-famous source for premium turmeric and chillies. We work directly with trusted farmers 
              and millers to bring high-quality, traceable spices to international buyers.
            </p>
            
            <p style={{lineHeight: '1.7', marginBottom: '20px'}}>
              Our focus is on reliable supply, consistent color and flavor, and export-grade packaging that 
              meets international standards. We understand the specific requirements of markets like the UAE 
              and other GCC countries.
            </p>

            <p style={{lineHeight: '1.7', marginBottom: '20px'}}>
              We are dedicated to traceability and food safety. All our certificates and test reports 
              (FSSAI, IEC, Spice Board registration, lab reports) are available for buyer verification.
            </p>
          </div>
          
          <div className="hero-image-wrap">
            <img 
              className="hero-image" 
              src="/images/about-spices.jpg" 
              alt="Guntur Gold Exports facility"
              onError={(e) => {
                e.target.style.display = 'none';
                const fallback = e.target.parentElement.querySelector('.image-fallback');
                if (fallback) fallback.style.display = 'flex';
              }}
            />
            <div className="image-fallback" style={{display: 'none'}}>
              <div className="fallback-content">
                <div className="fallback-icon">🏭</div>
                <h3>Guntur Gold Exports</h3>
                <p>Premium Spice Processing</p>
              </div>
            </div>
          </div>
        </div>

        {/* Our Mission */}
        <div className="why-card-perfect" style={{margin: '30px 0', textAlign: 'center'}}>
          <h2 style={{marginTop: '0', color: 'var(--darker)'}}>Our Mission</h2>
          <p style={{fontSize: '1.1rem', lineHeight: '1.7', margin: '0'}}>
            To become the most trusted partner for international spice buyers by delivering consistent quality, 
            competitive pricing, and reliable supply chain management from the heart of India's spice region.
          </p>
        </div>

        {/* Services Overview */}
        <div style={{margin: '40px 0'}}>
          <h2 style={{textAlign: 'center', marginBottom: '30px'}}>What We Offer</h2>
          <div className="why-grid-perfect">
            <div className="why-card-perfect">
              <div className="why-icon">
                <span>🔍</span>
              </div>
              <h3>Quality Control</h3>
              <p>Strict quality control measures at every stage from sourcing to packaging.</p>
            </div>
            <div className="why-card-perfect">
              <div className="why-icon">
                <span>🧪</span>
              </div>
              <h3>Laboratory Testing</h3>
              <p>Comprehensive testing for moisture, pesticide residue, and microbial screening.</p>
            </div>
            <div className="why-card-perfect">
              <div className="why-icon">
                <span>🏭</span>
              </div>
              <h3>Hygienic Processing</h3>
              <p>Modern grinding facilities and hygienic processing units.</p>
            </div>
            <div className="why-card-perfect">
              <div className="why-icon">
                <span>📦</span>
              </div>
              <h3>Customized Packing</h3>
              <p>Flexible packing options for both bulk and retail buyers.</p>
            </div>
            <div className="why-card-perfect">
              <div className="why-icon">
                <span>📄</span>
              </div>
              <h3>Export Documentation</h3>
              <p>Full export documentation support and regulatory compliance.</p>
            </div>
            <div className="why-card-perfect">
              <div className="why-icon">
                <span>🤝</span>
              </div>
              <h3>Buyer Support</h3>
              <p>Dedicated support for buyer-specific requirements and market needs.</p>
            </div>
          </div>
        </div>

        {/* Certificates */}
        <div className="certificates-section">
          <h2 style={{textAlign: 'center', marginBottom: '30px'}}>Our Certifications</h2>
          <p className="help-text" style={{textAlign: 'center', marginBottom: '30px'}}>
            We are dedicated to traceability and food safety. All our certificates and test reports 
            are available for buyer verification.
          </p>
          
          <div className="certificates-grid">
            <div className="certificate-card">
              <div className="cert-icon">📋</div>
              <h3>FSSAI License</h3>
              <p>Food Safety and Standards Authority of India registration</p>
            </div>
            <div className="certificate-card">
              <div className="cert-icon">🌍</div>
              <h3>IEC Code</h3>
              <p>Import Export Code for international trade</p>
            </div>
            <div className="certificate-card">
              <div className="cert-icon">⭐</div>
              <h3>Spice Board Registration</h3>
              <p>Official recognition from Spices Board India</p>
            </div>
            <div className="certificate-card">
              <div className="cert-icon">🔬</div>
              <h3>Quality Test Reports</h3>
              <p>Regular laboratory analysis reports</p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div style={{textAlign: 'center', marginTop: '50px', padding: '30px', background: 'linear-gradient(135deg, #fff9f3, #fff)', borderRadius: '12px'}}>
          <h2 style={{marginTop: '0'}}>Ready to Partner With Us?</h2>
          <p style={{marginBottom: '25px'}}>Contact us for samples, pricing, or to discuss your specific requirements.</p>
          <div>
            <Link to="/contact" className="btn-primary" style={{display: 'inline-block', padding: '12px 30px'}}>
              Contact Us for a Quote
            </Link>
            <a 
              href="/company-profile.pdf" 
              className="btn-ghost" 
              style={{marginLeft: '15px', display: 'inline-block', padding: '12px 25px'}}
              onClick={(e) => {
                e.preventDefault();
                alert('Company profile download will be available soon.');
              }}
            >
              Download Company Profile
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}