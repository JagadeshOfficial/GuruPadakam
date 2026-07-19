import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { ArrowRight, User, Users, Store, Shield, Check } from 'lucide-react';

export default function LauncherPage() {
  const { 
    activeRole,
    setActiveRole, 
    setViewState, 
    onboardingStep, 
    setOnboardingStep,
    currentLanguage,
    setCurrentLanguage,
    userAgeGroup,
    setUserAgeGroup
  } = useApp();

  const [selectedLang, setSelectedLang] = useState('English');
  const [isOnboardingLoading, setIsOnboardingLoading] = useState(false);
  const [loadingText, setLoadingText] = useState({ title: 'Aligning Auspicious Muhurtham...', sub: 'Syncing Panchangam & Vedic details' });

  // Sign In / Sign Up Auth State
  const [authTab, setAuthTab] = useState('otp');
  const [phoneNumber, setPhoneNumber] = useState('98450 12345');
  const [otpDigits, setOtpDigits] = useState(['4', '8', '2', '1', '', '']);
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');

  const handleOtpChange = (index, value) => {
    if (value.length > 1) value = value[value.length - 1];
    const newDigits = [...otpDigits];
    newDigits[index] = value;
    setOtpDigits(newDigits);
  };

  const handleRoleSelect = (role) => {
    setActiveRole(role);
    navigateToStep('auth', 'Loading Authentication...', 'Preparing secure login portal');
  };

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
    const targetRole = role || activeRole || 'devotee';
    setActiveRole(targetRole);
    setOnboardingStep('app');
    setViewState('app');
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

        {/* 4 Progress Dots */}
        <div style={{ position: 'absolute', bottom: '20px', display: 'flex', gap: '8px' }}>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#ffb300' }}></span>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.2)' }}></span>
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
              navigateToStep('age', 'Personalizing Experience...', 'Tailoring ritual & Panchang guidance for age group');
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

        {/* 4 Progress Dots */}
        <div style={{ display: 'flex', gap: '8px', alignSelf: 'center', marginTop: '10px' }}>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'rgba(0,0,0,0.15)' }}></span>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#ff6f00' }}></span>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'rgba(0,0,0,0.15)' }}></span>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'rgba(0,0,0,0.15)' }}></span>
        </div>
      </div>
    );
  };

  // 2.5 AGE SELECTION
  const renderAgeSelection = () => {
    const ageBrackets = [
      { id: '18-25 Yrs', title: '18 - 25 Yrs', desc: 'Youth & Students', icon: '🌿' },
      { id: '26-40 Yrs', title: '26 - 40 Yrs', desc: 'Young Adult & Family', icon: '🪔' },
      { id: '41-60 Yrs', title: '41 - 60 Yrs', desc: 'Experienced & Householder', icon: '🚩' },
      { id: '60+ Yrs', title: '60+ Yrs', desc: 'Senior & Sacred Wisdom', icon: '🔱' }
    ];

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
        <h1 style={{ fontSize: '24px', fontWeight: 'bold', margin: '0 0 4px 0', color: '#2b1c12' }}>Select Age Group</h1>
        <p style={{ fontSize: '11.5px', color: '#70665c', margin: '0 0 20px 0' }}>Personalizes ritual recommendations & Panchang guidance</p>

        {/* Age Options list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', flex: 1 }}>
          {ageBrackets.map((bracket) => {
            const isSelected = userAgeGroup === bracket.id;
            return (
              <div 
                key={bracket.id}
                onClick={() => setUserAgeGroup(bracket.id)}
                style={{ 
                  backgroundColor: isSelected ? '#3e2723' : 'white', 
                  border: isSelected ? '2px solid #ffb300' : '1px solid #ebdcd0', 
                  borderRadius: '16px', 
                  padding: '14px 16px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '14px', 
                  cursor: 'pointer',
                  boxShadow: isSelected ? '0 4px 12px rgba(62, 39, 35, 0.25)' : '0 2px 4px rgba(0,0,0,0.02)',
                  transition: 'all 0.2s'
                }}
              >
                <div style={{ 
                  width: '40px', 
                  height: '40px', 
                  borderRadius: '50%', 
                  backgroundColor: isSelected ? 'rgba(255,255,255,0.15)' : '#ffe0b2', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  fontSize: '18px' 
                }}>
                  {bracket.icon}
                </div>
                <div style={{ flex: 1, textAlign: 'left' }}>
                  <strong style={{ fontSize: '13px', color: isSelected ? '#ffe082' : '#2b1c12', display: 'block' }}>
                    {bracket.title}
                  </strong>
                  <span style={{ fontSize: '10.5px', color: isSelected ? 'rgba(255,255,255,0.85)' : '#70665c', display: 'block', marginTop: '2px' }}>
                    {bracket.desc}
                  </span>
                </div>
                <div style={{
                  width: '20px',
                  height: '20px',
                  borderRadius: '50%',
                  border: isSelected ? '2px solid #ffe082' : '2px solid #d4c5b9',
                  backgroundColor: isSelected ? '#ffe082' : 'transparent',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {isSelected && <Check size={12} color="#3e2723" strokeWidth={3} />}
                </div>
              </div>
            );
          })}
        </div>

        {/* Big Action Button */}
        <div style={{ marginTop: 'auto', padding: '10px 0' }}>
          <button 
            onClick={() => {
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
        </div>

        {/* 4 Progress Dots */}
        <div style={{ display: 'flex', gap: '8px', alignSelf: 'center', marginTop: '10px' }}>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'rgba(0,0,0,0.15)' }}></span>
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
            onClick={() => handleRoleSelect('devotee')}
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
            onClick={() => handleRoleSelect('purohit')}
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
            onClick={() => handleRoleSelect('store')}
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

        {/* 4 Progress Dots */}
        <div style={{ display: 'flex', gap: '8px', alignSelf: 'center', marginTop: 'auto' }}>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'rgba(0,0,0,0.15)' }}></span>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'rgba(0,0,0,0.15)' }}></span>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'rgba(0,0,0,0.15)' }}></span>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#ff6f00' }}></span>
        </div>
      </div>
    );
  };

  // 4. SIGN IN / SIGN UP (AUTH)
  const renderAuth = () => {
    return (
      <div 
        style={{ 
          backgroundColor: '#faf6f0', 
          height: '100%', 
          width: '100%', 
          display: 'flex', 
          flexDirection: 'column', 
          padding: '20px 18px', 
          boxSizing: 'border-box',
          position: 'relative'
        }}
      >
        {/* Logo Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
          <div style={{ width: '38px', height: '38px', borderRadius: '50%', border: '1px solid #d4af37', backgroundColor: '#5d4037', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg viewBox="0 0 120 120" width="28" height="28">
              <circle cx="60" cy="60" r="54" fill="none" stroke="#d4af37" strokeWidth="2" />
              <circle cx="60" cy="60" r="46" fill="#5d4037" />
              <g transform="translate(38, 42) scale(0.7)" fill="#ffd54f">
                <path d="M12 50 C5 50 2 42 2 32 C2 20 8 12 15 6 C22 12 28 20 28 32 C28 42 25 50 18 50 Z" />
                <circle cx="15" cy="1" r="2.5" />
                <circle cx="21" cy="3" r="2" />
                <circle cx="26" cy="6" r="1.5" />
                <circle cx="30" cy="10" r="1" />
              </g>
              <g transform="translate(62, 42) scale(0.7) scale(-1, 1) translate(-28, 0)" fill="#ffd54f">
                <path d="M12 50 C5 50 2 42 2 32 C2 20 8 12 15 6 C22 12 28 20 28 32 C28 42 25 50 18 50 Z" />
                <circle cx="15" cy="1" r="2.5" />
                <circle cx="21" cy="3" r="2" />
                <circle cx="26" cy="6" r="1.5" />
                <circle cx="30" cy="10" r="1" />
              </g>
            </svg>
          </div>
        </div>

        {/* Title & Subtitle */}
        <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: '28px', fontWeight: 'bold', margin: '0 0 4px 0', color: '#2b1c12' }}>
          Sign in / Sign up
        </h1>
        <p style={{ fontSize: '12px', color: '#70665c', margin: '0 0 16px 0' }}>
          One account for all your rituals
        </p>

        {/* Tab Switcher */}
        <div style={{ backgroundColor: '#eae2d8', borderRadius: '24px', padding: '4px', display: 'flex', marginBottom: '16px' }}>
          <button 
            onClick={() => setAuthTab('otp')}
            style={{ 
              flex: 1, 
              padding: '9px', 
              borderRadius: '20px', 
              backgroundColor: authTab === 'otp' ? '#36211a' : 'transparent', 
              color: authTab === 'otp' ? 'white' : '#70665c', 
              fontWeight: 'bold', 
              border: 'none', 
              fontSize: '11.5px', 
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
          >
            Mobile OTP
          </button>
          <button 
            onClick={() => setAuthTab('email')}
            style={{ 
              flex: 1, 
              padding: '9px', 
              borderRadius: '20px', 
              backgroundColor: authTab === 'email' ? '#36211a' : 'transparent', 
              color: authTab === 'email' ? 'white' : '#70665c', 
              fontWeight: 'bold', 
              border: 'none', 
              fontSize: '11.5px', 
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
          >
            Email & Password
          </button>
        </div>

        {/* Tab Content */}
        {authTab === 'otp' && (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            {/* MOBILE NUMBER CARD */}
            <div style={{ backgroundColor: 'white', borderRadius: '20px', padding: '14px 18px', marginBottom: '12px', border: '1px solid #ebdcd0', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
              <span style={{ fontSize: '9.5px', fontWeight: 'bold', color: '#8c7e73', letterSpacing: '0.8px', display: 'block', marginBottom: '6px' }}>
                MOBILE NUMBER
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ backgroundColor: '#f5efe6', padding: '5px 10px', borderRadius: '12px', fontSize: '13px', fontWeight: 'bold', color: '#2b1c12' }}>
                  +91
                </div>
                <input 
                  type="text" 
                  value={phoneNumber} 
                  onChange={(e) => setPhoneNumber(e.target.value)} 
                  style={{ border: 'none', outline: 'none', fontSize: '16px', fontWeight: 'bold', color: '#2b1c12', flex: 1, width: '100%', backgroundColor: 'transparent' }} 
                />
              </div>
            </div>

            {/* 6-DIGIT OTP CARD */}
            <div style={{ backgroundColor: 'white', borderRadius: '20px', padding: '14px 18px', marginBottom: '16px', border: '1px solid #ebdcd0', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
              <span style={{ fontSize: '9.5px', fontWeight: 'bold', color: '#8c7e73', letterSpacing: '0.8px', display: 'block', marginBottom: '10px' }}>
                6-DIGIT OTP
              </span>
              <div style={{ display: 'flex', gap: '6px', justifyContent: 'space-between', marginBottom: '8px' }}>
                {otpDigits.map((digit, idx) => (
                  <input
                    key={idx}
                    type="text"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(idx, e.target.value)}
                    style={{
                      width: '38px',
                      height: '38px',
                      borderRadius: '50%',
                      border: digit ? '1.5px solid #36211a' : '1px solid #e0d4c8',
                      backgroundColor: digit ? '#f7f0e6' : 'white',
                      textAlign: 'center',
                      fontSize: '15px',
                      fontWeight: 'bold',
                      color: '#2b1c12',
                      outline: 'none'
                    }}
                  />
                ))}
              </div>
              <span style={{ fontSize: '10px', color: '#8c7e73', display: 'block' }}>
                Resend in 0:23
              </span>
            </div>

            {/* ACTION BUTTON */}
            <button 
              type="button"
              onClick={(e) => { e.preventDefault(); handleEnterRole(activeRole); }}
              style={{ 
                width: '100%', 
                padding: '14px', 
                borderRadius: '24px', 
                background: 'linear-gradient(135deg, #b88646 0%, #9e6f33 100%)', 
                color: 'white', 
                fontWeight: 'bold', 
                border: 'none', 
                fontSize: '14px', 
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                boxShadow: '0 4px 14px rgba(184, 134, 70, 0.35)',
                marginBottom: '14px'
              }}
            >
              Verify & continue →
            </button>

            {/* TERMS DISCLAIMER */}
            <span style={{ display: 'block', textAlign: 'center', fontSize: '9.5px', color: '#9c8e83', marginTop: 'auto' }}>
              By continuing you accept the T&C · Privacy
            </span>
          </div>
        )}

        {authTab === 'email' && (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            {/* EMAIL ADDRESS CARD */}
            <div style={{ backgroundColor: 'white', borderRadius: '20px', padding: '14px 18px', marginBottom: '12px', border: '1px solid #ebdcd0', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
              <span style={{ fontSize: '9.5px', fontWeight: 'bold', color: '#8c7e73', letterSpacing: '0.8px', display: 'block', marginBottom: '6px' }}>
                EMAIL ADDRESS
              </span>
              <input 
                type="email" 
                placeholder="ramesh@example.com"
                value={emailInput} 
                onChange={(e) => setEmailInput(e.target.value)} 
                style={{ border: 'none', outline: 'none', fontSize: '15px', fontWeight: 'bold', color: '#2b1c12', width: '100%', backgroundColor: 'transparent' }} 
              />
            </div>

            {/* PASSWORD CARD */}
            <div style={{ backgroundColor: 'white', borderRadius: '20px', padding: '14px 18px', marginBottom: '16px', border: '1px solid #ebdcd0', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
              <span style={{ fontSize: '9.5px', fontWeight: 'bold', color: '#8c7e73', letterSpacing: '0.8px', display: 'block', marginBottom: '6px' }}>
                PASSWORD
              </span>
              <input 
                type="password" 
                placeholder="••••••••"
                value={passwordInput} 
                onChange={(e) => setPasswordInput(e.target.value)} 
                style={{ border: 'none', outline: 'none', fontSize: '15px', fontWeight: 'bold', color: '#2b1c12', width: '100%', backgroundColor: 'transparent' }} 
              />
            </div>

            {/* ACTION BUTTON */}
            <button 
              type="button"
              onClick={(e) => { e.preventDefault(); handleEnterRole(activeRole); }}
              style={{ 
                width: '100%', 
                padding: '14px', 
                borderRadius: '24px', 
                background: 'linear-gradient(135deg, #b88646 0%, #9e6f33 100%)', 
                color: 'white', 
                fontWeight: 'bold', 
                border: 'none', 
                fontSize: '14px', 
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                boxShadow: '0 4px 14px rgba(184, 134, 70, 0.35)',
                marginBottom: '14px'
              }}
            >
              Sign In →
            </button>

            {/* TERMS DISCLAIMER */}
            <span style={{ display: 'block', textAlign: 'center', fontSize: '9.5px', color: '#9c8e83', marginTop: 'auto' }}>
              By continuing you accept the T&C · Privacy
            </span>
          </div>
        )}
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
        height: '100%', 
        maxHeight: '100%', 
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
          {onboardingStep === 'age' && renderAgeSelection()}
          {onboardingStep === 'role' && renderRolePicker()}
          {onboardingStep === 'auth' && renderAuth()}
        </>
      )}
    </div>
  );
}
