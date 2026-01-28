import React from 'react';
import '../styles/Features.css';
import FeatureCard from './FeatureCard';

function Features() {
  const features = [
    {
      id: 1,
      icon: '⚡',
      title: 'Fast',
      description: 'Lightning-fast rendering and updates with React\'s virtual DOM'
    },
    {
      id: 2,
      icon: '🎯',
      title: 'Component-Based',
      description: 'Build encapsulated components that manage their own state'
    },
    {
      id: 3,
      icon: '📱',
      title: 'Responsive',
      description: 'Works seamlessly across all devices and screen sizes'
    },
    {
      id: 4,
      icon: '🔄',
      title: 'Reusable',
      description: 'Create reusable components to speed up development'
    },
    {
      id: 5,
      icon: '🛠️',
      title: 'Developer Tools',
      description: 'Powerful dev tools and a large ecosystem'
    },
    {
      id: 6,
      icon: '📚',
      title: 'Well Documented',
      description: 'Comprehensive documentation and community support'
    }
  ];

  return (
    <section id="features" className="features">
      <div className="container">
        <h2>Features</h2>
        <p className="section-subtitle">Why choose React?</p>
        <div className="features-grid">
          {features.map(feature => (
            <FeatureCard key={feature.id} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;
