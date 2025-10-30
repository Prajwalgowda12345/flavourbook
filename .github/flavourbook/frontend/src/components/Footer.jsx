import React from 'react';
import './styles/Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Main Footer Content */}
        <div className="footer-content">
          {/* Company Info */}
          <div className="company-info">
            <h3 className="section-title">flavourbook.in</h3>
            <p className="company-description">
              Cook, Share, Inspire - FlavourBook Unites Food Lovers Worldwide.
            </p>
            <div className="contact-details">
              <div className="contact-item">
                <span className="icon">📍</span>
                <span>Mangalore, Karnataka, India</span>
              </div>
              <div className="contact-item">
                <span className="icon">📞</span>
                <span>8123078205</span>
              </div>
              <div className="contact-item">
                <span className="icon">✉️</span>
                <span>contact:flavourbook@gmail.com</span>
              </div>
            </div>
          </div>

          {/* Single Social Media Link */}
          
        </div>
      </div>
    </footer>
  );
};

export default Footer;
