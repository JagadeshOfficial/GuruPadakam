import React from 'react';
import { useApp } from '../context/AppContext';
import PetalFall from './PetalFall';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function LauncherPage() {
  const { setActiveRole, setViewState, setOnboardingStep } = useApp();

  const handleBeginJourney = () => {
    // Default flow takes you to devotee onboarding first, where they select blessings or priesthood
    setActiveRole('devotee');
    setOnboardingStep('splash'); 
    setViewState('app');
  };

  const handlePortalSwitch = (role) => {
    setActiveRole(role);
    setViewState('app');
  };

  return (
    <div className="launcher-container animate-fade-in">
      <div className="launcher-stars"></div>
      
      {/* Sacred Falling Petals Atmosphere */}
      <PetalFall />

      {/* Golden Aura Glow behind content */}
      <div className="launcher-glow"></div>

      <div className="launcher-content" style={{ zIndex: 10 }}>
        {/* Animated Sacred Trishul / Om Emblem */}
        <div className="launcher-logo-glow animate-pulse-slow">
          <span style={{ fontSize: '56px', filter: 'drop-shadow(0 0 10px rgba(255,179,0,0.4))' }}>🔱</span>
        </div>

        {/* Fading line-by-line welcome tagline */}
        <div style={{ textAlign: 'center', marginTop: '36px', marginBottom: '40px' }}>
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

        {/* Subtle, hidden entry points in the footer for Admin and Store Owner */}
        <div style={{ marginTop: '120px', width: '100%', borderTop: '1px solid rgba(235, 220, 208, 0.1)', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'center' }}>
          <span style={{ fontSize: '11px', color: '#70665c' }}>GuruPadukam Sandbox Portals</span>
          <div style={{ display: 'flex', gap: '16px', fontSize: '11px' }}>
            <span 
              onClick={() => handlePortalSwitch('store')}
              style={{ color: '#70665c', cursor: 'pointer', transition: 'color 0.2s', textDecoration: 'underline' }}
              onMouseEnter={e => e.target.style.color = '#ffb300'}
              onMouseLeave={e => e.target.style.color = '#70665c'}
            >
              Store Partner Login
            </span>
            <span style={{ color: '#70665c' }}>•</span>
            <span 
              onClick={() => handlePortalSwitch('admin')}
              style={{ color: '#70665c', cursor: 'pointer', transition: 'color 0.2s', textDecoration: 'underline' }}
              onMouseEnter={e => e.target.style.color = '#ffb300'}
              onMouseLeave={e => e.target.style.color = '#70665c'}
            >
              Admin Portal Login
            </span>
          </div>
        </div>

      </div>
    </div>
  );
}
