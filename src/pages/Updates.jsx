import React from "react";

export default function Updates() {
  const updates = [
    {
      id: 1,
      title: "New Turmeric Harvest Season Begins",
      date: "2024-12-15",
      description: "The new turmeric harvesting season has started in Guntur. We expect premium quality with high curcumin content this year.",
      category: "Harvest"
    },
    {
      id: 2,
      title: "Enhanced Quality Control Measures",
      date: "2024-11-28",
      description: "We've upgraded our laboratory testing equipment to provide even more detailed quality reports for our international buyers.",
      category: "Quality"
    },
    {
      id: 3,
      title: "New Packaging Options Available",
      date: "2024-11-10",
      description: "Introducing new vacuum-sealed packaging options for better preservation and longer shelf life during transit.",
      category: "Packaging"
    },
    {
      id: 4,
      title: "Successfully Shipped to New Markets",
      date: "2024-10-22",
      description: "Expanded our reach with successful shipments to Middle Eastern and European markets. Welcome to our new partners!",
      category: "Expansion"
    }
  ];

  return (
    <div className="container">
      <h1 style={{textAlign: 'center', marginBottom: '10px', fontSize: '2.8rem', fontWeight: '800', background: 'var(--gradient-primary)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text'}}>Company Updates</h1>
      <p className="help-text" style={{textAlign: 'center', marginBottom: '40px', fontSize: '1.1rem'}}>
        Stay updated with the latest news, harvest information, and company developments from Guntur Gold Exports.
      </p>

      <div className="updates-grid">
        {updates.map(update => (
          <div key={update.id} className="update-card">
            <div className="update-category">
              {update.category}
            </div>
            
            <h3>{update.title}</h3>
            
            <div className="update-date">
              {new Date(update.date).toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </div>
            
            <p>{update.description}</p>
          </div>
        ))}
      </div>

      {/* Newsletter Signup */}
      <div className="certificates-section" style={{marginTop: '50px', textAlign: 'center'}}>
        <h2>Stay Informed</h2>
        <p className="help-text">
          Subscribe to get updates on pricing, availability, and market trends directly to your inbox.
        </p>
        
        <div style={{maxWidth: '400px', margin: '20px auto'}}>
          <input 
            type="email" 
            placeholder="Enter your email address"
            style={{
              width: '100%',
              padding: '15px 20px',
              border: '2px solid var(--border)',
              borderRadius: '12px',
              fontSize: '1rem',
              marginBottom: '15px',
              background: 'var(--lighter)'
            }}
          />
          <button className="btn-primary" style={{width: '100%', padding: '15px'}}>
            Subscribe to Updates
          </button>
        </div>

        <p style={{color: 'var(--muted)', fontSize: '0.9rem', marginTop: '15px'}}>
          We respect your privacy. Unsubscribe at any time.
        </p>
      </div>
    </div>
  );
}