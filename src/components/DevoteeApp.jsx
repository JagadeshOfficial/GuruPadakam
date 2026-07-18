import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Search, Calendar, Clock, MapPin, Star, User, BookOpen, 
  ShoppingBag, ChevronRight, Phone, ShieldCheck, CreditCard, 
  Sparkles, ListChecks, CheckCircle, ArrowRight, Share2, HelpCircle,
  AlertTriangle, Video, Send, MessageSquare, Plus, Minus, Trash, Check, X
} from 'lucide-react';

export default function DevoteeApp() {
  const {
    currentLanguage, setCurrentLanguage,
    selectedLocation, setSelectedLocation,
    onboardingStep, setOnboardingStep,
    purohits, setPurohits, stores, categories, highlights, bookings, setBookings,
    bookConsultation, selectStoreAndPay, updateBookingStatus,
    setActiveRole, notifications, isDesktop, isTablet, isMobile, deviceType,
    tickets, createSupportTicket, respondToTicket, closeTicket, toggleChecklistItem
  } = useApp();

  const [activeTab, setActiveTab] = useState('home'); // home, purohits, stores, bookings
  const [homeSubScreen, setHomeSubScreen] = useState('main'); // main, darshan, track, video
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

  // Store Cart State
  const [cartItems, setCartItems] = useState([]);
  const [selectedStoreCartId, setSelectedStoreCartId] = useState(null);

  // GuruAI Chat State
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState([
    { sender: 'bot', text: 'Namaste! I am GuruAI, your spiritual support assistant. How can I help you today?', timestamp: 'Just now' }
  ]);
  const [chatTicketCreated, setChatTicketCreated] = useState(null);
  const [userMsgTurns, setUserMsgTurns] = useState(0);

  useEffect(() => {
    if (otpCooldown === 0) return;
    const timer = setInterval(() => {
      setOtpCooldown(c => c - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [otpCooldown]);

  const devoteeNotifications = notifications.filter(n => n.targetRole === 'devotee');

  const activeBooking = bookings.find(b => b.id === selectedBookingId) || bookings[0];

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    if (!selectedPurohit) return;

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
    alert(`Puja Booking request ${bId} created successfully! Moving to awaiting confirmations.`);
  };

  const handleCartAdd = (item, storeId) => {
    if (selectedStoreCartId && selectedStoreCartId !== storeId) {
      if (!window.confirm('Adding items from a new store will clear your current cart. Proceed?')) return;
      setCartItems([{ ...item, qty: 1 }]);
      setSelectedStoreCartId(storeId);
    } else {
      setSelectedStoreCartId(storeId);
      const existing = cartItems.find(c => c.id === item.id);
      if (existing) {
        setCartItems(cartItems.map(c => c.id === item.id ? { ...c, qty: c.qty + 1 } : c));
      } else {
        setCartItems([...cartItems, { ...item, qty: 1 }]);
      }
    }
  };

  const handleChatSubmit = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = chatInput;
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setChatMessages(prev => [...prev, { sender: 'user', text: userMsg, timestamp }]);
    setChatInput('');

    const nextTurns = userMsgTurns + 1;
    setUserMsgTurns(nextTurns);

    setTimeout(() => {
      let reply = "";
      const lower = userMsg.toLowerCase();

      if (lower.includes('emergency') || lower.includes('failed') || lower.includes('cancel') || nextTurns >= 3) {
        let category = 'Booking & coordination';
        if (lower.includes('payment') || lower.includes('refund')) category = 'Payment & refund';
        const priority = (lower.includes('emergency') || lower.includes('cancel')) ? 'High' : 'Normal';
        
        const tId = createSupportTicket(category, priority, userMsg);
        setChatTicketCreated(tId);
        reply = `⚠️ GuruAI HelpDesk Ticket **${tId}** has been raised under **${category}** (${priority} Priority). Our super-admin will contact you shortly.`;
      } else {
        reply = "I am checking your active booking timeline. If you require direct coordinator help, please type 'emergency support'.";
      }

      setChatMessages(prev => [...prev, { sender: 'bot', text: reply, timestamp }]);
    }, 1000);
  };

  // ONBOARDING
  if (onboardingStep === 'splash') {
    return (
      <div className="splash-bg animate-slide-up" style={{ padding: '40px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '400px' }}>
        <div className="splash-logo" style={{ fontSize: '48px', marginBottom: '20px' }}>🔱</div>
        <h1 style={{ fontSize: '24px', color: '#ffb300', marginBottom: '8px' }}>॥ स्वागतम् ॥</h1>
        <h2 style={{ fontSize: '18px', fontWeight: 'bold', color: 'white', marginBottom: '16px' }}>Welcome to GuruPadukam</h2>
        <p style={{ color: '#ebdcd0', fontSize: '12px', textAlign: 'center', maxWidth: '300px', marginBottom: '32px' }}>
          Verified Vedic Pandits • Genuine Pooja Stores • Live Darshan Feed
        </p>
        <button className="btn-primary" onClick={() => setOnboardingStep('language')}>
          Get Started <ArrowRight size={16} />
        </button>
      </div>
    );
  }

  if (onboardingStep === 'language') {
    return (
      <div className="splash-bg animate-slide-up" style={{ padding: '24px', color: 'white', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <h2 style={{ fontSize: '20px', color: '#ffb300', marginBottom: '8px' }}>Select Language</h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', width: '100%', maxWidth: '400px', marginBottom: '24px' }}>
          {['English', 'हिन्दी', 'తెలుగు', 'ಕನ್ನಡ', 'தமிழ்', 'മലയാളം'].map(lang => (
            <button
              key={lang}
              onClick={() => setCurrentLanguage(lang)}
              style={{
                padding: '12px',
                borderRadius: '10px',
                border: currentLanguage === lang ? '2px solid #ff6f00' : '1px solid rgba(255,255,255,0.2)',
                backgroundColor: currentLanguage === lang ? '#ff6f00' : 'rgba(255,255,255,0.05)',
                color: 'white',
                fontWeight: 'bold',
                cursor: 'pointer'
              }}
            >
              {lang}
            </button>
          ))}
        </div>
        <button className="btn-primary" onClick={() => setOnboardingStep('auth')}>
          Continue <ArrowRight size={16} />
        </button>
      </div>
    );
  }

  if (onboardingStep === 'auth') {
    return (
      <div className="splash-bg animate-slide-up" style={{ padding: '24px', color: 'white', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <h2 style={{ fontSize: '20px', color: '#ffb300', marginBottom: '16px' }}>Verification</h2>
        <div style={{ width: '100%', maxWidth: '360px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <input type="tel" placeholder="Enter Mobile Number" defaultValue="+91 98450 12345" style={{ padding: '12px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.2)', backgroundColor: 'rgba(0,0,0,0.2)', color: 'white', outline: 'none' }} />
          <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
            {[4, 8, 2, 1, '', ''].map((n, idx) => (
              <input key={idx} type="text" readOnly value={n} style={{ width: '40px', height: '40px', textAlign: 'center', fontSize: '16px', fontWeight: 'bold', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.2)', backgroundColor: 'rgba(255,255,255,0.1)', color: 'white' }} />
            ))}
          </div>
          <button className="btn-primary" onClick={() => setOnboardingStep('app')}>
            Verify & Proceed <ArrowRight size={16} />
          </button>
        </div>
      </div>
    );
  }

  // DESKTOP LAYOUT (WEB)
  const renderDesktop = () => {
    return (
      <div style={{ display: 'flex', minHeight: '85vh', backgroundColor: '#faf6f0', color: '#2b2620', fontFamily: 'var(--font-body)', position: 'relative' }}>
        
        {/* Navigation Sidebar */}
        <div style={{ width: '250px', backgroundColor: '#1e140f', color: 'white', padding: '24px 16px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
            <span style={{ fontSize: '28px' }}>🔱</span>
            <div>
              <h2 style={{ fontSize: '15px', color: '#ffd54f' }}>Devotee App</h2>
              <span style={{ fontSize: '9px', color: '#ebdcd0', opacity: 0.7 }}>{selectedLocation}</span>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', flex: 1 }}>
            {[
              { id: 'home', label: '🏠 Spiritual Home' },
              { id: 'purohits', label: '🔱 Book Purohit' },
              { id: 'stores', label: '🛒 Pooja Stores' },
              { id: 'bookings', label: '📅 My Bookings' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: '12px 16px',
                  borderRadius: '10px',
                  border: 'none',
                  backgroundColor: activeTab === tab.id ? '#ff6f00' : 'transparent',
                  color: 'white',
                  fontWeight: 'bold',
                  fontSize: '13px',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'background 0.2s'
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* User profile segment */}
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '16px', display: 'flex', gap: '10px', alignItems: 'center' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#ff6f00', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>R</div>
            <div>
              <strong style={{ fontSize: '12px', display: 'block' }}>Ramesh Kumar</strong>
              <span style={{ fontSize: '10px', color: '#c9b9ad' }}>Yajamana Profile</span>
            </div>
          </div>
        </div>

        {/* Center/Right Content Workspace */}
        <div style={{ flex: 1, padding: '24px', overflowY: 'auto' }}>
          
          {activeTab === 'home' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {/* Festival Banner Carousel */}
              <div style={{ background: 'linear-gradient(135deg, #1e140f 0%, #3e0c05 100%)', borderRadius: '20px', padding: '30px', color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <span style={{ fontSize: '10px', color: '#ffb300', fontWeight: 'bold', tracking: '1px' }}>FESTIVAL HIGHLIGHT</span>
                  <h2 style={{ fontSize: '26px', fontFamily: 'var(--font-display)', margin: '8px 0' }}>Ganesh Chaturthi Pooja</h2>
                  <p style={{ fontSize: '12px', color: '#c9b9ad', maxWidth: '400px' }}>Book complete ritual set with certified pandit and all raw ingredients delivered directly from verified temples.</p>
                  <button onClick={() => setActiveTab('purohits')} className="btn-primary" style={{ marginTop: '16px', fontSize: '12px' }}>Book Now</button>
                </div>
                <span style={{ fontSize: '72px' }}>🌺</span>
              </div>

              {/* Multi-column grid */}
              <div style={{ display: 'grid', gridTemplateColumns: '2.2fr 1fr', gap: '24px' }}>
                
                {/* Left column: Categories & Purohits */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <h3 style={{ fontSize: '15px', fontWeight: 'bold', borderBottom: '1.5px solid #ebdcd0', paddingBottom: '6px' }}>Select Ritual Category</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
                    {categories.map(cat => (
                      <div 
                        key={cat.id} 
                        onClick={() => {
                          setBookingForm({ ...bookingForm, category: cat.name });
                          setActiveTab('purohits');
                        }}
                        style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '14px', borderRadius: '16px', cursor: 'pointer', textAlign: 'center' }}
                      >
                        <span style={{ fontSize: '28px', display: 'block', marginBottom: '8px' }}>{cat.icon}</span>
                        <strong style={{ fontSize: '12px', display: 'block' }}>{cat.name}</strong>
                      </div>
                    ))}
                  </div>

                  <h3 style={{ fontSize: '15px', fontWeight: 'bold', borderBottom: '1.5px solid #ebdcd0', paddingBottom: '6px', marginTop: '10px' }}>Verified Pandits Nearby</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {purohits.map(p => (
                      <div key={p.id} style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '16px', padding: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ display: 'flex', gap: '14px' }}>
                          <img src={p.avatar} alt="" style={{ width: '48px', height: '48px', borderRadius: '50%' }} />
                          <div>
                            <strong style={{ fontSize: '14px', display: 'block' }}>{p.name}</strong>
                            <span style={{ fontSize: '11px', color: '#70665c' }}>{p.experience} yrs exp • {p.guruParampara}</span>
                            <div style={{ display: 'flex', gap: '6px', marginTop: '6px' }}>
                              {p.languages.map(l => <span key={l} style={{ fontSize: '9px', backgroundColor: '#f5f5f5', padding: '2px 6px', borderRadius: '4px' }}>{l}</span>)}
                            </div>
                          </div>
                        </div>
                        <button 
                          onClick={() => { setSelectedPurohit(p); setBookingModalOpen(true); }}
                          className="btn-primary" 
                          style={{ padding: '8px 16px', fontSize: '12px' }}
                        >
                          Book Consultation
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right column: Highlights and Active Booking Tracking */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '16px', borderRadius: '16px' }}>
                    <h3 style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '10px' }}>Your Active Rituals</h3>
                    {bookings.map(b => (
                      <div key={b.id} onClick={() => { setSelectedBookingId(b.id); setActiveTab('bookings'); }} style={{ border: '1px solid #ffcc80', backgroundColor: '#fffcf9', borderRadius: '12px', padding: '12px', cursor: 'pointer', marginBottom: '8px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px' }}>
                          <strong>{b.ritualCategory}</strong>
                          <span className="pill pill-warning" style={{ fontSize: '9px' }}>{b.status}</span>
                        </div>
                        <span style={{ display: 'block', fontSize: '10px', color: '#70665c', marginTop: '4px' }}>Date: {b.date} • {b.timeSlot}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          )}

          {activeTab === 'purohits' && (
            <div>
              <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '16px', borderBottom: '1.5px solid #ebdcd0', paddingBottom: '6px' }}>Purohit Directory</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
                {purohits.map(p => (
                  <div key={p.id} style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '16px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
                      <img src={p.avatar} alt="" style={{ width: '56px', height: '56px', borderRadius: '50%' }} />
                      <div>
                        <strong style={{ fontSize: '15px' }}>{p.name}</strong>
                        <span style={{ fontSize: '11px', color: '#70665c', display: 'block' }}>{p.education}</span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', marginTop: '4px', fontSize: '12px', color: '#ff8f00', fontWeight: 'bold' }}>
                          ★ {p.rating} ({p.reviewsCount} reviews)
                        </div>
                      </div>
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', fontSize: '10px' }}>
                      {p.expertise.map(e => <span key={e} style={{ backgroundColor: '#fff3e0', color: '#e65100', padding: '2px 8px', borderRadius: '6px', fontWeight: 'bold' }}>{e}</span>)}
                    </div>
                    <button 
                      onClick={() => { setSelectedPurohit(p); setBookingModalOpen(true); }}
                      className="btn-primary" 
                      style={{ padding: '10px', fontSize: '12px', width: '100%', marginTop: '10px' }}
                    >
                      Book Consultation Call
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'stores' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '24px' }}>
              <div>
                <h2 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '16px', borderBottom: '1.5px solid #ebdcd0', paddingBottom: '6px' }}>Temple Pooja Stores</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
                  {stores.map(st => (
                    <div key={st.id} style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '16px', padding: '16px' }}>
                      <div style={{ display: 'flex', justify: 'space-between', alignItems: 'flex-start' }}>
                        <strong style={{ fontSize: '13px' }}>{st.name}</strong>
                        <span style={{ fontSize: '11px', color: '#2e7d32' }}>{st.distance}</span>
                      </div>
                      <p style={{ fontSize: '11px', color: '#70665c', margin: '4px 0 12px 0' }}>Delivers in {st.deliveryTime}</p>
                      
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {[
                          { id: 1, name: 'Panchapatra & Uddharini (Brass)', price: 490 },
                          { id: 2, name: 'Premium Ghee (Gau Ghee) 250g', price: 240 }
                        ].map(item => (
                          <div key={item.id} style={{ display: 'flex', justify: 'space-between', alignItems: 'center', fontSize: '11px', borderBottom: '1px solid #eee', paddingBottom: '4px' }}>
                            <span>{item.name}</span>
                            <button onClick={() => handleCartAdd(item, st.id)} style={{ padding: '2px 8px', backgroundColor: '#fff3e0', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', color: '#ff6f00' }}>
                              + ₹{item.price}
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sidebar Cart */}
              <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '16px', padding: '16px' }}>
                <h3 style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '12px' }}>Shopping Cart</h3>
                {cartItems.length === 0 ? (
                  <p style={{ fontSize: '11px', color: '#70665c', textAlign: 'center', padding: '20px' }}>Your cart is empty.</p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {cartItems.map(item => (
                      <div key={item.id} style={{ display: 'flex', justify: 'space-between', fontSize: '11px' }}>
                        <span>{item.name} x {item.qty}</span>
                        <strong>₹{item.price * item.qty}</strong>
                      </div>
                    ))}
                    <button onClick={() => { alert('Order placed!'); setCartItems([]); }} className="btn-primary" style={{ width: '100%', fontSize: '12px', marginTop: '10px' }}>Proceed to Checkout</button>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'bookings' && activeBooking && (
            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '24px' }}>
              {/* Left Side: Booking & Escrow Details */}
              <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '16px', padding: '20px' }}>
                <div style={{ display: 'flex', justify: 'space-between', alignItems: 'center', borderBottom: '1px solid #ebdcd0', paddingBottom: '10px', marginBottom: '14px' }}>
                  <div>
                    <span style={{ fontSize: '10px', color: '#70665c' }}>BOOKING ID</span>
                    <h3 style={{ fontSize: '16px', fontWeight: 'bold' }}>{activeBooking.id}</h3>
                  </div>
                  <span className="pill pill-warning">{activeBooking.status}</span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div>
                    <strong style={{ fontSize: '13px' }}>{activeBooking.ritualCategory}</strong>
                    <div style={{ fontSize: '11px', color: '#70665c' }}>Date: {activeBooking.date} • Muhurtham: {activeBooking.timeSlot}</div>
                  </div>

                  {activeBooking.status === 'Requested' && (
                    <div style={{ backgroundColor: '#fffde7', border: '1px solid #fff59d', borderRadius: '12px', padding: '14px', fontSize: '12px' }}>
                      <strong>⏳ Waiting for Pandit to open request...</strong>
                      <p style={{ margin: '4px 0 0 0', color: '#5d4037' }}> Pt. Anantha Sharma will receive a notification and open this booking to review details.</p>
                    </div>
                  )}

                  {activeBooking.status === 'Under review' && (
                    <div style={{ backgroundColor: '#ffe0b2', border: '1px solid #ffcc80', borderRadius: '12px', padding: '14px', fontSize: '12px' }}>
                      <strong>📞 Phone Consultation in Progress</strong>
                      <p style={{ margin: '4px 0 10px 0', color: '#e65100' }}>Pandit is reviewing materials. Awaiting Dakshina price finalization on call.</p>
                      <button onClick={() => alert('Dialing Pt. Anantha Sharma...')} className="btn-primary" style={{ padding: '8px 16px', fontSize: '11px' }}>Call Pt. Anantha Sharma</button>
                    </div>
                  )}

                  {activeBooking.status === 'Confirmed' && (
                    <div style={{ border: '1px solid #c8e6c9', backgroundColor: '#e8f5e9', borderRadius: '12px', padding: '14px' }}>
                      <strong style={{ fontSize: '12px', color: '#2e7d32' }}>✓ Dakshina Agreed & Escrow Cleared</strong>
                      <p style={{ fontSize: '11px', margin: '4px 0 0 0' }}>Dakshina is held safely in escrow. Releases automatically post ritual completion.</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Right Side: Timeline Logs */}
              <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '16px', padding: '20px' }}>
                <h3 style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '14px' }}>Jira-Style Audit Logs</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {activeBooking.audit_log?.map((log, idx) => (
                    <div key={idx} style={{ display: 'flex', gap: '10px', fontSize: '11px' }}>
                      <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#ff6f00', marginTop: '4px' }}></div>
                      <div>
                        <strong>{log.action}</strong> by {log.actor}
                        <span style={{ display: 'block', color: '#70665c', fontSize: '10px' }}>{log.timestamp} • {log.note}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Floating GuruAI Widget */}
        <button className="guruai-launcher-btn" onClick={() => setChatOpen(!chatOpen)}>💬</button>
        
        {chatOpen && (
          <div className="guruai-docked-widget">
            <div className="guruai-docked-header">
              <strong>GuruAI Spiritual Support</strong>
              <button onClick={() => setChatOpen(false)} style={{ background: 'none', border: 'none', color: 'white', fontSize: '18px', cursor: 'pointer' }}>×</button>
            </div>
            <div className="guruai-docked-body">
              {chatMessages.map((msg, idx) => (
                <div 
                  key={idx} 
                  style={{ 
                    alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                    backgroundColor: msg.sender === 'user' ? '#ff6f00' : 'white',
                    color: msg.sender === 'user' ? 'white' : '#2b2620',
                    border: msg.sender === 'bot' ? '1px solid #ebdcd0' : 'none',
                    padding: '8px 12px',
                    borderRadius: '12px',
                    fontSize: '11px',
                    maxWidth: '80%'
                  }}
                >
                  {msg.text}
                </div>
              ))}
              {chatTicketCreated && (
                <div style={{ alignSelf: 'center', backgroundColor: '#ffebee', border: '1px solid #ffcdd2', padding: '8px', borderRadius: '8px', fontSize: '10px', color: '#c62828' }}>
                  🎫 Support Ticket {chatTicketCreated} Raised.
                </div>
              )}
            </div>
            <form onSubmit={handleChatSubmit} className="guruai-docked-footer" style={{ display: 'flex', gap: '6px' }}>
              <input 
                type="text" 
                value={chatInput}
                onChange={e => setChatInput(e.target.value)}
                placeholder="Ask coordinates/emergency support..."
                style={{ flex: 1, padding: '8px', borderRadius: '8px', border: '1px solid #ebdcd0', fontSize: '11px', outline: 'none' }}
              />
              <button type="submit" className="btn-primary" style={{ padding: '8px 12px', fontSize: '11px' }}>Send</button>
            </form>
          </div>
        )}
      </div>
    );
  };

  // TABLET LAYOUT (TAB)
  const renderTablet = () => {
    return (
      <div style={{ display: 'flex', minHeight: '80vh', backgroundColor: '#faf6f0', color: '#2b2620', fontFamily: 'var(--font-body)' }}>
        
        {/* Compact Sidebar */}
        <div style={{ width: '80px', backgroundColor: '#1e140f', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px', padding: '20px 0' }}>
          <span style={{ fontSize: '32px' }}>🔱</span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', flex: 1 }}>
            {[
              { id: 'home', label: '🏠' },
              { id: 'purohits', label: '🔱' },
              { id: 'stores', label: '🛒' },
              { id: 'bookings', label: '📅' }
            ].map(tab => (
              <button 
                key={tab.id} 
                onClick={() => setActiveTab(tab.id)} 
                style={{ 
                  width: '44px', 
                  height: '44px', 
                  borderRadius: '10px', 
                  border: 'none', 
                  backgroundColor: activeTab === tab.id ? '#ff6f00' : 'transparent',
                  color: 'white',
                  fontSize: '18px',
                  cursor: 'pointer' 
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content Pane */}
        <div style={{ flex: 1, padding: '16px', overflowY: 'auto' }}>
          {activeTab === 'home' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '16px', padding: '16px' }}>
                <h3 style={{ fontSize: '14px', fontWeight: 'bold' }}>Near You: {selectedLocation}</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px', marginTop: '10px' }}>
                  {categories.map(c => (
                    <div key={c.id} style={{ border: '1px solid #ebdcd0', padding: '10px', borderRadius: '12px', textAlign: 'center' }}>
                      <span style={{ fontSize: '20px' }}>{c.icon}</span>
                      <span style={{ display: 'block', fontSize: '10px', fontWeight: 'bold' }}>{c.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'purohits' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {purohits.map(p => (
                <div key={p.id} style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '12px', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <strong>{p.name}</strong>
                    <span style={{ display: 'block', fontSize: '11px', color: '#70665c' }}>{p.education}</span>
                  </div>
                  <button onClick={() => { setSelectedPurohit(p); setBookingModalOpen(true); }} className="btn-primary" style={{ padding: '6px 12px', fontSize: '11px' }}>Book</button>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'stores' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {stores.map(s => (
                <div key={s.id} style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '12px', borderRadius: '12px' }}>
                  <strong>{s.name}</strong>
                  <span style={{ display: 'block', fontSize: '11px', color: '#70665c' }}>Distance: {s.distance}</span>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'bookings' && activeBooking && (
            <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '16px', borderRadius: '12px' }}>
              <strong>{activeBooking.ritualCategory}</strong>
              <span style={{ display: 'block', fontSize: '11px', color: '#70665c', margin: '4px 0' }}>Status: {activeBooking.status}</span>
            </div>
          )}
        </div>
      </div>
    );
  };

  // MOBILE PWA LAYOUT (BOTTOM NAV BASED)
  const renderMobile = () => {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%', position: 'relative' }}>
        {/* Header */}
        <div style={{ backgroundColor: 'white', padding: '12px 16px 8px 16px', borderBottom: '1px solid #ebdcd0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '20px' }}>🔱</span>
            <span style={{ fontSize: '13px', fontWeight: 'bold', color: '#ff6f00' }}>GuruPadukam</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span onClick={() => setNotificationsModalOpen(true)} style={{ fontSize: '16px', cursor: 'pointer' }}>🔔</span>
            <div 
              onClick={() => setProfileModalOpen(true)}
              style={{ width: '30px', height: '30px', borderRadius: '50%', backgroundColor: '#ffe0b2', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: '#e65100', fontSize: '11px', cursor: 'pointer' }}
            >
              R
            </div>
          </div>
        </div>

        {/* Content Area with Horizontal Slide Transition */}
        <div style={{ flex: 1, overflow: 'hidden', position: 'relative', display: 'flex', flexDirection: 'column' }}>
          <div style={{
            display: 'flex',
            width: '400%',
            transform: `translateX(-${activeTab === 'home' ? 0 : (activeTab === 'purohits' ? 25 : (activeTab === 'stores' ? 50 : 75))}%)`,
            transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
            height: 'calc(100% - 10px)'
          }}>
            {/* Slide 0: Home */}
            <div style={{ width: '25%', height: '100%', overflowY: 'auto', padding: '12px', boxSizing: 'border-box' }}>
              {homeSubScreen === 'main' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {/* Location banner */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#70665c' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <span style={{ width: '6px', height: '6px', backgroundColor: '#4caf50', borderRadius: '50%' }}></span>
                      📍 GPS · Jayanagar, Bengaluru
                    </span>
                    <span onClick={() => setOnboardingStep('language')} style={{ color: '#ff6f00', cursor: 'pointer' }}>Change region ▾</span>
                  </div>

                  {/* Brand Header */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h3 style={{ fontSize: '15px', fontWeight: 'bold', margin: 0 }}>Namaste, Ramesh 🙏</h3>
                  </div>

                  {/* Search Bar */}
                  <div style={{ display: 'flex', alignItems: 'center', background: 'white', border: '1px solid #ebdcd0', borderRadius: '12px', padding: '8px 12px', gap: '8px' }}>
                    <Search size={14} color="#70665c" />
                    <input type="text" placeholder="Search purohit, pooja, samagri..." style={{ border: 'none', background: 'transparent', outline: 'none', fontSize: '11px', width: '100%' }} />
                  </div>

                  {/* Upcoming Booking Card */}
                  <div style={{ background: 'linear-gradient(135deg, #1e140f 0%, #3e0c05 100%)', borderRadius: '16px', padding: '14px', color: 'white' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                      <span style={{ fontSize: '9px', color: '#ffb300', fontWeight: 'bold', letterSpacing: '1px' }}>UPCOMING RITUAL</span>
                      <span style={{ fontSize: '9px', color: 'rgba(255,255,255,0.7)' }}>Tap for details ›</span>
                    </div>
                    <strong style={{ fontSize: '13px', display: 'block' }}>Satyanarayana Pooja</strong>
                    <span style={{ fontSize: '10px', color: '#ebdcd0', display: 'block', marginTop: '2px' }}>Sat, 12 Jul · 8:30 AM · Pt. Anantha Sharma</span>
                    
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginTop: '10px' }}>
                      <div style={{ background: 'rgba(255,255,255,0.1)', padding: '6px', borderRadius: '8px', textAlign: 'center' }}>
                        <span style={{ fontSize: '8px', color: '#ebdcd0', display: 'block' }}>Ritual Status</span>
                        <strong style={{ fontSize: '10px' }}>In 3 days</strong>
                      </div>
                      <div style={{ background: 'rgba(255,255,255,0.1)', padding: '6px', borderRadius: '8px', textAlign: 'center' }}>
                        <span style={{ fontSize: '8px', color: '#ebdcd0', display: 'block' }}>Samagri</span>
                        <strong style={{ fontSize: '10px' }}>Out for delivery</strong>
                      </div>
                    </div>
                  </div>

                  {/* 4 Quick Action Buttons */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px' }}>
                    {[
                      { label: 'Book Purohit', icon: '🕉️', onClick: () => setActiveTab('purohits') },
                      { label: 'Pooja Store', icon: '🏪', onClick: () => setActiveTab('stores') },
                      { label: 'Live Darshan', icon: '📹', onClick: () => setHomeSubScreen('darshan') },
                      { label: 'Track Order', icon: '📦', onClick: () => setHomeSubScreen('track') }
                    ].map((btn, i) => (
                      <div 
                        key={i} 
                        onClick={btn.onClick}
                        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', cursor: 'pointer' }}
                      >
                        <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: i === 0 ? '#1e140f' : (i === 1 ? '#ff6f00' : 'white'), border: '1px solid #ebdcd0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                          {btn.icon}
                        </div>
                        <span style={{ fontSize: '9px', fontWeight: 'bold', color: '#1e140f', textAlign: 'center', lineHeight: 1.1 }}>{btn.label}</span>
                      </div>
                    ))}
                  </div>

                  {/* Festivals Near You Horizontal Scroll */}
                  <div>
                    <h4 style={{ fontSize: '11px', fontWeight: 'bold', color: '#ff6f00', textTransform: 'uppercase', marginBottom: '6px', marginTop: '6px' }}>Festivals near you</h4>
                    <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px' }}>
                      {[
                        { title: 'Karthika Deepotsava', region: 'Dharmasthala · 42 km', when: 'In 2 days', type: 'STATE' },
                        { title: 'Guru Purnima', region: 'Pan-India', when: 'In 4 days', type: 'NATIONAL' },
                        { title: 'Varamahalakshmi', region: 'Karnataka · AP', when: 'In 12 days', type: 'STATE' }
                      ].map((fest, idx) => (
                        <div key={idx} style={{ minWidth: '130px', background: 'white', borderRadius: '12px', border: '1px solid #ebdcd0', padding: '10px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
                          <span style={{ fontSize: '8px', background: '#ff6f00', color: 'white', padding: '1px 4px', borderRadius: '4px', fontWeight: 'bold' }}>{fest.type}</span>
                          <strong style={{ fontSize: '10px', display: 'block', marginTop: '4px' }}>{fest.title}</strong>
                          <span style={{ fontSize: '8px', color: '#70665c', display: 'block', marginTop: '2px' }}>📍 {fest.region}</span>
                          <span style={{ fontSize: '9px', color: '#2e7d32', fontWeight: 'bold', display: 'block', marginTop: '4px' }}>{fest.when}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Verified Pandits List */}
                  <div>
                    <h4 style={{ fontSize: '11px', fontWeight: 'bold', color: '#ff6f00', textTransform: 'uppercase', marginBottom: '6px' }}>Verified Pandits Nearby</h4>
                    {purohits.map(p => (
                      <div key={p.id} style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '10px', borderRadius: '12px', display: 'flex', gap: '10px', marginBottom: '8px', alignItems: 'center' }}>
                        <img src={p.avatar} alt="" style={{ width: '40px', height: '40px', borderRadius: '50%', border: '1px solid #ebdcd0' }} />
                        <div style={{ flex: 1 }}>
                          <strong style={{ fontSize: '12px' }}>{p.name}</strong>
                          <span style={{ display: 'block', fontSize: '10px', color: '#70665c' }}>{p.expertise[0]} • exp {p.experience} yrs</span>
                        </div>
                        <button onClick={() => { setSelectedPurohit(p); setBookingModalOpen(true); }} className="btn-primary" style={{ padding: '4px 10px', fontSize: '10px' }}>Book</button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Sub Screen 1: Live Darshan */}
              {homeSubScreen === 'darshan' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <button onClick={() => setHomeSubScreen('main')} style={{ border: 'none', background: 'none', fontSize: '16px', cursor: 'pointer' }}>←</button>
                    <h3 style={{ fontSize: '14px', fontWeight: 'bold', margin: 0 }}>Live Darshan streams</h3>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {[
                      { temple: 'Udupi Krishna Temple', stream: 'Srinivasa Kalyana Darshan', viewers: '4.2k watching' },
                      { temple: 'Chamundeshwari Temple', stream: 'Mahamangalarathi Live', viewers: '1.8k watching' }
                    ].map((item, idx) => (
                      <div key={idx} style={{ background: 'white', borderRadius: '14px', border: '1px solid #ebdcd0', overflow: 'hidden' }}>
                        <div style={{ height: '120px', background: 'linear-gradient(135deg, #b5651d, #ff6f00)', position: 'relative', display: 'flex', alignItems: 'center', justify: 'center', color: 'white' }}>
                          <span style={{ fontSize: '24px', cursor: 'pointer' }} onClick={() => setHomeSubScreen('video')}>▶️</span>
                          <span style={{ position: 'absolute', top: '8px', left: '8px', backgroundColor: '#d32f2f', color: 'white', fontSize: '8px', fontWeight: 'bold', padding: '2px 6px', borderRadius: '4px' }}>LIVE</span>
                          <span style={{ position: 'absolute', bottom: '8px', right: '8px', backgroundColor: 'rgba(0,0,0,0.6)', color: 'white', fontSize: '8px', padding: '2px 6px', borderRadius: '4px' }}>{item.viewers}</span>
                        </div>
                        <div style={{ padding: '10px' }}>
                          <strong style={{ fontSize: '12px', display: 'block' }}>{item.temple}</strong>
                          <span style={{ fontSize: '10px', color: '#70665c' }}>{item.stream}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Sub Screen 2: Track Order */}
              {homeSubScreen === 'track' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <button onClick={() => setHomeSubScreen('main')} style={{ border: 'none', background: 'none', fontSize: '16px', cursor: 'pointer' }}>←</button>
                    <h3 style={{ fontSize: '14px', fontWeight: 'bold', margin: 0 }}>Track Samagri Order</h3>
                  </div>
                  <div style={{ background: 'white', borderRadius: '14px', border: '1px solid #ebdcd0', padding: '14px' }}>
                    <div style={{ display: 'flex', justify: 'space-between', borderBottom: '1px solid #eee', paddingBottom: '8px', marginBottom: '12px' }}>
                      <div>
                        <span style={{ fontSize: '9px', color: '#70665c' }}>ORDER ID</span>
                        <strong style={{ fontSize: '12px', display: 'block' }}>#ORD-90218</strong>
                      </div>
                      <span style={{ fontSize: '10px', background: '#ffe0b2', color: '#e65100', padding: '3px 8px', borderRadius: '12px', fontWeight: 'bold', alignSelf: 'center' }}>Dispatched</span>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', position: 'relative' }}>
                      {[
                        { step: 'Order Placed', time: '10:30 AM', desc: 'Samagri basket verified by Pt. Anantha Sharma', done: true },
                        { step: 'Packed & Dispatched', time: '11:15 AM', desc: 'Out from Shri Lakshmi Pooja store', done: true },
                        { step: 'On the Way', time: 'In Progress', desc: 'Delivery partner Ramesh is 1.5 km away', done: false }
                      ].map((track, idx) => (
                        <div key={idx} style={{ display: 'flex', gap: '12px' }}>
                          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                            <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: track.done ? '#4caf50' : '#ff6f00', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                              {track.done && <Check size={8} color="white" />}
                            </div>
                            {idx < 2 && <div style={{ width: '2px', flex: 1, backgroundColor: '#ebdcd0' }}></div>}
                          </div>
                          <div>
                            <strong style={{ fontSize: '11px', color: '#1e140f' }}>{track.step}</strong>
                            <span style={{ fontSize: '9px', color: '#70665c', display: 'block' }}>{track.time} · {track.desc}</span>
                          </div>
                        </div>
                      ))}
                    </div>

                    <button onClick={() => alert('Dialing delivery partner Ramesh...')} className="btn-primary" style={{ width: '100%', marginTop: '16px', fontSize: '11px' }}>Call Delivery Partner</button>
                  </div>
                </div>
              )}

              {/* Sub Screen 3: Online Pooja Video Stream */}
              {homeSubScreen === 'video' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', background: '#0a0402', color: 'white', borderRadius: '14px', padding: '10px' }}>
                  <div style={{ display: 'flex', justify: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '11px', color: '#ffb300' }}>🔴 remote ritual call live</span>
                    <button onClick={() => setHomeSubScreen('main')} style={{ background: 'none', border: 'none', color: 'white', fontSize: '16px', cursor: 'pointer' }}>×</button>
                  </div>
                  
                  {/* Video View Feed */}
                  <div style={{ height: '180px', backgroundColor: '#1e140f', borderRadius: '10px', position: 'relative', overflow: 'hidden' }}>
                    <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justify: 'center', color: '#c9b9ad', fontSize: '11px' }}>
                      [ simulated video feed: Pt. Anantha Sharma chanting mantras ]
                    </div>
                    {/* Devotee PiP Feed */}
                    <div style={{ position: 'absolute', bottom: '8px', right: '8px', width: '50px', height: '70px', backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: '6px', border: '1px solid white' }}></div>
                  </div>

                  {/* Overlay Panchangam */}
                  <div style={{ background: 'rgba(255,255,255,0.08)', borderRadius: '8px', padding: '8px', fontSize: '10px' }}>
                    <strong style={{ color: '#ffd54f' }}>Mantra Guidance Panchangam:</strong>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px', marginTop: '4px' }}>
                      <div>Tithi: Saptami</div>
                      <div>Nakshatra: Rohini</div>
                      <div>Yoga: Siddha</div>
                      <div>Auspicious Muhurtha: Now</div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button onClick={() => alert('Mic muted')} style={{ flex: 1, padding: '8px', background: '#3e2723', border: 'none', color: 'white', borderRadius: '6px', fontSize: '10px' }}>Mute Mic</button>
                    <button onClick={() => alert('Camera disabled')} style={{ flex: 1, padding: '8px', background: '#3e2723', border: 'none', color: 'white', borderRadius: '6px', fontSize: '10px' }}>Stop Cam</button>
                  </div>
                </div>
              )}
            </div>

            {/* Slide 1: Pandits */}
            <div style={{ width: '25%', height: '100%', overflowY: 'auto', padding: '12px', boxSizing: 'border-box' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {purohits.map(p => (
                  <div key={p.id} style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '12px', borderRadius: '12px' }}>
                    <strong>{p.name}</strong>
                    <span style={{ display: 'block', fontSize: '11px', color: '#70665c' }}>{p.education}</span>
                    <button onClick={() => { setSelectedPurohit(p); setBookingModalOpen(true); }} className="btn-primary" style={{ width: '100%', padding: '8px', fontSize: '11px', marginTop: '8px' }}>Request Booking</button>
                  </div>
                ))}
              </div>
            </div>

            {/* Slide 2: Stores */}
            <div style={{ width: '25%', height: '100%', overflowY: 'auto', padding: '12px', boxSizing: 'border-box' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {stores.map(st => (
                  <div key={st.id} style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '12px', borderRadius: '12px' }}>
                    <strong>{st.name}</strong>
                    <span style={{ display: 'block', fontSize: '11px', color: '#70665c' }}>ETA: {st.deliveryTime} ({st.distance})</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Slide 3: Bookings */}
            <div style={{ width: '25%', height: '100%', overflowY: 'auto', padding: '12px', boxSizing: 'border-box' }}>
              {activeBooking ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '14px', borderRadius: '12px' }}>
                    <strong style={{ fontSize: '13px' }}>{activeBooking.ritualCategory}</strong>
                    <span style={{ display: 'block', fontSize: '11px', color: '#70665c', marginTop: '2px' }}>Status: {activeBooking.status}</span>
                    
                    {activeBooking.status === 'Requested' && (
                      <div style={{ backgroundColor: '#fffde7', padding: '8px', borderRadius: '8px', fontSize: '11px', marginTop: '8px' }}>
                        ⌛ Awaiting Pandit acceptance.
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div style={{ color: '#70665c', fontSize: '11px', textAlign: 'center', padding: '20px' }}>No active bookings.</div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom tab nav */}
        <div className="bottom-nav">
          {[
            { id: 'home', label: 'Home', icon: '🏡' },
            { id: 'purohits', label: 'Pandits', icon: '🔱' },
            { id: 'stores', label: 'Stores', icon: '🛒' },
            { id: 'bookings', label: 'Bookings', icon: '📅' }
          ].map(tab => (
            <div key={tab.id} className={`bottom-tab ${activeTab === tab.id ? 'active' : ''}`} onClick={() => setActiveTab(tab.id)}>
              <span className="bottom-tab-icon" style={{ fontSize: '18px' }}>{tab.icon}</span>
              <span>{tab.label}</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <>
      {isDesktop && renderDesktop()}
      {isTablet && renderTablet()}
      {isMobile && renderMobile()}

      {/* Booking Form Modal */}
      {bookingModalOpen && selectedPurohit && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.6)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
          <form onSubmit={handleBookingSubmit} className="animate-slide-up" style={{ backgroundColor: 'white', borderRadius: '20px', padding: '24px', width: '100%', maxWidth: '440px', border: '1px solid #ebdcd0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', justify: 'space-between', alignItems: 'center', borderBottom: '1px solid #eee', paddingBottom: '8px' }}>
              <strong style={{ fontSize: '14px' }}>Book: {selectedPurohit.name}</strong>
              <button type="button" onClick={() => setBookingModalOpen(false)} style={{ border: 'none', background: 'none', fontSize: '20px', fontWeight: 'bold', cursor: 'pointer' }}>×</button>
            </div>
            
            <div>
              <label style={{ fontSize: '11px', fontWeight: 'bold', color: '#70665c' }}>Select Ritual</label>
              <select 
                value={bookingForm.category}
                onChange={e => setBookingForm({ ...bookingForm, category: e.target.value })}
                style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #ebdcd0', fontSize: '12px', marginTop: '4px' }}
              >
                {categories.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
              </select>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              <div>
                <label style={{ fontSize: '11px', fontWeight: 'bold', color: '#70665c' }}>Date</label>
                <input 
                  type="date" 
                  value={bookingForm.date}
                  onChange={e => setBookingForm({ ...bookingForm, date: e.target.value })}
                  style={{ width: '100%', padding: '6px', borderRadius: '6px', border: '1px solid #ebdcd0', fontSize: '12px', marginTop: '4px' }}
                />
              </div>
              <div>
                <label style={{ fontSize: '11px', fontWeight: 'bold', color: '#70665c' }}>Preferred Slot</label>
                <input 
                  type="text" 
                  value={bookingForm.timeSlot}
                  onChange={e => setBookingForm({ ...bookingForm, timeSlot: e.target.value })}
                  style={{ width: '100%', padding: '6px', borderRadius: '6px', border: '1px solid #ebdcd0', fontSize: '12px', marginTop: '4px' }}
                />
              </div>
            </div>

            <button type="submit" className="btn-primary" style={{ width: '100%', padding: '10px', fontSize: '12px', marginTop: '10px' }}>Submit Request</button>
          </form>
        </div>
      )}
    </>
  );
}
