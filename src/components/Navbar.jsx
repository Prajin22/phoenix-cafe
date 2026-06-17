import React from 'react';
import { Coffee, Menu as MenuIcon } from 'lucide-react';
import './Navbar.css';

export default function Navbar() {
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
        <button className="mobile-menu-btn">
          <MenuIcon size={24} />
        </button>
      </div>
    </header>
  );
}
