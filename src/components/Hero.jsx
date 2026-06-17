import React from 'react';
import './Hero.css';

export default function Hero() {
  return (
    <section id="home" className="hero flex items-center justify-center">
      <div className="hero-content text-center container">
        <h1 className="hero-title">Welcome to<br/><span className="highlight">Phoenix Cafe</span></h1>
        <p className="hero-subtitle">Experience the perfect blend of taste, warmth, and joy in every cup and bite.</p>
        <div className="hero-actions flex justify-center gap-4 mt-8">
          <a href="#menu" className="btn btn-primary">View Menu</a>
          <a href="#order" className="btn btn-accent">Order Online</a>
        </div>
      </div>
    </section>
  );
}
