import React from 'react';
import { useApp } from '../context/AppContext';
import { ArrowRight } from 'lucide-react';

export default function LauncherPage() {
  const { setActiveRole, setViewState, setOnboardingStep } = useApp();

  const handleBeginJourney = () => {
    // Default flow takes you to devotee onboarding first, where they select blessings or priesthood
    setActiveRole('devotee');
    setOnboardingStep('splash'); 
    setViewState('app');
  };

  return (
    <div className="launcher-container animate-fade-in">
      <div className="launcher-stars"></div>
      
      {/* Golden Aura Glow behind content */}
      <div className="launcher-glow"></div>

      <div className="launcher-content" style={{ zIndex: 10 }}>
        {/* Animated Sacred Trishul Emblem with concentric Om-vibration ripples */}
        <div style={{ position: 'relative', width: '220px', height: '220px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
          {/* Concentric expanding ripples representing spiritual vibrations */}
          <div className="ripple-container">
            <div className="ripple-ring"></div>
            <div className="ripple-ring"></div>
            <div className="ripple-ring"></div>
          </div>
          
          <div className="launcher-logo-glow animate-pulse-slow">
            <span style={{ fontSize: '56px', filter: 'drop-shadow(0 0 10px rgba(255,179,0,0.5))' }}>🔱</span>
          </div>
        </div>

        {/* Fading line-by-line welcome tagline */}
        <div style={{ textAlign: 'center', marginTop: '16px', marginBottom: '40px' }}>
          <h1 className="tagline-line-1" style={{ fontFamily: 'var(--font-headings)', fontSize: '42px', fontWeight: '800', color: '#ffb300', letterSpacing: '3px', textShadow: '0 2px 12px rgba(0,0,0,0.6)', margin: '0 0 8px 0' }}>
            GURUPADUKAM
          </h1>
          
          <div className="tagline-container">
            <p className="tagline-line-2" style={{ color: '#ebdcd0', fontSize: '15px', letterSpacing: '1px', fontWeight: '500', margin: '4px 0' }}>
              Authentic Pujas. Verified Priests. Secure Escrow.
            </p>
            <p className="tagline-line-3" style={{ color: '#ffcc80', fontSize: '12px', opacity: 0.8, letterSpacing: '0.5px', margin: '6px 0 0 0' }}>
              Digitizing the complete lifecycle of Sanatana Dharma rituals
            </p>
          </div>
        </div>

        {/* Single Immersive CTA Button */}
        <button 
          onClick={handleBeginJourney}
          className="btn-launcher-start"
          style={{ padding: '18px 48px', fontSize: '17px', borderRadius: '50px' }}
        >
          Begin your journey
          <ArrowRight size={20} className="arrow-hover" />
        </button>

      </div>
    </div>
  );
}
