import React, { useState } from 'react';
import '../styles/Hero.css';

function Hero() {
  const [count, setCount] = useState(0);

  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <h2>Welcome to React!</h2>
        <p>Build amazing user interfaces with modern JavaScript</p>
        <div className="hero-buttons">
          <button className="btn btn-primary">Get Started</button>
          <button className="btn btn-secondary">Learn More</button>
        </div>
        <div className="counter-section">
          <p>Button clicks: <span className="counter-value">{count}</span></p>
          <button 
            className="btn btn-counter"
            onClick={() => setCount(count + 1)}
          >
            Click Me
          </button>
        </div>
      </div>
      <div className="hero-image">
        <div className="placeholder-image">
          <span>React Logo</span>
        </div>
      </div>
    </section>
  );
}

export default Hero;
