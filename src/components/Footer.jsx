import React from 'react';
import { Coffee, MapPin, Phone, Clock } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  return (
    <footer id="contact" className="footer pt-20 pb-8">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="logo flex items-center gap-2 mb-4">
              <img src="/logo.png" alt="Phoenix Cafe Logo" className="logo-img" />
              <span>Phoenix Cafe</span>
            </div>
            <p className="footer-desc">
              Your favorite neighborhood spot for premium coffee, delicious snacks, and a cozy atmosphere.
            </p>
            <div className="social-links flex gap-4 mt-6">
              <a href="https://www.instagram.com/phoenix_cafe_official" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                IG: @phoenix_cafe_official
              </a>
            </div>
          </div>
          
          <div className="footer-contact">
            <h4 className="footer-heading">Contact Us</h4>
            <ul className="contact-info flex flex-col gap-4 mt-6" style={{listStyle: 'none'}}>
              <li className="flex items-start gap-3">
                <MapPin size={20} className="contact-icon mt-1" />
                <span>2, Perumal Kovil Street, Annai Sathya Nagar,<br/>Ramapuram, Chennai - 600089</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="contact-icon" />
                <span>+91 95009 43176</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={20} className="contact-icon mt-1" />
                <span>Mon - Sun: 8:00 AM - 10:00 PM</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom mt-12 pt-8 text-center">
          <p>&copy; {new Date().getFullYear()} Phoenix Cafe. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
