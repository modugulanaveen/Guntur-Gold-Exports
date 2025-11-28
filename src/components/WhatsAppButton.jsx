import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';

export default function WhatsAppButton() {
  const phoneNumber = "917671939740";
  const message = "Hello Guntur Gold Exports! I'm interested in your spice products. Could you please share more details?";

  const handleClick = () => {
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <div className="whatsapp-button">
      <button onClick={handleClick} aria-label="Contact on WhatsApp">
        <FaWhatsapp size={28} />
      </button>
    </div>
  );
}