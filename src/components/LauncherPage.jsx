import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { User, Users, Store, ShieldAlert, Bell, Sparkles, ArrowRight } from 'lucide-react';

export default function LauncherPage() {
  const { activeRole, setActiveRole, setViewState, setOnboardingStep, notifications } = useApp();
  const [selected, setSelected] = useState(activeRole);
  const [hovered, setHovered] = useState(null);

  const unreadCount = notifications.filter(n => !n.read).length || 1; // default to 1 as in image

  const handleGetStarted = () => {
    setActiveRole(selected);
    setViewState('app');
    
    // Set appropriate onboarding steps based on role
    if (selected === 'devotee') {
      setOnboardingStep('splash'); // Start fresh devotee onboarding
    } else if (selected === 'purohit') {
      // Start in a fresh state to let them choose or show KYC
      setOnboardingStep('profile'); 
    }
  };

  return (
    <div className="launcher-container animate-fade-in">
      <div className="launcher-stars"></div>
      
      {/* Golden Aura Glow behind the content */}
      <div className="launcher-glow"></div>

      <div className="launcher-content">
        {/* Animated Brand Header */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div className="launcher-logo-glow">
            <span style={{ fontSize: '48px' }}>🔱</span>
          </div>
          <h1 style={{ fontFamily: 'var(--font-headings)', fontSize: '36px', fontWeight: '800', color: '#ffb300', letterSpacing: '2px', textShadow: '0 2px 10px rgba(0,0,0,0.5)', marginTop: '16px', margin: '16px 0 6px 0' }}>
            GURUPADUKAM
          </h1>
          <p style={{ fontFamily: 'var(--font-body)', color: '#ebdcd0', fontSize: '14px', letterSpacing: '1px', opacity: 0.8, maxWidth: '400px', margin: '0 auto' }}>
            Interactive Sandbox Environment for Sanatana Dharma Services
          </p>
        </div>

        {/* HIGH-FIDELITY REPLICATION OF THE SWITCHER IMAGE */}
        <div className="sandbox-panel-card">
          <div className="sandbox-header">
            <span className="sandbox-trishul">🔱</span>
            <h2>GuruPadukam Sandbox Control</h2>
          </div>

          <div className="sandbox-grid">
            {/* Devotee View */}
            <div 
              className={`sandbox-option ${selected === 'devotee' ? 'selected' : ''}`}
              onClick={() => setSelected('devotee')}
              onMouseEnter={() => setHovered('devotee')}
              onMouseLeave={() => setHovered(null)}
            >
              <User size={18} className={selected === 'devotee' ? 'icon-active' : ''} />
              <span>Devotee View</span>
            </div>

            {/* Purohit Dashboard */}
            <div 
              className={`sandbox-option ${selected === 'purohit' ? 'selected' : ''}`}
              onClick={() => setSelected('purohit')}
              onMouseEnter={() => setHovered('purohit')}
              onMouseLeave={() => setHovered(null)}
            >
              <Users size={18} className={selected === 'purohit' ? 'icon-active' : ''} />
              <span>Purohit Dashboard</span>
            </div>

            {/* Store Partner */}
            <div 
              className={`sandbox-option ${selected === 'store' ? 'selected' : ''}`}
              onClick={() => setSelected('store')}
              onMouseEnter={() => setHovered('store')}
              onMouseLeave={() => setHovered(null)}
            >
              <Store size={18} className={selected === 'store' ? 'icon-active' : ''} />
              <span>Store Partner</span>
            </div>

            {/* Super Admin */}
            <div 
              className={`sandbox-option ${selected === 'admin' ? 'selected' : ''}`}
              onClick={() => setSelected('admin')}
              onMouseEnter={() => setHovered('admin')}
              onMouseLeave={() => setHovered(null)}
            >
              <ShieldAlert size={18} className={selected === 'admin' ? 'icon-active' : ''} />
              <span>Super Admin</span>
            </div>
          </div>

          {/* Footer Notification Bell */}
          <div className="sandbox-bell-footer">
            <div className="sandbox-bell-wrapper">
              <Bell size={20} className="bell-pulse" />
              {unreadCount > 0 && <span className="sandbox-bell-badge">{unreadCount}</span>}
            </div>
          </div>
        </div>

        {/* Large Action Button */}
        <div style={{ textAlign: 'center', marginTop: '32px' }}>
          <button 
            onClick={handleGetStarted}
            className="btn-launcher-start"
          >
            Launch Selected Dashboard
            <ArrowRight size={18} style={{ transition: 'transform 0.2s' }} className="arrow-hover" />
          </button>
          
          <div style={{ marginTop: '16px', fontSize: '11px', color: '#a89c90', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
            <Sparkles size={12} color="#ffd54f" />
            Select a role card to experience its customized onboarding and dashboard.
          </div>
        </div>
      </div>
    </div>
  );
}
