import React from 'react';
import '../styles/Header.css';

function Header({ isDarkMode, onToggleDarkMode }) {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <h1>React App</h1>
        </div>
        <nav className="nav">
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#features">Features</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
        <button 
          className="theme-toggle"
          onClick={onToggleDarkMode}
          aria-label="Toggle dark mode"
        >
          {isDarkMode ? '☀️' : '🌙'}
        </button>
      </div>
    </header>
  );
}

export default Header;
