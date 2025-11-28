import React, { useState } from "react";
import { FaFacebook, FaInstagram, FaWhatsapp, FaPhone, FaEnvelope, FaMapMarkerAlt, FaVideo, FaComments, FaCheckCircle, FaArrowRight } from "react-icons/fa";
// import "./Contact.css";

export default function Contact() {
  const [activeTab, setActiveTab] = useState('chat');
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    product: "",
    quantity: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const sendViaWhatsApp = (data) => {
    const message = `🌟 *NEW CONTACT FORM SUBMISSION* 🌟
    
📋 *Contact Details:*
👤 Name: ${data.name}
📧 Email: ${data.email}
🏢 Company: ${data.company || 'Not provided'}

🛍️ *Product Interest:*
📦 Product: ${data.product || 'Not specified'}
📊 Quantity: ${data.quantity || 'Not specified'}

💬 *Message:*
${data.message}

📞 *Follow Up:*
Please contact ${data.name} at ${data.email}${data.company ? ` from ${data.company}` : ''}`;

    const whatsappUrl = `https://wa.me/917671939740?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      sendViaWhatsApp(formData);
      setSubmitted(true);
      setTimeout(() => {
        setFormData({ 
          name: "", 
          email: "", 
          company: "", 
          product: "", 
          quantity: "", 
          message: "" 
        });
        setSubmitted(false);
      }, 5000);

    } catch (error) {
      console.error('Error sending message:', error);
      alert('There was an error sending your message. Please try using WhatsApp directly.');
    } finally {
      setLoading(false);
    }
  };

  const scheduleVideoCall = () => {
    const message = "Hello Guntur Gold Exports! I'd like to schedule a video call to discuss spice exports.";
    window.open(`https://wa.me/917671939740?text=${encodeURIComponent(message)}`, '_blank');
  };

  const startChat = (type = 'general') => {
    const messages = {
      general: "Hello Guntur Gold Exports! I have some questions about your products.",
      pricing: "Hello! I need pricing information for your spice products.",
      samples: "Hello! I would like to request product samples.",
      technical: "Hello! I need technical specifications and quality details."
    };
    
    window.open(`https://wa.me/917671939740?text=${encodeURIComponent(messages[type])}`, '_blank');
  };

  const quickInquiry = (product) => {
    const message = `Hello! I'm interested in ${product}. Please share details and pricing.`;
    window.open(`https://wa.me/917671939740?text=${encodeURIComponent(message)}`, '_blank');
  };

  if (submitted) {
    return (
      <div className="contact-page">
        <div className="container">
          <div className="success-message">
            <FaCheckCircle className="success-icon" />
            <h2>Message Sent Successfully!</h2>
            <p>Thank you for your inquiry. We have received your message and will contact you within 24 hours.</p>
            <p>📱 A copy has been sent to our WhatsApp for immediate attention.</p>
            <button 
              className="btn-primary" 
              onClick={() => setSubmitted(false)}
              style={{marginTop: '20px'}}
            >
              Send Another Message
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="contact-page">
      <div className="container">
        {/* Header Section */}
        <div className="contact-header">
          <h1 className="contact-title">Get In Touch</h1>
          <p className="contact-subtitle">
            Ready to source premium spices from Guntur? Choose your preferred way to connect with us.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="contact-main-grid">
          {/* Left Side - Contact Methods */}
          <div className="contact-methods">
            <div className="method-card primary-method">
              <div className="method-icon">
                <FaWhatsapp />
              </div>
              <div className="method-content">
                <h3>WhatsApp Business</h3>
                <p>Instant responses for quick inquiries, pricing, and samples</p>
                <button 
                  className="btn-primary method-btn"
                  onClick={() => startChat('general')}
                >
                  Start Chat <FaArrowRight />
                </button>
              </div>
            </div>

            <div className="method-card">
              <div className="method-icon">
                <FaVideo />
              </div>
              <div className="method-content">
                <h3>Video Consultation</h3>
                <p>Schedule a call for detailed discussions about bulk orders</p>
                <button 
                  className="btn-secondary method-btn"
                  onClick={scheduleVideoCall}
                >
                  Schedule Call <FaArrowRight />
                </button>
              </div>
            </div>

            <div className="method-card">
              <div className="method-icon">
                <FaPhone />
              </div>
              <div className="method-content">
                <h3>Direct Call</h3>
                <p>Speak directly with our export manager for urgent matters</p>
                <button 
                  className="btn-primary method-btn"
                  onClick={() => window.open('tel:+917671939740', '_blank')}
                >
                  Call Now <FaArrowRight />
                </button>
              </div>
            </div>

            {/* Contact Info */}
            <div className="contact-info-sidebar">
              <h4>Contact Information</h4>
              <div className="contact-details">
                <div className="contact-detail-item">
                  <FaMapMarkerAlt className="detail-icon" />
                  <span>Guntur, Andhra Pradesh, India - 522001</span>
                </div>
                <div className="contact-detail-item">
                  <FaPhone className="detail-icon" />
                  <a href="tel:+917671939740">+91 7671939740</a>
                </div>
                <div className="contact-detail-item">
                  <FaEnvelope className="detail-icon" />
                  <a href="mailto:info@gunturgoldexports.com">info@gunturgoldexports.com</a>
                </div>
              </div>

              <div className="business-hours">
                <h5>Business Hours</h5>
                <p>Monday - Saturday: 9:00 AM - 6:00 PM IST</p>
                <p>Sunday: Closed</p>
              </div>

              <div className="social-links">
                <a href="https://facebook.com" target="_blank" rel="noreferrer" className="social-link">
                  <FaFacebook />
                </a>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="social-link">
                  <FaInstagram />
                </a>
                <a href="https://wa.me/917671939740" target="_blank" rel="noreferrer" className="social-link">
                  <FaWhatsapp />
                </a>
              </div>
            </div>
          </div>

          {/* Right Side - Contact Form */}
          <div className="contact-form-section">
            <div className="form-header">
              <h2>Send Detailed Inquiry</h2>
              <p>Fill out this form and we'll contact you with personalized solutions</p>
            </div>

            <form className="contact-form-main" onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Enter your email address"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="company">Company Name</label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    placeholder="Your company name (optional)"
                    value={formData.company}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="product">Product Interest</label>
                  <select 
                    id="product"
                    name="product"
                    value={formData.product}
                    onChange={handleChange}
                    className="form-select"
                  >
                    <option value="">Select a product</option>
                    <option value="Turmeric Powder">Turmeric Powder</option>
                    <option value="Chilli Powder">Chilli Powder</option>
                    <option value="Coriander Powder">Coriander Powder</option>
                    <option value="Cumin Powder">Cumin Powder</option>
                    <option value="Spice Blends">Spice Blends</option>
                    <option value="Whole Spices">Whole Spices</option>
                    <option value="Custom Requirement">Custom Requirement</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="quantity">Estimated Quantity</label>
                  <input
                    type="text"
                    id="quantity"
                    name="quantity"
                    placeholder="e.g., 100kg, 1 ton, 500kg"
                    value={formData.quantity}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group full-width">
                  <label htmlFor="message">Your Requirements *</label>
                  <textarea
                    id="message"
                    name="message"
                    placeholder="Tell us about your specific requirements, quality standards, delivery needs, or any questions..."
                    value={formData.message}
                    onChange={handleChange}
                    rows="5"
                    required
                  />
                </div>
              </div>

              <button 
                type="submit" 
                disabled={loading} 
                className={`submit-btn-main ${loading ? 'loading' : ''}`}
              >
                {loading ? (
                  <>
                    <div className="spinner"></div>
                    Sending to WhatsApp...
                  </>
                ) : (
                  <>
                    <FaWhatsapp className="btn-icon" />
                    Send via WhatsApp
                  </>
                )}
              </button>

              <p className="form-note">
                📱 Your message will open in WhatsApp. Simply press send to deliver it directly to our team.
              </p>
            </form>

            {/* Quick Product Inquiries */}
            <div className="quick-inquiries">
              <h4>Quick Product Inquiries</h4>
              <div className="product-grid">
                <button className="product-quick-btn" onClick={() => quickInquiry('Turmeric Powder')}>
                  Turmeric Powder
                </button>
                <button className="product-quick-btn" onClick={() => quickInquiry('Chilli Powder')}>
                  Chilli Powder
                </button>
                <button className="product-quick-btn" onClick={() => quickInquiry('Coriander Powder')}>
                  Coriander Powder
                </button>
                <button className="product-quick-btn" onClick={() => quickInquiry('Cumin Powder')}>
                  Cumin Powder
                </button>
                <button className="product-quick-btn" onClick={() => quickInquiry('Spice Blends')}>
                  Custom Blends
                </button>
                <button className="product-quick-btn" onClick={() => quickInquiry('Bulk Spices')}>
                  Bulk Orders
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}