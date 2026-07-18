import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { ArrowRight, User, Users, Store, Shield, Check } from 'lucide-react';

export default function LauncherPage() {
  const { 
    setActiveRole, 
    setViewState, 
    onboardingStep, 
    setOnboardingStep,
    currentLanguage,
    setCurrentLanguage
  } = useApp();

  const [selectedLang, setSelectedLang] = useState('English');
  const [isOnboardingLoading, setIsOnboardingLoading] = useState(false);
  const [loadingText, setLoadingText] = useState({ title: 'Aligning Auspicious Muhurtham...', sub: 'Syncing Panchangam & Vedic details' });

  const navigateToStep = (nextStep, customTitle, customSub) => {
    setLoadingText({
      title: customTitle || 'Aligning Auspicious Muhurtham...',
      sub: customSub || 'Syncing Panchangam & Vedic details'
    });
    setIsOnboardingLoading(true);
    setTimeout(() => {
      setOnboardingStep(nextStep);
      setIsOnboardingLoading(false);
    }, 1200); // 1.2s realistic premium simulation loading time
  };

  // Languages data based on mockup
  const languagesList = [
    { code: 'Aa', name: 'English' },
    { code: 'अ', name: 'हिन्दी' },
    { code: 'అ', name: 'తెలుగు' },
    { code: 'அ', name: 'தமிழ்' },
    { code: 'ಅ', name: 'ಕನ್ನಡ' },
    { code: 'ഇ', name: 'മലയാളം' },
    { code: 'अ', name: 'मराठी' },
    { code: 'অ', name: 'বাংলা' },
    { code: 'અ', name: 'ગુજરાતી' },
    { code: 'ਅ', name: 'ਪੰਜਾਬੀ' },
    { code: 'ଅ', name: 'ଓଡ଼ିଆ' },
    { code: 'অ', name: 'অસમীয়া' }
  ];

  const handleEnterRole = (role) => {
    setActiveRole(role);
    navigateToStep('app', 'Launching Dashboard...', 'Initializing secure Vedic dashboard services');
    setTimeout(() => {
      setViewState('app');
    }, 1200);
  };

  // 1. SPLASH SCREEN
  const renderSplash = () => {
    return (
      <div 
        onClick={() => navigateToStep('language', 'Loading Languages...', 'Loading translation packages')}
        style={{ 
          background: 'linear-gradient(180deg, #3e0c05 0%, #1e140f 100%)', 
          height: '100%', 
          width: '100%', 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center', 
          justifyContent: 'center',
          color: 'white',
          position: 'relative',
          padding: '24px',
          boxSizing: 'border-box',
          cursor: 'pointer'
        }}
      >
        {/* Emblem Wrapper */}
        <div style={{ 
          width: '130px', 
          height: '130px', 
          borderRadius: '50%', 
          backgroundColor: 'rgba(255, 255, 255, 0.03)',
          border: '1px solid rgba(212, 175, 55, 0.25)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '20px',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)'
        }}>
          {/* Symmetrical Padukas Inner Circle */}
          <div style={{ width: '110px', height: '110px' }}>
            <svg viewBox="0 0 120 120" width="100%" height="100%">
              {/* Outer Golden Border */}
              <circle cx="60" cy="60" r="54" fill="none" stroke="#d4af37" strokeWidth="2" />
              {/* Dashed Ring */}
              <circle cx="60" cy="60" r="50" fill="none" stroke="rgba(212, 175, 55, 0.3)" strokeWidth="1" strokeDasharray="3,3" />
              {/* Inner Brown Circle */}
              <circle cx="60" cy="60" r="46" fill="#5d4037" />
              
              {/* Golden Footprints / Padukas */}
              <g transform="translate(38, 42) scale(0.7)" fill="#ffd54f">
                {/* Left foot */}
                <path d="M12 50 C5 50 2 42 2 32 C2 20 8 12 15 6 C22 12 28 20 28 32 C28 42 25 50 18 50 Z" />
                {/* Left toes */}
                <circle cx="15" cy="1" r="2.5" />
                <circle cx="21" cy="3" r="2" />
                <circle cx="26" cy="6" r="1.5" />
                <circle cx="30" cy="10" r="1" />
              </g>
              <g transform="translate(62, 42) scale(0.7) scale(-1, 1) translate(-28, 0)" fill="#ffd54f">
                {/* Right foot */}
                <path d="M12 50 C5 50 2 42 2 32 C2 20 8 12 15 6 C22 12 28 20 28 32 C28 42 25 50 18 50 Z" />
                {/* Right toes */}
                <circle cx="15" cy="1" r="2.5" />
                <circle cx="21" cy="3" r="2" />
                <circle cx="26" cy="6" r="1.5" />
                <circle cx="30" cy="10" r="1" />
              </g>

              {/* Curved Text Path */}
              <path id="logoTextPath" d="M 22 56 A 38 38 0 0 1 98 56" fill="none" />
              <text fontSize="8.5" fontWeight="bold" fill="#ffe082" letterSpacing="0.8">
                <textPath href="#logoTextPath" startOffset="50%" textAnchor="middle">
                  gurupadukam.com
                </textPath>
              </text>
            </svg>
          </div>
        </div>

        {/* Text descriptions */}
        <span style={{ fontSize: '18px', color: '#ffb300', fontWeight: '500', display: 'block', marginBottom: '4px' }}>
          ॥ स्वागतम् ॥
        </span>
        <h1 style={{ fontSize: '24px', fontWeight: 'bold', margin: '0 0 4px 0', color: 'white', textAlign: 'center' }}>
          Welcome to
        </h1>
        <h2 style={{ fontSize: '22px', fontWeight: '800', margin: '0 0 10px 0', color: '#ffb300', textAlign: 'center' }}>
          gurupadukam.com
        </h2>
        <p style={{ fontSize: '11px', color: '#c9b9ad', margin: '0 0 20px 0', textAlign: 'center', opacity: 0.85 }}>
          Authentic Purohits · Pooja Stores · Live Darshan
        </p>

        {/* Start Booking Button */}
        <button 
          onClick={(e) => { 
            e.stopPropagation(); 
            navigateToStep('language', 'Loading Languages...', 'Loading translation packages'); 
          }}
          style={{
            padding: '12px 28px',
            fontSize: '13px',
            fontWeight: 'bold',
            color: '#3e0c05',
            background: 'linear-gradient(135deg, #ffe082 0%, #ffc107 100%)',
            border: 'none',
            borderRadius: '24px',
            boxShadow: '0 4px 15px rgba(255, 193, 7, 0.35)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            transition: 'transform 0.15s'
          }}
        >
          Start Booking
          <ArrowRight size={14} />
        </button>

        {/* 3 Progress Dots */}
        <div style={{ position: 'absolute', bottom: '20px', display: 'flex', gap: '8px' }}>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#ffb300' }}></span>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.2)' }}></span>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.2)' }}></span>
        </div>
      </div>
    );
  };

  // 2. LANGUAGE SELECTION
  const renderLanguage = () => {
    return (
      <div 
        style={{ 
          backgroundColor: '#faf6f0', 
          height: '100%', 
          width: '100%', 
          display: 'flex', 
          flexDirection: 'column', 
          padding: '20px 16px', 
          boxSizing: 'border-box',
          position: 'relative'
        }}
      >
        {/* Top Mini Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
          <div style={{ width: '32px', height: '32px', borderRadius: '50%', border: '1px solid #ebdcd0', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#ffe0b2' }}>
            <span style={{ fontSize: '14px' }}>🔱</span>
          </div>
        </div>

        {/* Titles */}
        <h1 style={{ fontSize: '26px', fontWeight: 'bold', margin: '0 0 4px 0', color: '#2b1c12' }}>नमस्ते</h1>
        <p style={{ fontSize: '11.5px', color: '#70665c', margin: '0 0 20px 0' }}>Choose your language · one time only</p>

        {/* Language Grid */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: '1fr 1fr', 
          gap: '10px', 
          flex: 1, 
          maxHeight: 'calc(100% - 160px)', 
          overflowY: 'auto',
          paddingBottom: '20px'
        }}>
          {languagesList.map(lang => {
            const isSelected = selectedLang === lang.name;
            return (
              <div 
                key={lang.name}
                onClick={() => setSelectedLang(lang.name)}
                style={{ 
                  backgroundColor: isSelected ? '#3e2723' : 'white', 
                  border: '1px solid #ebdcd0', 
                  borderRadius: '24px', 
                  padding: '12px 16px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '8px', 
                  cursor: 'pointer',
                  boxShadow: isSelected ? '0 4px 10px rgba(62, 39, 35, 0.2)' : 'none',
                  transition: 'all 0.2s'
                }}
              >
                <div style={{ 
                  width: '28px', 
                  height: '28px', 
                  borderRadius: '50%', 
                  backgroundColor: isSelected ? 'rgba(255,255,255,0.15)' : '#f5ebe6',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '11px',
                  fontWeight: 'bold',
                  color: isSelected ? '#ffd54f' : '#70665c'
                }}>
                  {lang.code}
                </div>
                <span style={{ 
                  fontSize: '12px', 
                  fontWeight: 'bold', 
                  color: isSelected ? 'white' : '#2b1c12' 
                }}>
                  {lang.name}
                </span>
              </div>
            );
          })}
        </div>

        {/* Big Action Button */}
        <div style={{ marginTop: 'auto', padding: '10px 0' }}>
          <button 
            onClick={() => {
              setCurrentLanguage(selectedLang);
              navigateToStep('role', 'Configuring Portal...', 'Aligning role-based secure escrow profiles');
            }}
            style={{ 
              width: '100%', 
              padding: '14px', 
              borderRadius: '24px', 
              background: '#b57c59', 
              color: 'white', 
              fontWeight: 'bold', 
              border: 'none', 
              fontSize: '13px', 
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px'
            }}
          >
            Continue →
          </button>
          <span style={{ display: 'block', textAlign: 'center', fontSize: '9.5px', color: '#9c8e83', marginTop: '6px' }}>
            Editable later in My Profile → Settings
          </span>
        </div>

        {/* 3 Progress Dots */}
        <div style={{ display: 'flex', gap: '8px', alignSelf: 'center', marginTop: '10px' }}>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'rgba(0,0,0,0.15)' }}></span>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#ff6f00' }}></span>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'rgba(0,0,0,0.15)' }}></span>
        </div>
      </div>
    );
  };

  // 3. ROLE SELECTOR
  const renderRolePicker = () => {
    return (
      <div 
        style={{ 
          backgroundColor: '#faf6f0', 
          height: '100%', 
          width: '100%', 
          display: 'flex', 
          flexDirection: 'column', 
          padding: '20px 16px', 
          boxSizing: 'border-box'
        }}
      >
        {/* Top Mini Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
          <div style={{ width: '32px', height: '32px', borderRadius: '50%', border: '1px solid #ebdcd0', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#ffe0b2' }}>
            <span style={{ fontSize: '14px' }}>🔱</span>
          </div>
        </div>

        {/* Titles */}
        <h1 style={{ fontSize: '26px', fontWeight: 'bold', margin: '0 0 4px 0', color: '#2b1c12' }}>Continue as</h1>
        <p style={{ fontSize: '11.5px', color: '#70665c', margin: '0 0 24px 0' }}>You can switch roles anytime</p>

        {/* Cards list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          
          {/* Card 1: Devotee */}
          <div 
            onClick={() => handleEnterRole('devotee')}
            style={{ 
              backgroundColor: 'white', 
              border: '1px solid #ebdcd0', 
              borderRadius: '16px', 
              padding: '16px', 
              display: 'flex', 
              alignItems: 'center', 
              gap: '14px', 
              cursor: 'pointer',
              boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
            }}
          >
            <div style={{ 
              width: '40px', 
              height: '40px', 
              borderRadius: '50%', 
              backgroundColor: '#3e2723', 
              color: 'white',
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              fontWeight: 'bold', 
              fontSize: '16px' 
            }}>
              D
            </div>
            <div style={{ flex: 1, textAlign: 'left' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <strong style={{ fontSize: '13px', color: '#2b1c12' }}>Devotee</strong>
                <span style={{ fontSize: '8px', backgroundColor: '#ffe082', color: '#b5651d', padding: '1px 5px', borderRadius: '8px', fontWeight: 'bold' }}>
                  Most used
                </span>
              </div>
              <span style={{ fontSize: '10px', color: '#70665c', display: 'block', marginTop: '2px' }}>
                Book purohits · order samagri
              </span>
            </div>
            <ArrowRight size={14} style={{ color: '#70665c' }} />
          </div>

          {/* Card 2: Purohit */}
          <div 
            onClick={() => handleEnterRole('purohit')}
            style={{ 
              backgroundColor: 'white', 
              border: '1px solid #ebdcd0', 
              borderRadius: '16px', 
              padding: '16px', 
              display: 'flex', 
              alignItems: 'center', 
              gap: '14px', 
              cursor: 'pointer',
              boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
            }}
          >
            <div style={{ 
              width: '40px', 
              height: '40px', 
              borderRadius: '50%', 
              backgroundColor: '#3e2723', 
              color: 'white',
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              fontWeight: 'bold', 
              fontSize: '16px' 
            }}>
              P
            </div>
            <div style={{ flex: 1, textAlign: 'left' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <strong style={{ fontSize: '13px', color: '#2b1c12' }}>Purohit</strong>
                <span style={{ fontSize: '8px', backgroundColor: '#ffe082', color: '#b5651d', padding: '1px 5px', borderRadius: '8px', fontWeight: 'bold' }}>
                  Verified KYC
                </span>
              </div>
              <span style={{ fontSize: '10px', color: '#70665c', display: 'block', marginTop: '2px' }}>
                List services · accept bookings
              </span>
            </div>
            <ArrowRight size={14} style={{ color: '#70665c' }} />
          </div>

          {/* Card 3: Store Owner */}
          <div 
            onClick={() => handleEnterRole('store')}
            style={{ 
              backgroundColor: '#f5ebe6', 
              border: '1px dashed #b57c59', 
              borderRadius: '16px', 
              padding: '16px', 
              display: 'flex', 
              alignItems: 'center', 
              gap: '14px', 
              cursor: 'pointer'
            }}
          >
            <div style={{ 
              width: '40px', 
              height: '40px', 
              borderRadius: '50%', 
              backgroundColor: '#2e2621', 
              color: 'white',
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              fontWeight: 'bold', 
              fontSize: '16px' 
            }}>
              S
            </div>
            <div style={{ flex: 1, textAlign: 'left' }}>
              <strong style={{ fontSize: '12px', color: '#2b1c12' }}>Store Owner?</strong>
              <span style={{ fontSize: '9.5px', color: '#70665c', display: 'block', marginTop: '2px' }}>
                Download the separate Gurupadukam Partner app
              </span>
            </div>
          </div>

        </div>

        {/* Small Admin Trigger Link */}
        <span 
          onClick={() => handleEnterRole('admin')}
          style={{ display: 'block', textAlign: 'center', fontSize: '10px', color: '#b57c59', cursor: 'pointer', textDecoration: 'underline', marginTop: '24px' }}
        >
          Super Admin Console Console
        </span>

        {/* 3 Progress Dots */}
        <div style={{ display: 'flex', gap: '8px', alignSelf: 'center', marginTop: 'auto' }}>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'rgba(0,0,0,0.15)' }}></span>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'rgba(0,0,0,0.15)' }}></span>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#ff6f00' }}></span>
        </div>
      </div>
    );
  };

  const renderLoader = () => {
    return (
      <div style={{
        background: 'linear-gradient(180deg, #3e0c05 0%, #1e140f 100%)',
        height: '100%',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        padding: '24px',
        boxSizing: 'border-box'
      }}>
        {/* Spinning Chakra / Trishul */}
        <div style={{
          width: '55px',
          height: '55px',
          borderRadius: '50%',
          border: '2px solid rgba(255,193,7,0.2)',
          borderTop: '3px solid #ffc107',
          animation: 'spin 1s linear infinite',
          marginBottom: '24px'
        }} />
        
        <strong style={{ fontSize: '14px', color: '#ffc107', letterSpacing: '0.5px', textAlign: 'center' }}>
          {loadingText.title}
        </strong>
        <span style={{ fontSize: '10.5px', color: '#c9b9ad', marginTop: '8px', opacity: 0.8, textAlign: 'center' }}>
          {loadingText.sub}
        </span>
        
        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  };

  return (
    <div 
      style={{ 
        width: '100%', 
        maxWidth: '430px', 
        height: '100vh', 
        maxHeight: '900px', 
        border: '10px solid #2e1c0c', 
        borderRadius: '36px', 
        overflow: 'hidden', 
        boxShadow: '0 20px 50px rgba(0,0,0,0.3)',
        backgroundColor: '#faf6f0',
        position: 'relative'
      }}
    >
      {/* Dynamic Screen rendering */}
      {isOnboardingLoading ? renderLoader() : (
        <>
          {onboardingStep === 'splash' && renderSplash()}
          {onboardingStep === 'language' && renderLanguage()}
          {onboardingStep === 'role' && renderRolePicker()}
        </>
      )}
    </div>
  );
}
