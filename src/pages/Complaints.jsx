import React, { useState } from "react";

export default function Complaints() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    orderId: "",
    product: "",
    issueType: "",
    description: "",
    attachment: null
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: files ? files[0] : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for your feedback. We take all complaints seriously and will get back to you within 24 hours.");
    setFormData({
      name: "",
      email: "",
      orderId: "",
      product: "",
      issueType: "",
      description: "",
      attachment: null
    });
  };

  const issueTypes = [
    "Quality Issue",
    "Delivery Delay",
    "Packaging Problem",
    "Wrong Product",
    "Quantity Discrepancy",
    "Documentation Issue",
    "Payment Problem",
    "Other"
  ];

  return (
    <div className="container">
      <div style={{maxWidth: '800px', margin: '0 auto'}}>
        <h1 style={{textAlign: 'center', marginBottom: '10px', fontSize: '2.8rem', fontWeight: '800', background: 'var(--gradient-primary)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text'}}>Customer Support & Complaints</h1>
        <p className="help-text" style={{textAlign: 'center', marginBottom: '30px', fontSize: '1.1rem'}}>
          We value your feedback and are committed to resolving any issues promptly. 
          Please provide detailed information so we can assist you effectively.
        </p>

        {/* Quick Contact Options */}
        <div className="why-grid-perfect" style={{marginBottom: '40px'}}>
          <div className="why-card-perfect" style={{textAlign: 'center'}}>
            <div className="why-icon">
              <span>💬</span>
            </div>
            <h3>Urgent Issues</h3>
            <p>For immediate assistance</p>
            <a 
              href="https://wa.me/917671939740" 
              className="btn-primary"
              style={{display: 'inline-block', marginTop: '10px', padding: '12px 24px', textDecoration: 'none'}}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp Now
            </a>
          </div>
          
          <div className="why-card-perfect" style={{textAlign: 'center'}}>
            <div className="why-icon">
              <span>📞</span>
            </div>
            <h3>Phone Support</h3>
            <p>Speak directly with our team</p>
            <a 
              href="tel:+917671939740" 
              className="btn-primary"
              style={{display: 'inline-block', marginTop: '10px', padding: '12px 24px', textDecoration: 'none'}}
            >
              Call +91 7671939740
            </a>
          </div>
          
          <div className="why-card-perfect" style={{textAlign: 'center'}}>
            <div className="why-icon">
              <span>📧</span>
            </div>
            <h3>Email Support</h3>
            <p>Send detailed inquiries</p>
            <a 
              href="mailto:info@gunturgoldexports.com" 
              className="btn-primary"
              style={{display: 'inline-block', marginTop: '10px', padding: '12px 24px', textDecoration: 'none'}}
            >
              Email Us
            </a>
          </div>
        </div>

        {/* Complaint Form */}
        <div className="certificates-section">
          <h2 style={{textAlign: 'center', marginBottom: '30px'}}>Submit Formal Complaint</h2>
          
          <form onSubmit={handleSubmit} className="complaint-form">
            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px'}}>
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Your Full Name"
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
                  placeholder="Your Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px'}}>
              <div className="form-group">
                <label htmlFor="orderId">Order ID</label>
                <input
                  type="text"
                  id="orderId"
                  name="orderId"
                  placeholder="Order ID (if applicable)"
                  value={formData.orderId}
                  onChange={handleChange}
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="product">Product Name</label>
                <input
                  type="text"
                  id="product"
                  name="product"
                  placeholder="Product Name"
                  value={formData.product}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="issueType">Issue Type *</label>
              <select 
                id="issueType"
                name="issueType"
                value={formData.issueType}
                onChange={handleChange}
                required
              >
                <option value="">Select Issue Type</option>
                {issueTypes.map((type, index) => (
                  <option key={index} value={type}>{type}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="description">Issue Description *</label>
              <textarea
                id="description"
                name="description"
                placeholder="Please describe the issue in detail. Include order numbers, product details, and any other relevant information."
                value={formData.description}
                onChange={handleChange}
                rows="6"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="attachment">Attach Supporting Documents (Optional)</label>
              <input
                type="file"
                id="attachment"
                name="attachment"
                onChange={handleChange}
                accept=".jpg,.jpeg,.png,.pdf,.doc,.docx"
              />
              <small style={{color: 'var(--muted)', fontSize: '0.85rem', display: 'block', marginTop: '5px'}}>
                You can upload images, documents, or any other files that might help us understand the issue better.
                Maximum file size: 10MB
              </small>
            </div>

            <button 
              type="submit" 
              className="btn-primary"
              style={{width: '100%', padding: '16px', fontSize: '1.1rem', marginTop: '20px'}}
            >
              Submit Complaint
            </button>
          </form>
        </div>

        {/* Resolution Process */}
        <div style={{marginTop: '40px'}}>
          <h2 style={{textAlign: 'center', marginBottom: '30px'}}>Our Resolution Process</h2>
          <div className="why-grid-perfect">
            <div className="why-card-perfect">
              <div className="why-icon">
                <span>1️⃣</span>
              </div>
              <h3>Acknowledgement</h3>
              <p>We acknowledge receipt of your complaint within 2 hours during business days.</p>
            </div>
            <div className="why-card-perfect">
              <div className="why-icon">
                <span>2️⃣</span>
              </div>
              <h3>Investigation</h3>
              <p>Our team investigates the issue thoroughly and gathers all relevant information.</p>
            </div>
            <div className="why-card-perfect">
              <div className="why-icon">
                <span>3️⃣</span>
              </div>
              <h3>Resolution</h3>
              <p>We provide a solution or compensation plan within 24-48 hours.</p>
            </div>
            <div className="why-card-perfect">
              <div className="why-icon">
                <span>4️⃣</span>
              </div>
              <h3>Follow-up</h3>
              <p>We follow up to ensure you're satisfied with the resolution.</p>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="certificates-section" style={{marginTop: '40px'}}>
          <h2 style={{textAlign: 'center', marginBottom: '30px'}}>Additional Contact Information</h2>
          <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginTop: '20px'}}>
            <div className="why-card-perfect" style={{textAlign: 'center'}}>
              <h3>Quality Control Department</h3>
              <p>Email: quality@gunturgoldexports.com</p>
              <p>Phone: +91 7671939740</p>
            </div>
            <div className="why-card-perfect" style={{textAlign: 'center'}}>
              <h3>Shipping & Logistics</h3>
              <p>Email: logistics@gunturgoldexports.com</p>
              <p>Phone: +91 7671939740</p>
            </div>
            <div className="why-card-perfect" style={{textAlign: 'center'}}>
              <h3>Accounts & Payments</h3>
              <p>Email: accounts@gunturgoldexports.com</p>
              <p>Phone: +91 7671939740</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}