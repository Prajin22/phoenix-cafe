import React from 'react';
import './OrderLinks.css';

export default function OrderLinks() {
  return (
    <section id="order" className="order-section py-20">
      <div className="container text-center">
        <h2 className="section-title">Order Online</h2>
        <p className="mt-4 text-light mb-12">Craving your favorites? Order now and get them delivered to your doorstep.</p>
        
        <div className="order-cards flex justify-center flex-wrap gap-8">
          <a href="https://www.swiggy.com/city/chennai/phoenix-cafe-porur-rest1172932" className="order-card swiggy-card" target="_blank" rel="noopener noreferrer">
            <div className="card-content">
              <h3>Order on Swiggy</h3>
              <p>Fast delivery right to you</p>
            </div>
            <div className="card-icon">🛵</div>
          </a>
          
          <a href="#" className="order-card zomato-card" target="_blank" rel="noopener noreferrer">
            <div className="card-content">
              <h3>Order on Zomato</h3>
              <p>Live tracking and great offers</p>
            </div>
            <div className="card-icon">🍔</div>
          </a>
        </div>
      </div>
    </section>
  );
}
