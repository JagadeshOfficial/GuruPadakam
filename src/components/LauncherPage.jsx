import React from 'react';
import { useApp } from '../context/AppContext';
import { ArrowRight } from 'lucide-react';

export default function LauncherPage() {
  const { setActiveRole, setViewState, setOnboardingStep } = useApp();

  const handleBeginJourney = () => {
    // Skip the redundant welcome screen and go straight to language selection
    setActiveRole('devotee');
    setOnboardingStep('language'); 
    setViewState('app');
  };

  return (
    <div className="launcher-container animate-fade-in" style={{ position: 'relative' }}>
      <div className="launcher-stars"></div>
      
      {/* Golden Aura Glow behind content */}
      <div className="launcher-glow"></div>

      <div className="launcher-content" style={{ zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        {/* Animated Sacred Trishul Emblem with Double-Ring Badge and concentric Om ripples */}
        <div style={{ 
          position: 'relative', 
          width: '130px', 
          height: '130px', 
          borderRadius: '50%', 
          border: '2px solid rgba(255, 193, 7, 0.35)', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          marginBottom: '32px',
          boxShadow: '0 0 24px rgba(255, 193, 7, 0.12)',
          backgroundColor: 'rgba(255, 255, 255, 0.02)'
        }}>
          {/* Concentric expanding ripples representing spiritual vibrations */}
          <div className="ripple-container" style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}>
            <div className="ripple-ring" style={{ border: '1px solid rgba(255, 193, 7, 0.08)' }}></div>
            <div className="ripple-ring" style={{ border: '1px solid rgba(255, 193, 7, 0.05)' }}></div>
            <div className="ripple-ring" style={{ border: '1px solid rgba(255, 193, 7, 0.02)' }}></div>
          </div>
          
          {/* Inner dashed ring */}
          <div style={{
            position: 'absolute',
            width: '114px',
            height: '114px',
            borderRadius: '50%',
            border: '1px dashed rgba(255, 193, 7, 0.2)',
          }} />

          <div className="launcher-logo-glow animate-pulse-slow">
            <span style={{ fontSize: '48px', filter: 'drop-shadow(0 2px 10px rgba(255, 193, 7, 0.45))', userSelect: 'none' }}>🔱</span>
          </div>
        </div>

        {/* Fading line-by-line welcome tagline */}
        <div style={{ textAlign: 'center', marginTop: '12px', width: '100%', padding: '0 16px' }}>
          <h1 className="tagline-line-1" style={{ 
            fontFamily: 'var(--font-display)', 
            fontSize: '38px', 
            fontWeight: '700', 
            color: '#ffc107', 
            letterSpacing: '1px', 
            textShadow: '0 2px 10px rgba(0,0,0,0.6)', 
            margin: '0 0 10px 0',
            textTransform: 'none'
          }}>
            GuruPadukam
          </h1>
          
          <div className="tagline-container">
            <p className="tagline-line-2" style={{ color: '#ebdcd0', fontSize: '15px', fontStyle: 'italic', margin: '4px 0 24px 0', opacity: 0.95, lineHeight: '1.4' }}>
              Every ritual, guided with trust and care
            </p>
          </div>
        </div>

        {/* Small quiet badges */}
        <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', marginBottom: '40px' }}>
          <span style={{ fontSize: '10px', color: '#ffcc80', border: '1px solid rgba(255, 204, 128, 0.25)', backgroundColor: 'rgba(255, 204, 128, 0.05)', padding: '4px 10px', borderRadius: '6px', fontWeight: '500', letterSpacing: '0.5px' }}>
            ✓ Verified Pandits
          </span>
          <span style={{ fontSize: '10px', color: '#ffcc80', border: '1px solid rgba(255, 204, 128, 0.25)', backgroundColor: 'rgba(255, 204, 128, 0.05)', padding: '4px 10px', borderRadius: '6px', fontWeight: '500', letterSpacing: '0.5px' }}>
            ✓ Secure Payments
          </span>
        </div>

        {/* Gold gradient rounded-rect CTA button with deep maroon text */}
        <button 
          onClick={handleBeginJourney}
          style={{ 
            padding: '16px 40px', 
            fontSize: '16px', 
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #ffe082 0%, #ffc107 100%)',
            color: '#3e0c05',
            border: 'none',
            fontWeight: '700',
            cursor: 'pointer',
            boxShadow: '0 4px 15px rgba(255, 193, 7, 0.22)',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            transition: 'all 0.3s'
          }}
          className="premium-launcher-btn"
        >
          Begin your journey
          <ArrowRight size={18} />
        </button>
      </div>

      {/* Faint temple-silhouette line at the bottom of the screen */}
      <svg viewBox="0 0 100 20" preserveAspectRatio="none" style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: '80px', pointerEvents: 'none', opacity: 0.05, fill: '#ffc107' }}>
        <path d="M 0 20 L 0 15 Q 10 17 20 15 L 20 12 L 23 12 L 23 10 L 25 10 L 25 6 L 27 6 L 27 10 L 29 10 L 29 12 L 32 12 L 32 15 Q 40 16 50 14 Q 60 16 68 15 L 68 12 L 71 12 L 71 10 L 73 10 L 73 6 L 75 6 L 75 10 L 77 10 L 77 12 L 80 12 L 80 15 Q 90 17 100 15 L 100 20 Z" />
      </svg>

      {/* Trust line and Store Partner link anchored at the bottom */}
      <div style={{ position: 'absolute', bottom: '15px', left: 0, right: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', zIndex: 20 }}>
        <div style={{ fontSize: '9px', color: '#ffcc80', opacity: 0.4, letterSpacing: '0.8px', userSelect: 'none', textTransform: 'uppercase', textAlign: 'center' }}>
          Vedic Authenticity • Secure Escrow Trust
        </div>
        <div 
          onClick={() => {
            setActiveRole('store');
            setOnboardingStep('splash');
            setViewState('app');
          }}
          style={{ fontSize: '11px', color: '#ffc107', cursor: 'pointer', textDecoration: 'underline', fontWeight: 'bold' }}
        >
          Partner with us (Store Partner Portal)
        </div>
      </div>
    </div>
  );
}
