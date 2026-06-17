import React, { useState } from 'react';
import { menuData } from '../data/menu';
import './Menu.css';

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState(menuData[0].category);

  return (
    <section id="menu" className="menu-section py-20">
      <div className="container">
        <div className="text-center">
          <h2 className="section-title">Our Menu</h2>
          <p className="mt-4 text-light">Explore our wide variety of delights</p>
        </div>
        
        <div className="category-tabs flex justify-center flex-wrap gap-2 mt-8 mb-12">
          {menuData.map((category) => (
            <button
              key={category.category}
              className={`category-tab ${activeCategory === category.category ? 'active' : ''}`}
              onClick={() => setActiveCategory(category.category)}
            >
              {category.category}
            </button>
          ))}
        </div>

        <div className="menu-grid">
          {menuData.find(c => c.category === activeCategory)?.items.map((item, index) => (
            <div key={index} className="menu-item flex justify-between items-center">
              <span className="item-name">{item.name}</span>
              <div className="item-dots"></div>
              <span className="item-price">₹{item.price}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
