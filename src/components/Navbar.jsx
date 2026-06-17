import React, { useState } from 'react';
import { Coffee, Menu as MenuIcon, X } from 'lucide-react';
import './Navbar.css';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container flex justify-between items-center navbar-content">
        <div className="logo flex items-center gap-2">
          <img src="/logo.png" alt="Phoenix Cafe Logo" className="logo-img" />
          <span>Phoenix Cafe</span>
        </div>
        <nav className="desktop-nav">
          <a href="#home">Home</a>
          <a href="#order">Order Online</a>
          <a href="#menu">Menu</a>
          <a href="#contact">Contact</a>
        </nav>
        <button className="mobile-menu-btn" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <MenuIcon size={24} />}
        </button>
      </div>
      
      {isOpen && (
        <nav className="mobile-nav flex flex-col items-center">
          <a href="#home" onClick={() => setIsOpen(false)}>Home</a>
          <a href="#order" onClick={() => setIsOpen(false)}>Order Online</a>
          <a href="#menu" onClick={() => setIsOpen(false)}>Menu</a>
          <a href="#contact" onClick={() => setIsOpen(false)}>Contact</a>
        </nav>
      )}
    </header>
  );
}
