import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Search, Calendar, Clock, MapPin, Star, User, BookOpen, 
  ShoppingBag, ChevronRight, Phone, ShieldCheck, CreditCard, 
  Sparkles, ListChecks, CheckCircle, ArrowRight, Share2, HelpCircle,
  AlertTriangle, Video
} from 'lucide-react';

export default function DevoteeApp() {
  const {
    currentLanguage, setCurrentLanguage,
    selectedLocation, setSelectedLocation,
    onboardingStep, setOnboardingStep,
    purohits, setPurohits, stores, categories, highlights, bookings,
    bookConsultation, selectStoreAndPay, updateBookingStatus,
    setActiveRole, notifications
  } = useApp();

  const [activeTab, setActiveTab] = useState('home'); // home, purohits, stores, bookings
  const [gpsLoading, setGpsLoading] = useState(false);
  const [selectedPurohit, setSelectedPurohit] = useState(null);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingForm, setBookingForm] = useState({
    category: 'Satyanarayana Swamy Vratham',
    date: '2026-07-16',
    timeSlot: '08:30 AM',
    durationDays: 1,
    note: ''
  });
  const [selectedBookingId, setSelectedBookingId] = useState(null);
  const [showRatingModal, setShowRatingModal] = useState(false);
  const [ratingInput, setRatingInput] = useState({ score: 5, review: '' });
  const [hasLoggedIn, setHasLoggedIn] = useState(false);
  const [notificationsModalOpen, setNotificationsModalOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [otpCooldown, setOtpCooldown] = useState(23);

  useEffect(() => {
    if (otpCooldown === 0) return;
    const timer = setInterval(() => {
      setOtpCooldown(c => c - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [otpCooldown]);

  const devoteeNotifications = notifications.filter(n => n.targetRole === 'devotee');

  // Mouse Drag-to-Scroll support for category cards
  const categoriesRef = useRef(null);
  const isDragging = useRef(false);
  const dragStartX = useRef(0);
  const dragScrollLeft = useRef(0);
  const dragHasMoved = useRef(false);
  const [isGrabbing, setIsGrabbing] = useState(false);

  const handleMouseDown = (e) => {
    const el = categoriesRef.current;
    if (!el) return;
    isDragging.current = true;
    dragHasMoved.current = false;
    dragStartX.current = e.pageX - el.offsetLeft;
    dragScrollLeft.current = el.scrollLeft;
    setIsGrabbing(true);
  };

  const handleMouseLeave = () => {
    isDragging.current = false;
    setIsGrabbing(false);
  };

  const handleMouseUp = () => {
    isDragging.current = false;
    setIsGrabbing(false);
  };

  const handleMouseMove = (e) => {
    if (!isDragging.current) return;
    const el = categoriesRef.current;
    if (!el) return;
    const x = e.pageX - el.offsetLeft;
    const walk = (x - dragStartX.current) * 1.5; // Drag speed modifier
    if (Math.abs(walk) > 5) {
      dragHasMoved.current = true;
    }
    el.scrollLeft = dragScrollLeft.current - walk;
  };

  // Onboarding screens
  if (onboardingStep === 'splash') {
    return (
      <div className="splash-bg animate-slide-up">
        <div className="splash-logo">
          <span style={{ fontSize: '64px' }}>🔱</span>
        </div>
        <h1 style={{ fontSize: '28px', color: '#ffb300', marginBottom: '10px' }}>॥ स्वागतम् ॥</h1>
        <h2 style={{ fontSize: '22px', fontWeight: 'bold', marginBottom: '8px' }}>Welcome to gurupadukam.com</h2>
        <p style={{ color: '#ebdcd0', fontSize: '13px', maxWidth: '300px', margin: '0 auto 40px auto', opacity: 0.8 }}>
          Authentic Pandits • Pooja Stores • Live Darshan • Escrow Trust
        </p>
        <button className="btn-primary" style={{ width: '80%' }} onClick={() => setOnboardingStep('language')}>
          Get Started <ArrowRight size={16} />
        </button>
      </div>
    );
  }

  if (onboardingStep === 'language') {
    const holyCities = [
      { id: 'blr', label: 'Jayanagar, Bengaluru', details: 'Karnataka' },
      { id: 'vns', label: 'Varanasi (Kashi), UP', details: 'Uttar Pradesh' },
      { id: 'tpt', label: 'Tirupati, AP', details: 'Andhra Pradesh' },
      { id: 'del', label: 'Delhi (NCR)', details: 'National Capital Region' },
      { id: 'msr', label: 'Mysuru, KA', details: 'Karnataka' },
      { id: 'rwm', label: 'Rameshwaram, TN', details: 'Tamil Nadu' }
    ];

    const handleAutoDetect = () => {
      setGpsLoading(true);
      setTimeout(() => {
        setGpsLoading(false);
        setSelectedLocation('Jayanagar, Bengaluru');
      }, 1200);
    };

    return (
      <div className="splash-bg animate-slide-up" style={{ padding: '24px 20px', justifyContent: 'center' }}>
        {/* Frosted Glass Onboarding Container */}
        <div style={{
          width: '100%',
          backgroundColor: 'rgba(30, 20, 15, 0.7)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderRadius: '24px',
          border: '1px solid rgba(255, 193, 7, 0.15)',
          padding: '24px 20px',
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5)',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center'
        }}>
          <div style={{
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            backgroundColor: 'rgba(255, 193, 7, 0.1)',
            border: '1px solid rgba(255, 193, 7, 0.25)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '16px',
            boxShadow: '0 0 15px rgba(255, 193, 7, 0.08)'
          }}>
            <MapPin size={24} color="#ffc107" />
          </div>

          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '24px', fontWeight: '700', marginBottom: '8px', color: '#ffc107' }}>
            Select your region
          </h2>
          <p style={{ fontSize: '12px', color: '#ebdcd0', opacity: 0.85, textAlign: 'center', marginBottom: '24px', lineHeight: '1.45' }}>
            Panchang timelines and local Pandit availability are calculated matching your coordinates.
          </p>

          {/* GPS Auto-detect Button */}
          <button
            onClick={handleAutoDetect}
            disabled={gpsLoading}
            style={{
              width: '100%',
              padding: '14px 18px',
              borderRadius: '12px',
              border: '1px solid rgba(255, 193, 7, 0.3)',
              background: 'linear-gradient(135deg, rgba(255, 193, 7, 0.15) 0%, rgba(255, 111, 0, 0.08) 100%)',
              color: '#ffc107',
              fontWeight: '700',
              fontSize: '13px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              marginBottom: '20px',
              transition: 'all 0.2s',
              outline: 'none'
            }}
          >
            {gpsLoading ? (
              <>
                <span className="spinner-border" style={{ width: '14px', height: '14px', border: '2px solid #ffc107', borderTopColor: 'transparent', borderRadius: '50%', display: 'inline-block', animation: 'spin 1s linear infinite' }}></span>
                Detecting coordinates...
              </>
            ) : (
              <>
                <Sparkles size={16} />
                Auto-Detect Location (GPS)
              </>
            )}
          </button>

          {/* Manual Select Grid */}
          <div style={{ width: '100%', textAlign: 'left', marginBottom: '10px' }}>
            <span style={{ fontSize: '10px', fontWeight: '700', color: '#ffcc80', textTransform: 'uppercase', letterSpacing: '0.8px', opacity: 0.8 }}>Or select manually</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', width: '100%', marginBottom: '24px' }}>
            {holyCities.map(city => {
              const isSelected = selectedLocation === city.label;
              return (
                <button
                  key={city.id}
                  onClick={() => setSelectedLocation(city.label)}
                  style={{
                    padding: '12px 8px',
                    borderRadius: '12px',
                    border: isSelected ? '1px solid #ffc107' : '1px solid rgba(255, 255, 255, 0.08)',
                    backgroundColor: isSelected ? 'rgba(255, 193, 7, 0.08)' : 'rgba(255,255,255,0.02)',
                    color: 'white',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    textAlign: 'center',
                    outline: 'none'
                  }}
                >
                  <div style={{ fontWeight: '700', fontSize: '12px', color: isSelected ? '#ffc107' : '#ebdcd0' }}>{city.label.split(',')[0]}</div>
                  <div style={{ fontSize: '9px', color: '#ffcc80', opacity: isSelected ? 0.9 : 0.6, marginTop: '2px' }}>{city.details}</div>
                </button>
              );
            })}
          </div>

          {/* Confirm Button */}
          <button 
            onClick={() => {
              if (hasLoggedIn) {
                setOnboardingStep('app');
              } else {
                setOnboardingStep('role');
              }
            }}
            disabled={gpsLoading}
            style={{ 
              width: '100%',
              padding: '14px', 
              fontSize: '14px', 
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #ffe082 0%, #ffc107 100%)',
              color: '#3e0c05',
              border: 'none',
              fontWeight: '700',
              cursor: 'pointer',
              boxShadow: '0 4px 15px rgba(255, 193, 7, 0.22)',
              outline: 'none'
            }}
          >
            Confirm Location
          </button>
        </div>
      </div>
    );
  }

  if (onboardingStep === 'role') {
    return (
      <div className="splash-bg animate-slide-up" style={{ padding: '24px 20px', background: 'radial-gradient(circle at center, #231207 0%, #0d0703 100%)' }}>
        <span style={{ fontSize: '36px', marginBottom: '16px', filter: 'drop-shadow(0 0 10px rgba(255,179,0,0.3))' }}>🔱</span>
        <h2 style={{ fontFamily: 'var(--font-headings)', fontSize: '22px', fontWeight: '700', color: '#ffb300', marginBottom: '24px', textAlign: 'center' }}>What do you want to do?</h2>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '100%', padding: '0 8px', marginBottom: '32px' }}>
          {/* I Seek Blessings */}
          <div 
            onClick={() => {
              // Devotee path
              setOnboardingStep('auth');
            }}
            style={{
              padding: '24px 20px',
              borderRadius: '20px',
              backgroundColor: '#1e1915',
              border: '2px solid #3d3027',
              color: '#ebdcd0',
              textAlign: 'center',
              cursor: 'pointer',
              transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
              boxShadow: '0 10px 25px rgba(0,0,0,0.3)'
            }}
            className="invite-card-devotee"
          >
            <span style={{ fontSize: '32px', display: 'block', marginBottom: '8px' }}>🙏</span>
            <span style={{ fontFamily: 'var(--font-headings)', fontWeight: '800', fontSize: '18px', color: '#ffb300', display: 'block', marginBottom: '6px' }}>Book a Pandit</span>
            <p style={{ margin: 0, fontSize: '13px', color: '#c9b9ad', lineHeight: '1.4' }}>
              Find a pandit, order pooja items, pay safely.
            </p>
          </div>

          {/* I Am a Purohit */}
          <div 
            onClick={() => {
              setPurohits(prev => prev.map(p => p.id === 'pur-1' ? { ...p, kycStatus: 'Unsubmitted' } : p));
              setActiveRole('purohit');
              setOnboardingStep('app');
            }}
            style={{
              padding: '24px 20px',
              borderRadius: '20px',
              backgroundColor: '#1e1915',
              border: '2px solid #3d3027',
              color: '#ebdcd0',
              textAlign: 'center',
              cursor: 'pointer',
              transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
              boxShadow: '0 10px 25px rgba(0,0,0,0.3)'
            }}
            className="invite-card-purohit"
          >
            <span style={{ fontSize: '32px', display: 'block', marginBottom: '8px' }}>🧔</span>
            <span style={{ fontFamily: 'var(--font-headings)', fontWeight: '800', fontSize: '18px', color: '#ffb300', display: 'block', marginBottom: '6px' }}>I am a Pandit</span>
            <p style={{ margin: 0, fontSize: '13px', color: '#c9b9ad', lineHeight: '1.4' }}>
              Get Pooja bookings, manage your dates, and earn money.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (onboardingStep === 'auth') {
    return (
      <div className="splash-bg animate-slide-up" style={{ padding: '24px 20px', justifyContent: 'center' }}>
        {/* Frosted Glass Onboarding Container */}
        <div style={{
          width: '100%',
          backgroundColor: 'rgba(30, 20, 15, 0.7)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderRadius: '24px',
          border: '1px solid rgba(255, 193, 7, 0.15)',
          padding: '24px 20px',
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5)',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center'
        }}>
          <div style={{
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            backgroundColor: 'rgba(255, 193, 7, 0.1)',
            border: '1px solid rgba(255, 193, 7, 0.25)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '16px',
            boxShadow: '0 0 15px rgba(255, 193, 7, 0.08)'
          }}>
            <ShieldCheck size={24} color="#ffc107" />
          </div>

          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '24px', fontWeight: '700', marginBottom: '8px', color: '#ffc107' }}>
            Verify Mobile
          </h2>
          <p style={{ fontSize: '12px', color: '#ebdcd0', opacity: 0.85, textAlign: 'center', marginBottom: '24px', lineHeight: '1.45' }}>
            A secure 6-digit passcode has been sent to your mobile number.
          </p>
          
          <div style={{ width: '100%', textAlign: 'left' }}>
            <label style={{ fontSize: '10px', fontWeight: '700', color: '#ffcc80', display: 'block', marginBottom: '6px', letterSpacing: '0.8px', textTransform: 'uppercase' }}>Mobile Number</label>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
              <span style={{ padding: '12px 14px', backgroundColor: 'rgba(255,255,255,0.03)', borderRadius: '12px', border: '1px solid rgba(255, 193, 7, 0.15)', fontSize: '13px', fontWeight: '700', color: '#ffcc80' }}>+91</span>
              <input 
                type="text" 
                defaultValue="98450 12345" 
                disabled
                style={{ flex: 1, padding: '12px', backgroundColor: 'rgba(255,255,255,0.03)', borderRadius: '12px', border: '1px solid rgba(255, 193, 7, 0.15)', color: '#ebdcd0', fontSize: '13px', fontWeight: '700', outline: 'none' }}
              />
            </div>

            <label style={{ fontSize: '10px', fontWeight: '700', color: '#ffcc80', display: 'block', marginBottom: '6px', letterSpacing: '0.8px', textTransform: 'uppercase' }}>6-Digit OTP</label>
            <div style={{ display: 'flex', gap: '6px', justifyContent: 'space-between', marginBottom: '10px' }}>
              {['4', '8', '2', '1', '•', '•'].map((char, idx) => (
                <span 
                  key={idx} 
                  style={{ 
                    width: '42px', 
                    height: '42px', 
                    backgroundColor: 'rgba(255,255,255,0.02)', 
                    border: idx < 4 ? '1px solid #ffc107' : '1px solid rgba(255, 255, 255, 0.08)', 
                    borderRadius: '10px', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    fontSize: '16px',
                    fontWeight: '700',
                    color: idx < 4 ? '#ffc107' : '#ebdcd0'
                  }}
                >
                  {char}
                </span>
              ))}
            </div>
            {otpCooldown > 0 ? (
              <span style={{ fontSize: '10px', color: '#ffcc80', display: 'block', textAlign: 'right', marginBottom: '28px', opacity: 0.7, userSelect: 'none' }}>
                Resend in 0:{otpCooldown < 10 ? '0' + otpCooldown : otpCooldown}
              </span>
            ) : (
              <span 
                onClick={() => {
                  setOtpCooldown(30);
                  alert('A fresh 6-digit passcode has been sent to +91 98450 12345.');
                }}
                style={{ fontSize: '10px', color: '#ffc107', display: 'block', textAlign: 'right', marginBottom: '28px', cursor: 'pointer', fontWeight: 'bold', textDecoration: 'underline', userSelect: 'none' }}
              >
                Resend OTP
              </span>
            )}

            <button 
              onClick={() => {
                setHasLoggedIn(true);
                setOnboardingStep('app');
              }}
              style={{ 
                width: '100%',
                padding: '14px', 
                fontSize: '14px', 
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #ffe082 0%, #ffc107 100%)',
                color: '#3e0c05',
                border: 'none',
                fontWeight: '700',
                cursor: 'pointer',
                boxShadow: '0 4px 15px rgba(255, 193, 7, 0.22)',
                outline: 'none'
              }}
            >
              Verify & continue
            </button>
          </div>
        </div>
      </div>
    );
  }

  // APP WORKSPACE FLOW
  const handleBookConsultation = (e) => {
    e.preventDefault();
    const bId = bookConsultation(
      selectedPurohit.id,
      bookingForm.category,
      bookingForm.date,
      bookingForm.timeSlot,
      bookingForm.durationDays,
      bookingForm.note
    );
    setBookingModalOpen(false);
    setSelectedBookingId(bId);
    setActiveTab('bookings');
  };

  const getPurohitName = (id) => {
    const p = purohits.find(pr => pr.id === id);
    return p ? p.name : 'Purohit';
  };

  const getStoreName = (id) => {
    const s = stores.find(st => st.id === id);
    return s ? s.name : 'Store';
  };

  const activeBooking = bookings.find(b => b.id === selectedBookingId) || bookings[0];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>


      {/* Screen Header */}
      <div style={{ backgroundColor: 'white', padding: '12px 16px 8px 16px', borderBottom: '1px solid #ebdcd0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div 
          onClick={() => setOnboardingStep('language')} 
          style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer', opacity: 0.9, transition: 'opacity 0.2s' }}
          title="Change region"
        >
          <MapPin size={16} color="#ff6f00" />
          <div>
            <div style={{ fontSize: '10px', color: '#70665c', fontWeight: 'bold', textTransform: 'uppercase' }}>Current Location</div>
            <div style={{ fontSize: '13px', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '4px' }}>
              {selectedLocation} <span style={{ fontSize: '8px' }}>▼</span>
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span 
            onClick={() => setNotificationsModalOpen(true)} 
            style={{ fontSize: '16px', cursor: 'pointer', position: 'relative', userSelect: 'none' }}
            title="Notifications"
          >
            🔔
            {devoteeNotifications.length > 0 && (
              <span style={{ position: 'absolute', top: '-4px', right: '-4px', width: '6px', height: '6px', backgroundColor: '#ff6f00', borderRadius: '50%' }}></span>
            )}
          </span>
          <div 
            onClick={() => setProfileModalOpen(true)}
            style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#ffe0b2', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: '#e65100', fontSize: '12px', cursor: 'pointer', userSelect: 'none' }}
          >
            RK
          </div>
        </div>
      </div>

      {/* Dynamic Content view depending on Active Tab */}
      <div style={{ flex: 1, overflowY: 'auto', paddingBottom: '72px' }}>
        {activeTab === 'home' && (
          <div className="animate-slide-up">
            {/* Search */}
            <div className="search-container">
              <div className="search-box">
                <Search size={16} color="#70665c" />
                <input className="search-input" placeholder="Search Pandit, Pooja, Samagri..." readOnly onClick={() => { setActiveTab('purohits'); setSelectedPurohit(null); }} />
              </div>
            </div>

            {/* Today's Panchang Widget */}
            <div style={{ margin: '0 16px 16px 16px', padding: '14px', borderRadius: '16px', background: 'linear-gradient(135deg, #3e2723 0%, #1a0f0d 100%)', color: 'white', boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <span style={{ fontSize: '11px', color: '#ffb300', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Sparkles size={12} /> Today's Panchang
                </span>
                <span style={{ fontSize: '10px', backgroundColor: 'rgba(255,255,255,0.15)', padding: '2px 8px', borderRadius: '8px' }}>14 Jul 2026</span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '12px' }}>
                <div><span style={{ color: '#d7ccc8' }}>Tithi:</span> <strong style={{ color: '#ffcc80' }}>Krishna Amavasya</strong></div>
                <div><span style={{ color: '#d7ccc8' }}>Nakshatra:</span> <strong style={{ color: '#ffcc80' }}>Ardra</strong></div>
                <div><span style={{ color: '#d7ccc8' }}>Yoga:</span> <strong style={{ color: '#ffcc80' }}>Vyaghata</strong></div>
                <div><span style={{ color: '#d7ccc8' }}>Auspicious Timings:</span> <strong style={{ color: '#a5d6a7' }}>09:12 AM - 10:48 AM</strong></div>
              </div>
            </div>

            {/* Campaign Banner - Highlights (Admin config-driven) */}
            {highlights.map(h => (
              <div 
                key={h.id}
                style={{ 
                  margin: '0 16px 16px 16px', 
                  borderRadius: '16px', 
                  overflow: 'hidden', 
                  position: 'relative',
                  border: '1px solid #ebdcd0',
                  boxShadow: 'var(--shadow-sm)',
                  backgroundColor: '#2b1404',
                  background: 'linear-gradient(135deg, #4e2206 0%, #230f03 100%)',
                  height: '140px'
                }}
              >
                <img 
                  src={h.bannerUrl} 
                  alt="" 
                  onError={(e) => { e.target.style.display = 'none'; }} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', top: 0, left: 0 }} 
                />
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.2) 100%)', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '14px', color: 'white' }}>
                  <span style={{ fontSize: '9px', backgroundColor: '#d4af37', color: '#2b2620', padding: '2px 6px', borderRadius: '4px', fontWeight: 'bold', alignSelf: 'flex-start', marginBottom: '4px' }}>FESTIVAL SPECIAL</span>
                  <h3 style={{ fontSize: '15px', color: '#fff', marginBottom: '2px' }}>{h.title}</h3>
                  <p style={{ fontSize: '10px', color: '#ddd', marginBottom: '8px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{h.description}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '16px', fontWeight: '800', color: '#ffb300' }}>₹{h.price} <span style={{ fontSize: '10px', fontWeight: 'normal', color: '#ccc' }}>all incl.</span></span>
                    <button 
                      onClick={() => {
                        const pId = 'pur-1';
                        const selectedP = purohits.find(p => p.id === pId);
                        setSelectedPurohit(selectedP);
                        setBookingForm(prev => ({
                          ...prev,
                          category: 'Navaratri Special',
                          durationDays: 9,
                          note: 'Booking the ' + h.title
                        }));
                        setBookingModalOpen(true);
                      }}
                      style={{ padding: '6px 12px', backgroundColor: '#ff6f00', border: 'none', borderRadius: '8px', color: 'white', fontSize: '11px', fontWeight: 'bold', cursor: 'pointer' }}
                    >
                      Book Combo
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {/* Categories */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 16px 8px 16px' }}>
              <h2 style={{ fontSize: '15px', color: '#2b2620' }}>Primary Service Categories</h2>
              <span 
                style={{ fontSize: '11px', color: '#ff6f00', fontWeight: '600', cursor: 'pointer' }} 
                onClick={() => { setActiveTab('purohits'); setSelectedPurohit(null); }}
              >
                View All
              </span>
            </div>
            <div 
              ref={categoriesRef}
              className="categories-grid"
              onMouseDown={handleMouseDown}
              onMouseLeave={handleMouseLeave}
              onMouseUp={handleMouseUp}
              onMouseMove={handleMouseMove}
              style={{ 
                cursor: isGrabbing ? 'grabbing' : 'grab',
                userSelect: 'none'
              }}
            >
              {categories.map(cat => (
                <div 
                  key={cat.id} 
                  className="category-card"
                  onClick={() => {
                    if (dragHasMoved.current) return; // Prevent clicking during drag scroll!
                    setActiveTab('purohits');
                    setSelectedPurohit(null);
                    setBookingForm(prev => ({
                      ...prev,
                      category: cat.name
                    }));
                  }}
                >
                  <div className="category-icon">{cat.icon}</div>
                  <span className="category-label">{cat.name}</span>
                </div>
              ))}
            </div>

            {/* Nearby verified Pandits */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 16px 8px 16px' }}>
              <h2 style={{ fontSize: '15px', color: '#2b2620' }}>Nearby Verified Pandits</h2>
              <span 
                style={{ fontSize: '11px', color: '#ff6f00', fontWeight: '600', cursor: 'pointer' }} 
                onClick={() => { setActiveTab('purohits'); setSelectedPurohit(null); }}
              >
                See all
              </span>
            </div>
            
            <div style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {purohits.slice(0, 2).map(p => (
                <div 
                  key={p.id} 
                  onClick={() => { setSelectedPurohit(p); }}
                  style={{ display: 'flex', gap: '12px', padding: '12px', backgroundColor: 'white', borderRadius: '16px', border: '1px solid #ebdcd0', cursor: 'pointer', transition: 'all 0.2s' }}
                >
                  <img src={p.avatar} alt={p.name} style={{ width: '60px', height: '60px', borderRadius: '12px', objectFit: 'cover' }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <h3 style={{ fontSize: '14px', color: '#2b2620' }}>{p.name}</h3>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '2px', fontSize: '11px', color: '#ff9100', fontWeight: 'bold' }}>
                        <Star size={12} fill="#ff9100" /> {p.rating}
                      </div>
                    </div>
                    <p style={{ margin: '2px 0', fontSize: '11px', color: '#70665c' }}>{p.experience} yrs • {p.education.split(',')[0]}</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginTop: '6px' }}>
                      {p.languages.slice(0, 3).map((l, i) => (
                        <span key={i} style={{ fontSize: '9px', backgroundColor: '#f5f5f5', padding: '2px 6px', borderRadius: '4px', color: '#70665c' }}>{l}</span>
                      ))}
                    </div>
                    <div style={{ marginTop: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '12px', fontWeight: '700', color: '#ff6f00' }}>₹{p.basePrice} <span style={{ fontSize: '9px', fontWeight: 'normal', color: '#70665c' }}>min charge</span></span>
                      <span style={{ fontSize: '10px', color: '#2e7d32', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '2px' }}>
                        <span style={{ width: '6px', height: '6px', backgroundColor: '#2e7d32', borderRadius: '50%' }}></span> Online
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'purohits' && !selectedPurohit && (
          <div className="animate-slide-up" style={{ padding: '16px' }}>
            <h2 style={{ fontSize: '18px', marginBottom: '12px' }}>Select a Pandit</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {purohits.map(p => (
                <div 
                  key={p.id} 
                  onClick={() => setSelectedPurohit(p)}
                  style={{ display: 'flex', gap: '12px', padding: '14px', backgroundColor: 'white', borderRadius: '16px', border: p.kycStatus === 'Verified' ? '1px solid #ebdcd0' : '1px dashed #c9b9ad', cursor: 'pointer', opacity: p.kycStatus === 'Verified' ? 1 : 0.7 }}
                >
                  <img src={p.avatar} alt={p.name} style={{ width: '64px', height: '64px', borderRadius: '12px', objectFit: 'cover' }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <h3 style={{ fontSize: '15px' }}>{p.name}</h3>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '2px', fontSize: '12px', color: '#ff9100', fontWeight: 'bold' }}>
                        <Star size={12} fill="#ff9100" /> {p.rating}
                      </div>
                    </div>
                    <p style={{ margin: '2px 0', fontSize: '11px', color: '#70665c' }}>{p.experience} yrs • {p.education}</p>
                    <p style={{ margin: '4px 0', fontSize: '11px', fontWeight: '600', color: '#ff6f00' }}>Guru Parampara: <span style={{ fontWeight: 'normal', color: '#2b2620' }}>{p.guruParampara}</span></p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '6px' }}>
                      <span style={{ fontSize: '13px', fontWeight: '700', color: '#ff6f00' }}>₹{p.basePrice}/day</span>
                      <span style={{ fontSize: '10px', color: p.kycStatus === 'Verified' ? '#2e7d32' : '#f57c00', fontWeight: '700' }}>
                        {p.kycStatus === 'Verified' ? '✓ Verified KYC' : 'Pending Verification'}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'purohits' && selectedPurohit && (
          <div className="animate-slide-up" style={{ backgroundColor: 'white', minHeight: '100%' }}>
            {/* Profile Detail */}
            <div style={{ position: 'relative', height: '140px', background: 'linear-gradient(135deg, #ffe082 0%, #ff8f00 100%)' }}>
              <button 
                onClick={() => setSelectedPurohit(null)} 
                style={{ position: 'absolute', top: '16px', left: '16px', width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.7)', border: 'none', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer' }}
              >
                ←
              </button>
            </div>
            
            <div style={{ padding: '16px', marginTop: '-50px', position: 'relative' }}>
              <img 
                src={selectedPurohit.avatar} 
                alt={selectedPurohit.name} 
                style={{ width: '90px', height: '90px', borderRadius: '50%', border: '4px solid white', objectFit: 'cover', boxShadow: 'var(--shadow-sm)' }} 
              />
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginTop: '8px' }}>
                <div>
                  <h2 style={{ fontSize: '20px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    {selectedPurohit.name} 
                    {selectedPurohit.kycStatus === 'Verified' && <ShieldCheck size={18} color="#2e7d32" />}
                  </h2>
                  <p style={{ fontSize: '12px', color: '#70665c', margin: '2px 0 0 0' }}>{selectedPurohit.education}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '18px', fontWeight: '800', color: '#ff6f00' }}>₹{selectedPurohit.basePrice}</div>
                  <div style={{ fontSize: '10px', color: '#70665c' }}>Per Day Dakshina</div>
                </div>
              </div>

              {/* Stats badges */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px', margin: '16px 0', borderTop: '1px solid #ebdcd0', borderBottom: '1px solid #ebdcd0', padding: '10px 0' }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '14px', fontWeight: 'bold', color: '#ff6f00' }}>{selectedPurohit.rating} ★</div>
                  <div style={{ fontSize: '9px', color: '#70665c' }}>{selectedPurohit.reviewsCount} Ratings</div>
                </div>
                <div style={{ textAlign: 'center', borderLeft: '1px solid #ebdcd0', borderRight: '1px solid #ebdcd0' }}>
                  <div style={{ fontSize: '14px', fontWeight: 'bold', color: '#ff6f00' }}>{selectedPurohit.experience} Yrs</div>
                  <div style={{ fontSize: '9px', color: '#70665c' }}>Experience</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '12px', fontWeight: 'bold', color: '#2e7d32' }}>{selectedPurohit.availability}</div>
                  <div style={{ fontSize: '9px', color: '#70665c' }}>Live Status</div>
                </div>
              </div>

              {/* Profile Details */}
              <h3 style={{ fontSize: '13px', textTransform: 'uppercase', color: '#70665c', letterSpacing: '1px', marginBottom: '6px' }}>Guru Parampara / Tradition</h3>
              <p style={{ fontSize: '13px', margin: '0 0 16px 0', color: '#2b2620' }}>{selectedPurohit.guruParampara}</p>

              <h3 style={{ fontSize: '13px', textTransform: 'uppercase', color: '#70665c', letterSpacing: '1px', marginBottom: '6px' }}>Temple Association</h3>
              <p style={{ fontSize: '13px', margin: '0 0 16px 0', color: '#2b2620' }}>{selectedPurohit.templeAssociation}</p>

              <h3 style={{ fontSize: '13px', textTransform: 'uppercase', color: '#70665c', letterSpacing: '1px', marginBottom: '8px' }}>Languages Spoken</h3>
              <div style={{ display: 'flex', gap: '6px', marginBottom: '20px' }}>
                {selectedPurohit.languages.map((l, i) => (
                  <span key={i} style={{ fontSize: '11px', backgroundColor: '#fdf8f4', border: '1px solid #ebdcd0', padding: '4px 10px', borderRadius: '8px' }}>{l}</span>
                ))}
              </div>

              {selectedPurohit.kycStatus === 'Verified' ? (
                <button 
                  onClick={() => setBookingModalOpen(true)}
                  className="btn-primary" 
                  style={{ width: '100%', padding: '14px' }}
                >
                  Book Consultation
                </button>
              ) : (
                <div style={{ backgroundColor: '#fff3e0', border: '1px solid #ffe082', padding: '12px', borderRadius: '12px', display: 'flex', gap: '10px', color: '#e65100' }}>
                  <AlertTriangle size={20} style={{ flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: '12px', fontWeight: 'bold' }}>Awaiting KYC Verification</div>
                    <div style={{ fontSize: '11px' }}>This Pandit is pending admin profile verification. You can book them once approved.</div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'stores' && (
          <div className="animate-slide-up" style={{ padding: '16px' }}>
            <h2 style={{ fontSize: '18px', marginBottom: '4px' }}>Zomato-style Pooja Stores</h2>
            <p style={{ fontSize: '12px', color: '#70665c', marginBottom: '16px' }}>Order complete samagri kits matching your ritual checklist.</p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {stores.map(s => (
                <div 
                  key={s.id}
                  style={{ 
                    display: 'flex', 
                    gap: '12px', 
                    padding: '12px', 
                    backgroundColor: 'white', 
                    borderRadius: '16px', 
                    border: s.isBoosted ? '2px solid #d4af37' : '1px solid #ebdcd0', 
                    position: 'relative'
                  }}
                >
                  {s.isBoosted && (
                    <span style={{ position: 'absolute', top: '-10px', right: '12px', backgroundColor: '#ffd54f', color: '#5d4037', fontSize: '9px', fontWeight: 'bold', padding: '2px 8px', borderRadius: '4px', border: '1px solid #d4af37' }}>
                      🔥 SPONSORED BOOST
                    </span>
                  )}
                  <img src={s.image} alt={s.name} style={{ width: '70px', height: '70px', borderRadius: '12px', objectFit: 'cover' }} />
                  <div style={{ flex: 1 }}>
                    <h3 style={{ fontSize: '14px', color: '#2b2620' }}>{s.name}</h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '11px', color: '#70665c', margin: '4px 0' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '2px', color: '#ff9100', fontWeight: 'bold' }}>
                        ★ {s.rating}
                      </span>
                      <span>•</span>
                      <span>{s.distance}</span>
                      <span>•</span>
                      <span>{s.deliveryTime}</span>
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginTop: '6px' }}>
                      {s.categories.map((c, i) => (
                        <span key={i} style={{ fontSize: '9px', backgroundColor: '#f5f5f5', padding: '2px 6px', borderRadius: '4px' }}>{c}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'bookings' && (
          <div className="animate-slide-up" style={{ padding: '16px' }}>
            <h2 style={{ fontSize: '18px', marginBottom: '12px' }}>Ritual Workspaces</h2>
            
            <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '12px', marginBottom: '16px' }}>
              {bookings.map(b => (
                <button
                  key={b.id}
                  onClick={() => setSelectedBookingId(b.id)}
                  style={{
                    flexShrink: 0,
                    padding: '8px 12px',
                    borderRadius: '12px',
                    border: activeBooking.id === b.id ? '2px solid #ff6f00' : '1px solid #ebdcd0',
                    backgroundColor: activeBooking.id === b.id ? '#fff3e0' : 'white',
                    color: activeBooking.id === b.id ? '#ff6f00' : '#2b2620',
                    fontWeight: 'bold',
                    fontSize: '12px',
                    cursor: 'pointer'
                  }}
                >
                  {b.ritualCategory.split(' ')[0]} ({b.id.substring(9)})
                </button>
              ))}
            </div>

            {/* Active Workspace Details */}
            <div style={{ backgroundColor: 'white', borderRadius: '20px', border: '1px solid #ebdcd0', padding: '16px', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid #ebdcd0', paddingBottom: '12px', marginBottom: '12px' }}>
                <div>
                  <span style={{ fontSize: '10px', color: '#70665c', fontWeight: 'bold' }}>BOOKING ID</span>
                  <div style={{ fontSize: '14px', fontWeight: '800' }}>{activeBooking.id}</div>
                  <div style={{ fontSize: '13px', fontWeight: '600', color: '#ff6f00', marginTop: '2px' }}>{activeBooking.ritualCategory}</div>
                </div>
                <span className={`pill ${
                  activeBooking.status === 'Advance Paid' ? 'pill-success' : 
                  activeBooking.status === 'Ritual Completed' ? 'pill-primary' :
                  activeBooking.status === 'Closed' ? 'pill-success' : 'pill-warning'
                }`}>
                  {activeBooking.status}
                </span>
              </div>

              {/* Timing & Priest */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', fontSize: '12px', backgroundColor: '#fffcf9', padding: '10px', borderRadius: '12px', marginBottom: '16px' }}>
                <div>
                  <span style={{ color: '#70665c', fontSize: '10px', fontWeight: 'bold', display: 'block' }}>SCHEDULE</span>
                  <strong>{activeBooking.date}</strong> ({activeBooking.durationDays} day{activeBooking.durationDays > 1 ? 's' : ''})
                  <div style={{ color: '#70665c', fontSize: '11px', marginTop: '2px' }}>{activeBooking.timeSlot}</div>
                </div>
                <div>
                  <span style={{ color: '#70665c', fontSize: '10px', fontWeight: 'bold', display: 'block' }}>PANDIT</span>
                  <strong>{getPurohitName(activeBooking.purohitId)}</strong>
                  <div style={{ color: '#2e7d32', fontSize: '11px', fontWeight: 'bold', marginTop: '2px' }}>
                    {activeBooking.swapRequest?.status === 'accepted' ? '🔄 Replacement Pandit' : '✓ Primary Pandit'}
                  </div>
                </div>
              </div>

              {/* Online Ritual Google Meet Link */}
              {activeBooking.status === 'Advance Paid' && (
                <div style={{ backgroundColor: '#e8f5e9', border: '1px solid #c8e6c9', padding: '12px', borderRadius: '12px', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Video size={20} color="#2e7d32" />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '12px', fontWeight: 'bold', color: '#1b5e20' }}>Google Meet Link Generated</div>
                    <a href="https://meet.google.com/abc-defg-hij" target="_blank" rel="noopener noreferrer" style={{ fontSize: '11px', color: '#2e7d32', textDecoration: 'underline' }}>meet.google.com/abc-defg-hij</a>
                  </div>
                </div>
              )}

              {/* Progress Steps Timeline */}
              <h3 style={{ fontSize: '12px', textTransform: 'uppercase', color: '#70665c', letterSpacing: '1px', marginBottom: '10px' }}>Ritual Progress Timeline</h3>
              <div className="timeline" style={{ marginBottom: '24px' }}>
                <div className={`timeline-item completed`}>
                  <div className="timeline-dot"></div>
                  <div className="timeline-content">
                    <div className="timeline-title">Booking Created</div>
                    <div className="timeline-time">Devotee booked a consultation</div>
                  </div>
                </div>

                <div className={`timeline-item ${activeBooking.status === 'Consultation Pending' ? 'active' : 'completed'}`}>
                  <div className="timeline-dot"></div>
                  <div className="timeline-content">
                    <div className="timeline-title">Consultation Call</div>
                    {activeBooking.status === 'Consultation Pending' ? (
                      <div className="timeline-time" style={{ color: '#ff6f00', fontWeight: 'bold' }}>Waiting for Pt. Anantha to confirm and set details...</div>
                    ) : (
                      <div className="timeline-time">Muhurtham & Nakshatra discussed. Checklist finalized.</div>
                    )}
                  </div>
                </div>

                <div className={`timeline-item ${activeBooking.status === 'Checklist Generated' ? 'active' : (activeBooking.status === 'Consultation Pending' ? '' : 'completed')}`}>
                  <div className="timeline-dot"></div>
                  <div className="timeline-content">
                    <div className="timeline-title">Pooja Materials Decision</div>
                    {activeBooking.status === 'Checklist Generated' && (
                      <div className="timeline-time" style={{ color: '#ff6f00', fontWeight: 'bold' }}>Quotations received! Please choose store and checkout below.</div>
                    )}
                    {activeBooking.status !== 'Consultation Pending' && activeBooking.status !== 'Checklist Generated' && (
                      <div className="timeline-time">Ordered samagri kit from {getStoreName(activeBooking.selectedStoreId)}</div>
                    )}
                  </div>
                </div>

                <div className={`timeline-item ${activeBooking.status === 'Advance Paid' ? 'active' : (['Booking Created', 'Consultation Pending', 'Checklist Generated'].includes(activeBooking.status) ? '' : 'completed')}`}>
                  <div className="timeline-dot"></div>
                  <div className="timeline-content">
                    <div className="timeline-title">Dakshina Escrow Secured</div>
                    {activeBooking.status === 'Advance Paid' && (
                      <div className="timeline-time" style={{ color: '#ff6f00', fontWeight: 'bold' }}>Funds held in secure escrow. Pandit packing and traveling.</div>
                    )}
                  </div>
                </div>

                <div className={`timeline-item ${activeBooking.status === 'Ritual Completed' ? 'active' : (['Ritual Completed', 'Settlement Released', 'Closed'].includes(activeBooking.status) ? 'completed' : '')}`}>
                  <div className="timeline-dot"></div>
                  <div className="timeline-content">
                    <div className="timeline-title">Ritual Conduction</div>
                    {activeBooking.status === 'Ritual Completed' && (
                      <div className="timeline-time" style={{ color: '#ff6f00', fontWeight: 'bold' }}>Ritual successfully conducted! Rate your experience.</div>
                    )}
                  </div>
                </div>
              </div>

              {/* POOJA MATERIALS DECISION ENGINE */}
              {activeBooking.status === 'Checklist Generated' && (
                <div style={{ borderTop: '1px solid #ebdcd0', paddingTop: '16px', marginTop: '16px' }}>
                  <h3 style={{ fontSize: '13px', color: '#ff6f00', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <ListChecks size={16} /> Pooja Material Decision Engine
                  </h3>
                  
                  <div style={{ fontSize: '12px', color: '#70665c', marginBottom: '12px' }}>
                    Your Pandit Pt. Anantha Sharma generated a checklist of {activeBooking.checklist.length} items. Compare vendor prices below:
                  </div>

                  <div className="comparison-grid" style={{ marginBottom: '16px' }}>
                    {Object.entries(activeBooking.quotations).map(([storeId, quote]) => (
                      <div 
                        key={storeId}
                        onClick={() => {
                          // select store
                          selectStoreAndPay(activeBooking.id, storeId);
                        }}
                        className="comparison-card"
                        style={{ border: '1px solid #ff6f00', backgroundColor: '#fffdf4' }}
                      >
                        <div className="comparison-header">{getStoreName(storeId)}</div>
                        <div className="comparison-price">₹{quote.price + quote.deliveryFee}</div>
                        <div style={{ fontSize: '9px', color: '#70665c', marginTop: '2px' }}>Deliv: ₹{quote.deliveryFee} • {quote.eta}</div>
                        <button style={{ marginTop: '8px', padding: '4px 8px', backgroundColor: '#ff6f00', border: 'none', borderRadius: '4px', color: 'white', fontSize: '9px', fontWeight: 'bold', cursor: 'pointer', width: '100%' }}>
                          Select & Pay
                        </button>
                      </div>
                    ))}
                  </div>

                  <div style={{ textAlign: 'center', fontSize: '11px', color: '#70665c' }}>
                    Or <span style={{ textDecoration: 'underline', cursor: 'pointer', fontWeight: 'bold' }} onClick={() => {
                      // Simulating self purchase
                      setBookings(prev => prev.map(b => b.id === activeBooking.id ? { ...b, status: 'Advance Paid', selectedStoreId: null } : b));
                    }}>Self Purchase</span> (just get checklist list)
                  </div>
                </div>
              )}

              {/* SECURE ESCROW DAKSHINA OVERLAY */}
              {activeBooking.status === 'Advance Paid' && (
                <div style={{ borderTop: '1px solid #ebdcd0', paddingTop: '16px', marginTop: '16px', backgroundColor: '#f1f8e9', padding: '12px', borderRadius: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#2e7d32', fontWeight: 'bold', fontSize: '12px', marginBottom: '8px' }}>
                    <ShieldCheck size={16} /> Escrow Funds Secured
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '11px', color: '#555' }}>
                    <div>Pandit Dakshina:</div>
                    <div style={{ textAlign: 'right', fontWeight: '600' }}>₹{activeBooking.paymentSplit.purohitDakshina}</div>
                    {activeBooking.selectedStoreId && (
                      <>
                        <div>Samagri & Materials:</div>
                        <div style={{ textAlign: 'right', fontWeight: '600' }}>₹{activeBooking.paymentSplit.storeMaterials}</div>
                      </>
                    )}
                    <div>Platform Fee & Taxes:</div>
                    <div style={{ textAlign: 'right', fontWeight: '600' }}>₹{activeBooking.paymentSplit.platformFee + activeBooking.paymentSplit.gst}</div>
                    <div style={{ borderTop: '1px solid #c8e6c9', paddingTop: '4px', fontWeight: 'bold', color: '#2b2620' }}>Grand Total Paid:</div>
                    <div style={{ borderTop: '1px solid #c8e6c9', paddingTop: '4px', textAlign: 'right', fontWeight: '800', color: '#ff6f00', fontSize: '13px' }}>₹{activeBooking.paymentSplit.total}</div>
                  </div>
                  <div style={{ fontSize: '9px', color: '#558b2f', marginTop: '8px', textAlign: 'center' }}>
                    Held in platform account. Released automatically on your ritual confirmation or pandit completion.
                  </div>
                </div>
              )}

              {/* RATING & REVIEWS AFTER RITUAL */}
              {activeBooking.status === 'Ritual Completed' && (
                <div style={{ borderTop: '1px solid #ebdcd0', paddingTop: '16px', marginTop: '16px', textAlign: 'center' }}>
                  <h3 style={{ fontSize: '13px', color: '#2e7d32', marginBottom: '8px' }}>Rate Your Ritual Experience</h3>
                  <p style={{ fontSize: '11px', color: '#70665c', marginBottom: '12px' }}>Your feedback ensures the quality of our Sanatana Dharma marketplace.</p>
                  
                  <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '12px' }}>
                    {[1, 2, 3, 4, 5].map(star => (
                      <span 
                        key={star} 
                        onClick={() => setRatingInput(p => ({ ...p, score: star }))}
                        style={{ fontSize: '24px', cursor: 'pointer', color: star <= ratingInput.score ? '#ff9100' : '#ddd' }}
                      >
                        ★
                      </span>
                    ))}
                  </div>

                  <input 
                    type="text" 
                    placeholder="Describe your experience (optional)..."
                    value={ratingInput.review}
                    onChange={e => setRatingInput(p => ({ ...p, review: e.target.value }))}
                    style={{ width: '100%', padding: '8px', borderRadius: '8px', border: '1px solid #ebdcd0', fontSize: '12px', marginBottom: '12px', outline: 'none' }}
                  />

                  <button 
                    onClick={() => {
                      updateBookingStatus(activeBooking.id, 'Closed');
                      alert('Feedback submitted. Escrow will settle.');
                    }}
                    className="btn-primary" 
                    style={{ width: '100%', padding: '10px' }}
                  >
                    Submit & Close Booking
                  </button>
                </div>
              )}

              {activeBooking.status === 'Closed' && (
                <div style={{ borderTop: '1px solid #ebdcd0', paddingTop: '16px', marginTop: '16px', textAlign: 'center', color: '#2e7d32' }}>
                  <CheckCircle size={32} style={{ margin: '0 auto 8px auto' }} />
                  <div style={{ fontSize: '13px', fontWeight: 'bold' }}>Booking Closed & Settled</div>
                  <div style={{ fontSize: '11px', color: '#70665c' }}>Thank you for using GuruPadukam! Funds have been released to the pandit and store.</div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Booking Form Modal */}
      {bookingModalOpen && selectedPurohit && (
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1000, display: 'flex', alignItems: 'flex-end' }}>
          <form onSubmit={handleBookConsultation} style={{ width: '100%', backgroundColor: 'white', borderTopLeftRadius: '24px', borderTopRightRadius: '24px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px', animation: 'slideUp 0.3s ease-out' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontSize: '16px' }}>Book Consultation</h3>
              <button type="button" onClick={() => setBookingModalOpen(false)} style={{ background: 'none', border: 'none', fontSize: '18px', fontWeight: 'bold', cursor: 'pointer' }}>×</button>
            </div>
            
            <div style={{ fontSize: '12px', color: '#70665c' }}>
              Select parameters to schedule a discussion with <strong>{selectedPurohit.name}</strong>.
            </div>

            <div>
              <label style={{ fontSize: '11px', fontWeight: 'bold', color: '#70665c', display: 'block', marginBottom: '4px' }}>RITUAL CATEGORY</label>
              <select 
                value={bookingForm.category}
                onChange={e => setBookingForm(p => ({ ...p, category: e.target.value }))}
                style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ebdcd0', fontSize: '13px', outline: 'none' }}
              >
                {categories.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
              </select>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <div>
                <label style={{ fontSize: '11px', fontWeight: 'bold', color: '#70665c', display: 'block', marginBottom: '4px' }}>DATE</label>
                <input 
                  type="date" 
                  value={bookingForm.date}
                  onChange={e => setBookingForm(p => ({ ...p, date: e.target.value }))}
                  style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ebdcd0', fontSize: '13px', outline: 'none' }} 
                />
              </div>
              <div>
                <label style={{ fontSize: '11px', fontWeight: 'bold', color: '#70665c', display: 'block', marginBottom: '4px' }}>TIMING (MUHURTHAM)</label>
                <select 
                  value={bookingForm.timeSlot}
                  onChange={e => setBookingForm(p => ({ ...p, timeSlot: e.target.value }))}
                  style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ebdcd0', fontSize: '13px', outline: 'none' }}
                >
                  <option value="06:00 AM">06:00 AM (Pratah Kaal)</option>
                  <option value="08:30 AM">08:30 AM (Shubh Muhurtham)</option>
                  <option value="11:30 AM">11:30 AM (Madhyahna)</option>
                  <option value="05:30 PM">05:30 PM (Sayankal)</option>
                </select>
              </div>
            </div>

            <div>
              <label style={{ fontSize: '11px', fontWeight: 'bold', color: '#70665c', display: 'block', marginBottom: '4px' }}>DURATION (DAYS)</label>
              <input 
                type="number" 
                min="1" 
                max="9" 
                value={bookingForm.durationDays}
                onChange={e => setBookingForm(p => ({ ...p, durationDays: parseInt(e.target.value) || 1 }))}
                style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ebdcd0', fontSize: '13px', outline: 'none' }} 
              />
              <span style={{ fontSize: '10px', color: '#70665c', marginTop: '2px', display: 'block' }}>Supports multi-day (e.g. 9 days for Navaratri chanting)</span>
            </div>

            <div>
              <label style={{ fontSize: '11px', fontWeight: 'bold', color: '#70665c', display: 'block', marginBottom: '4px' }}>SPECIAL NOTES / GOTRA</label>
              <input 
                type="text" 
                placeholder="Mention Gotra, Nakshatras or requirements..." 
                value={bookingForm.note}
                onChange={e => setBookingForm(p => ({ ...p, note: e.target.value }))}
                style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ebdcd0', fontSize: '13px', outline: 'none' }} 
              />
            </div>

            <button type="submit" className="btn-primary" style={{ padding: '12px' }}>
              Confirm Consultation
            </button>
          </form>
        </div>
      )}

      {/* Notifications Modal */}
      {notificationsModalOpen && (
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1000, display: 'flex', alignItems: 'flex-end' }}>
          <div className="animate-slide-up" style={{ width: '100%', backgroundColor: 'white', borderTopLeftRadius: '24px', borderTopRightRadius: '24px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px', maxHeight: '80%', overflowY: 'auto', border: '1px solid #ebdcd0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontSize: '15px', display: 'flex', alignItems: 'center', gap: '6px', color: '#ff6f00', fontWeight: 'bold' }}>
                🔔 Notifications
              </h3>
              <button type="button" onClick={() => setNotificationsModalOpen(false)} style={{ background: 'none', border: 'none', fontSize: '18px', fontWeight: 'bold', cursor: 'pointer' }}>×</button>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '4px' }}>
              {devoteeNotifications.length === 0 ? (
                <div style={{ textAlign: 'center', color: '#70665c', padding: '24px 0', fontSize: '12px' }}>
                  No new notifications.
                </div>
              ) : (
                devoteeNotifications.map(n => (
                  <div key={n.id} style={{ display: 'flex', gap: '8px', padding: '12px', backgroundColor: '#fcfbf9', border: '1px solid #ebdcd0', borderRadius: '12px', fontSize: '12px', alignItems: 'flex-start' }}>
                    <div style={{ fontSize: '12px' }}>✨</div>
                    <div style={{ flex: 1, color: '#2b2620', lineHeight: '1.4', textAlign: 'left' }}>{n.message}</div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Profile Modal */}
      {profileModalOpen && (
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1000, display: 'flex', alignItems: 'flex-end' }}>
          <div className="animate-slide-up" style={{ width: '100%', backgroundColor: 'white', borderTopLeftRadius: '24px', borderTopRightRadius: '24px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px', border: '1px solid #ebdcd0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontSize: '15px', color: '#2b2620', fontWeight: 'bold' }}>User Profile</h3>
              <button type="button" onClick={() => setProfileModalOpen(false)} style={{ background: 'none', border: 'none', fontSize: '18px', fontWeight: 'bold', cursor: 'pointer' }}>×</button>
            </div>
            
            {/* Avatar & User Details */}
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center', backgroundColor: '#fdfbf9', padding: '14px', borderRadius: '16px', border: '1px solid #ebdcd0' }}>
              <div style={{ width: '44px', height: '44px', borderRadius: '50%', backgroundColor: '#ffe0b2', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: '#e65100', fontSize: '16px' }}>
                RK
              </div>
              <div style={{ textAlign: 'left' }}>
                <strong style={{ fontSize: '14px', color: '#2b2620', display: 'block' }}>Ramesh Kumar</strong>
                <span style={{ fontSize: '11px', color: '#70665c' }}>+91 98450 12345</span>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <button 
                type="button"
                onClick={() => {
                  setProfileModalOpen(false);
                  setActiveRole('purohit');
                }}
                style={{ width: '100%', padding: '12px', backgroundColor: '#fcfcfc', border: '1px solid #ebdcd0', borderRadius: '12px', fontSize: '12px', fontWeight: 'bold', color: '#2b2620', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', outline: 'none' }}
              >
                <span>🧔 Switch to Pandit Mode</span>
                <span style={{ color: '#ff6f00', fontWeight: 'bold' }}>→</span>
              </button>

              <button 
                type="button"
                onClick={() => {
                  setProfileModalOpen(false);
                  setOnboardingStep('splash');
                  setHasLoggedIn(false);
                }}
                style={{ width: '100%', padding: '12px', backgroundColor: '#fff5f5', border: '1px solid #ffebee', borderRadius: '12px', fontSize: '12px', fontWeight: 'bold', color: '#c62828', cursor: 'pointer', outline: 'none', textAlign: 'left' }}
              >
                🚪 Log Out
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Persistent Bottom Tab Bar */}
      {onboardingStep === 'app' && (
        <div className="bottom-nav">
          <div className={`bottom-tab ${activeTab === 'home' ? 'active' : ''}`} onClick={() => { setActiveTab('home'); setSelectedPurohit(null); }}>
            <span className="bottom-tab-icon" style={{ fontSize: '20px' }}>🏡</span>
            <span>Home</span>
          </div>
          <div className={`bottom-tab ${activeTab === 'purohits' ? 'active' : ''}`} onClick={() => { setActiveTab('purohits'); setSelectedPurohit(null); }}>
            <span className="bottom-tab-icon" style={{ fontSize: '20px' }}>🧔</span>
            <span>Pandits</span>
          </div>
          <div className={`bottom-tab ${activeTab === 'stores' ? 'active' : ''}`} onClick={() => { setActiveTab('stores'); setSelectedPurohit(null); }}>
            <span className="bottom-tab-icon" style={{ fontSize: '20px' }}>🛒</span>
            <span>Stores</span>
          </div>
          <div className={`bottom-tab ${activeTab === 'bookings' ? 'active' : ''}`} onClick={() => { setActiveTab('bookings'); setSelectedPurohit(null); }}>
            <span className="bottom-tab-icon" style={{ fontSize: '20px' }}>📅</span>
            <span>Bookings</span>
          </div>
        </div>
      )}
    </div>
  );
}
