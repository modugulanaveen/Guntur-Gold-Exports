import React from 'react';
import { FaFacebook, FaInstagram, FaWhatsapp, FaLinkedin, FaPhone, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Company Info */}
        <div className="footer-section">
          <Link to="/" className="footer-logo">
            <span className="brand-mark">G</span>
            <div className="brand-text">
              <span className="brand-name">Guntur Gold</span>
              <span className="brand-sub">Exports</span>
            </div>
          </Link>
          <p>
            Premium exporters of turmeric, chillies, and spices from Guntur, India. 
            We focus on quality processing, hygienic packing and timely exports to global markets.
          </p>
          
          <div className="footer-socials">
            <a href="https://wa.me/917671939740" target="_blank" rel="noreferrer" aria-label="WhatsApp">
              <FaWhatsapp />
            </a>
            <a href="https://www.facebook.com/people/Modugula-Naveen/100072489515105/" target="_blank" rel="noreferrer" aria-label="Facebook">
              <FaFacebook />
            </a>
            <a href="https://www.instagram.com/eswer1123541/" target="_blank" rel="noreferrer" aria-label="Instagram">
              <FaInstagram />
            </a>
            <a href="https://www.linkedin.com/in/naveen-modugula/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <FaLinkedin />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/products">Products</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/updates">Updates</Link></li>
            <li><Link to="/complaints">Support</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="footer-section">
          <h3>Contact Info</h3>
          <div className="contact-details">
            <p style={{display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px'}}>
              <FaMapMarkerAlt style={{color: 'var(--accent)', flexShrink: 0}} />
              <span>Guntur, Andhra Pradesh, India - 522001</span>
            </p>
            <p style={{display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px'}}>
              <FaPhone style={{color: 'var(--accent)', flexShrink: 0}} />
              <a href="tel:+917671939740" style={{color: '#bdc3c7', textDecoration: 'none'}}>+91 7671939740</a>
            </p>
            <p style={{display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px'}}>
              <FaEnvelope style={{color: 'var(--accent)', flexShrink: 0}} />
              <a href="mailto:info@gunturgoldexports.com" style={{color: '#bdc3c7', textDecoration: 'none'}}>
                info@gunturgoldexports.com
              </a>
            </p>
          </div>
          
          <div style={{marginTop: '25px'}}>
            <h4 style={{color: '#fff', marginBottom: '15px', fontSize: '1.1rem'}}>Business Hours</h4>
            <p style={{color: '#bdc3c7', fontSize: '0.9rem', marginBottom: '5px'}}>Monday - Saturday: 9:00 AM - 6:00 PM</p>
            <p style={{color: '#bdc3c7', fontSize: '0.9rem'}}>Sunday: Closed</p>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        <div style={{color: '#95a5a6'}}>
          © 2024 Guntur Gold Exports. All rights reserved.
        </div>
        <div className="footer-links">
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms of Service</Link>
          <Link to="/shipping">Shipping Policy</Link>
          <Link to="/quality">Quality Standards</Link>
        </div>
      </div>
    </footer>
  );
}