import React, { useEffect, useState } from 'react';

export default function PetalFall() {
  const [petals, setPetals] = useState([]);

  useEffect(() => {
    // Generate 18 distinct flower petals with random animation parameters
    const generated = Array.from({ length: 18 }).map((_, index) => {
      const left = Math.random() * 100; // 0% to 100% horizontal
      const size = 8 + Math.random() * 12; // 8px to 20px
      const duration = 12 + Math.random() * 15; // 12s to 27s (drifting slowly)
      const delay = Math.random() * -20; // negative delay so some are already falling
      const swayOffset = 10 + Math.random() * 30; // horizontal sway distance (px)
      const rotationSpeed = 3 + Math.random() * 8; // rotation cycle (s)
      const opacity = 0.5 + Math.random() * 0.4;
      
      // Randomize color tone (various shades of sacred pink, rose, and gold)
      const colors = [
        'linear-gradient(135deg, #ff8a80 0%, #e53935 100%)', // red rose
        'linear-gradient(135deg, #ffab91 0%, #d84315 100%)', // saffron petal
        'linear-gradient(135deg, #ffe082 0%, #ffb300 100%)', // marigold gold
        'linear-gradient(135deg, #ff80ab 0%, #c2185b 100%)'  // deep pink rose
      ];
      const background = colors[Math.floor(Math.random() * colors.length)];

      return {
        id: index,
        style: {
          left: `${left}%`,
          width: `${size}px`,
          height: `${size * 1.3}px`,
          background,
          opacity,
          animationName: 'petal-fall-animation',
          animationDuration: `${duration}s`,
          animationDelay: `${delay}s`,
          animationIterationCount: 'infinite',
          animationTimingFunction: 'linear',
          transformOrigin: 'center',
          position: 'absolute',
          top: '-30px',
          borderRadius: '50% 0% 50% 50%',
          boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
          pointerEvents: 'none',
          zIndex: 1,
          '--sway-dx': `${swayOffset}px`,
          '--rot-speed': `${rotationSpeed}s`
        }
      };
    });

    setPetals(generated);
  }, []);

  return (
    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 1 }}>
      {petals.map(petal => (
        <div key={petal.id} className="petal" style={petal.style} />
      ))}
    </div>
  );
}
