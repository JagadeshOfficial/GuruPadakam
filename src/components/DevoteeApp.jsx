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

  // Store Cart & Category States
  const [cartItems, setCartItems] = useState([
    { id: 'item-1', name: 'Marigold Garland', price: 80, qty: 1 },
    { id: 'item-2', name: 'Ganesh Puja Kit', price: 450, qty: 1 }
  ]);
  const [selectedStoreCartId, setSelectedStoreCartId] = useState('str-1');
  const [storeTab, setStoreTab] = useState('pooja'); // pooja, flowers, nadaswaram
  const [storeCategory, setStoreCategory] = useState('all'); // all, kits, idols, oils, copper
  const [currentStore, setCurrentStore] = useState({
    name: 'Shri Krishna Samagri',
    rating: '4.8 ★',
    details: '2.4 km · 20-30 min · Free delivery over ₹300'
  });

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
  // MOBILE PWA LAYOUT (MATCHING EXACT DESIGN MOCKUP)
  const renderMobile = () => {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%', position: 'relative', backgroundColor: '#faf6f0' }}>
        
        {/* Header & Search Bar (hidden on full-screen sub-screens like purohit-profile, send-request, booking-confirmed, samagri-tracking) */}
        {!['purohit-profile', 'send-request', 'booking-confirmed', 'samagri-tracking'].includes(homeSubScreen) && (
          <>
            <div style={{ backgroundColor: '#faf6f0', padding: '12px 16px 6px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                {/* Circular Brown Logo with Padukas */}
                <div style={{ width: '36px', height: '36px', borderRadius: '50%', border: '1px solid #d4af37', backgroundColor: '#5d4037', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 6px rgba(0,0,0,0.1)' }}>
                  <svg viewBox="0 0 120 120" width="24" height="24">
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
                
                <div>
                  <span style={{ fontSize: '10px', color: '#70665c', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <span style={{ width: '6px', height: '6px', backgroundColor: '#4caf50', borderRadius: '50%' }}></span>
                    GPS · Jayanagar, Bengaluru · Karnataka
                  </span>
                  <h2 style={{ fontSize: '17px', fontFamily: 'Playfair Display, serif', fontWeight: 'bold', color: '#2b1c12', margin: '0' }}>
                    Namaste, Ramesh 🙏
                  </h2>
                </div>
              </div>

              {/* Notification Circle */}
              <div 
                onClick={() => setNotificationsModalOpen(true)}
                style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#36211a', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '12px', cursor: 'pointer', boxShadow: '0 2px 6px rgba(54, 33, 26, 0.2)' }}
              >
                3
              </div>
            </div>

            {/* Search Bar */}
            <div style={{ padding: '0 16px 10px 16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', background: 'white', border: '1px solid #ebdcd0', borderRadius: '24px', padding: '10px 16px', gap: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
                <Search size={15} color="#9e9185" />
                <input 
                  type="text" 
                  placeholder="Search purohit, pooja, samagri..." 
                  style={{ border: 'none', background: 'transparent', outline: 'none', fontSize: '12px', width: '100%', color: '#2b1c12' }} 
                />
              </div>
            </div>
          </>
        )}

        {/* Content Area with Horizontal Slide Transition */}
        <div style={{ flex: 1, overflow: 'hidden', position: 'relative', display: 'flex', flexDirection: 'column' }}>
          <div style={{
            display: 'flex',
            width: '400%',
            transform: `translateX(-${activeTab === 'home' ? 0 : (activeTab === 'purohits' ? 25 : (activeTab === 'stores' ? 50 : 75))}%)`,
            transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
            height: '100%'
          }}>
            {/* Slide 0: Home */}
            <div className="custom-scroll" style={{ width: '25%', height: '100%', overflowY: 'auto', padding: '0 16px 90px 16px', boxSizing: 'border-box' }}>
              {homeSubScreen === 'main' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  
                  {/* UPCOMING RITUAL Card */}
                  <div onClick={() => setHomeSubScreen('booking-confirmed')} style={{ background: '#3d2119', borderRadius: '24px', padding: '18px 20px', color: 'white', boxShadow: '0 8px 20px rgba(61, 33, 25, 0.25)', cursor: 'pointer' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                      <span style={{ fontSize: '10px', color: '#c4a275', fontWeight: 'bold', letterSpacing: '1px' }}>UPCOMING</span>
                      <span style={{ fontSize: '11px', color: '#d4c4b5', cursor: 'pointer' }}>Tap for details ›</span>
                    </div>
                    
                    <h3 style={{ fontSize: '22px', fontFamily: 'Playfair Display, serif', margin: '4px 0', fontWeight: 'normal', color: 'white' }}>
                      Satyanarayana Pooja
                    </h3>
                    <span style={{ fontSize: '11.5px', color: '#d4c4b5', display: 'block', marginBottom: '14px' }}>
                      Sat, 12 Jul · 8:30 AM · Pt. Anantha Sharma
                    </span>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                      <div style={{ background: 'rgba(255,255,255,0.12)', padding: '10px', borderRadius: '16px', textAlign: 'center' }}>
                        <span style={{ fontSize: '10px', color: '#c4a275', display: 'block', marginBottom: '2px' }}>Ritual</span>
                        <strong style={{ fontSize: '12.5px', color: 'white' }}>In 3 days</strong>
                      </div>
                      <div style={{ background: 'rgba(255,255,255,0.12)', padding: '10px', borderRadius: '16px', textAlign: 'center' }}>
                        <span style={{ fontSize: '10px', color: '#c4a275', display: 'block', marginBottom: '2px' }}>Samagri</span>
                        <strong style={{ fontSize: '12.5px', color: 'white' }}>Out for delivery</strong>
                      </div>
                    </div>
                  </div>

                  {/* 4 Quick Action Buttons */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
                    {/* Card 1: Book Purohit */}
                    <div 
                      onClick={() => setHomeSubScreen('categories')}
                      style={{ backgroundColor: '#36211a', borderRadius: '20px', padding: '14px 6px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', cursor: 'pointer', boxShadow: '0 4px 10px rgba(54, 33, 26, 0.15)' }}
                    >
                      <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <span style={{ fontSize: '14px' }}>🕉️</span>
                      </div>
                      <span style={{ fontSize: '10.5px', fontWeight: 'bold', color: 'white', textAlign: 'center', lineHeight: 1.2 }}>
                        Book<br/>Purohit
                      </span>
                    </div>

                    {/* Card 2: Pooja Store */}
                    <div 
                      onClick={() => setActiveTab('stores')}
                      style={{ backgroundColor: '#c08848', borderRadius: '20px', padding: '14px 6px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', cursor: 'pointer', boxShadow: '0 4px 10px rgba(192, 136, 72, 0.2)' }}
                    >
                      <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'rgba(0,0,0,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <span style={{ fontSize: '14px' }}>🏪</span>
                      </div>
                      <span style={{ fontSize: '10.5px', fontWeight: 'bold', color: '#2b1c12', textAlign: 'center', lineHeight: 1.2 }}>
                        Pooja<br/>Store
                      </span>
                    </div>

                    {/* Card 3: Live Darshan */}
                    <div 
                      onClick={() => setHomeSubScreen('darshan')}
                      style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '20px', padding: '14px 6px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', cursor: 'pointer' }}
                    >
                      <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#f5efe6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <span style={{ fontSize: '14px' }}>📹</span>
                      </div>
                      <span style={{ fontSize: '10.5px', fontWeight: 'bold', color: '#2b1c12', textAlign: 'center', lineHeight: 1.2 }}>
                        Live<br/>Darshan
                      </span>
                    </div>

                    {/* Card 4: Track Order */}
                    <div 
                      onClick={() => setHomeSubScreen('track')}
                      style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '20px', padding: '14px 6px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', cursor: 'pointer' }}
                    >
                      <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#f5efe6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <span style={{ fontSize: '14px' }}>📦</span>
                      </div>
                      <span style={{ fontSize: '10.5px', fontWeight: 'bold', color: '#2b1c12', textAlign: 'center', lineHeight: 1.2 }}>
                        Track<br/>Order
                      </span>
                    </div>
                  </div>

                  {/* Festivals Near You Section */}
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '2px' }}>
                      <h3 style={{ fontSize: '18px', fontFamily: 'Playfair Display, serif', fontWeight: 'bold', color: '#2b1c12', margin: 0 }}>
                        Festivals near you
                      </h3>
                      <span style={{ fontSize: '11px', color: '#8c7e73', cursor: 'pointer' }}>See all</span>
                    </div>
                    <span style={{ fontSize: '10.5px', color: '#8c7e73', display: 'block', marginBottom: '10px' }}>
                      Auto-detected for Karnataka · change ▾
                    </span>

                    <div style={{ display: 'flex', gap: '12px', overflowX: 'auto', paddingBottom: '6px' }} className="custom-scroll">
                      {/* Festival 1 */}
                      <div style={{ minWidth: '165px', background: 'white', borderRadius: '20px', border: '1px solid #ebdcd0', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
                        <div style={{ height: '85px', backgroundColor: '#f2ebe1', padding: '8px', position: 'relative' }}>
                          <span style={{ fontSize: '9px', backgroundColor: '#4a2820', color: 'white', padding: '3px 8px', borderRadius: '6px', fontWeight: 'bold' }}>
                            STATE
                          </span>
                        </div>
                        <div style={{ padding: '12px' }}>
                          <strong style={{ fontSize: '12px', color: '#2b1c12', display: 'block' }}>Karthika Deepotsava</strong>
                          <span style={{ fontSize: '10px', color: '#8c7e73', display: 'block', marginTop: '2px' }}>📍 Dharmasthala · 42 km</span>
                          <span style={{ fontSize: '10.5px', color: '#c08848', fontWeight: 'bold', display: 'block', marginTop: '4px' }}>In 2 days</span>
                        </div>
                      </div>

                      {/* Festival 2 */}
                      <div style={{ minWidth: '165px', background: 'white', borderRadius: '20px', border: '1px solid #ebdcd0', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
                        <div style={{ height: '85px', backgroundColor: '#f2ebe1', padding: '8px', position: 'relative' }}>
                          <span style={{ fontSize: '9px', backgroundColor: '#4a2820', color: 'white', padding: '3px 8px', borderRadius: '6px', fontWeight: 'bold' }}>
                            NATIONAL
                          </span>
                        </div>
                        <div style={{ padding: '12px' }}>
                          <strong style={{ fontSize: '12px', color: '#2b1c12', display: 'block' }}>Guru Purnima</strong>
                          <span style={{ fontSize: '10px', color: '#8c7e73', display: 'block', marginTop: '2px' }}>📍 Pan-India</span>
                          <span style={{ fontSize: '10.5px', color: '#c08848', fontWeight: 'bold', display: 'block', marginTop: '4px' }}>In 4 days</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Purohits Near You Section */}
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '10px' }}>
                      <h3 style={{ fontSize: '18px', fontFamily: 'Playfair Display, serif', fontWeight: 'bold', color: '#2b1c12', margin: 0 }}>
                        Purohits near you
                      </h3>
                      <span style={{ fontSize: '11px', color: '#8c7e73', cursor: 'pointer' }}>2.5 km ▾</span>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {purohits.map(p => (
                        <div key={p.id} onClick={() => { setActiveTab('home'); setHomeSubScreen('purohit-profile'); }} style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '20px', padding: '14px', display: 'flex', gap: '12px', alignItems: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.02)', cursor: 'pointer' }}>
                          <img src={p.avatar} alt="" style={{ width: '54px', height: '54px', borderRadius: '16px', border: '1px solid #ebdcd0', backgroundColor: '#f5efe6', objectFit: 'cover' }} />
                          <div style={{ flex: 1 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                              <strong style={{ fontSize: '13.5px', color: '#2b1c12' }}>{p.name}</strong>
                              <span style={{ fontSize: '10px', backgroundColor: '#e8f5e9', color: '#2e7d32', padding: '2px 8px', borderRadius: '12px', fontWeight: 'bold' }}>
                                {p.rating} ★
                              </span>
                            </div>
                            <span style={{ fontSize: '10.5px', color: '#70665c', display: 'block', marginTop: '2px' }}>
                              {p.expertise.slice(0, 2).join(' · ')}
                            </span>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '6px', fontSize: '10px', color: '#8c7e73' }}>
                              <span>📍 1.2 km · Online ✓</span>
                              <span style={{ color: '#2e7d32', fontWeight: 'bold' }}>Quote after review</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              )}

              {/* Sub Screen: RITUAL CATEGORY PICKER (0 6 a) */}
              {homeSubScreen === 'categories' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {/* Header */}
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                      <button onClick={() => setHomeSubScreen('main')} style={{ border: 'none', background: 'none', fontSize: '18px', cursor: 'pointer', color: '#2b1c12' }}>←</button>
                      <h2 style={{ fontSize: '22px', fontFamily: 'Playfair Display, serif', fontWeight: 'bold', color: '#2b1c12', margin: 0 }}>
                        What ritual are you planning?
                      </h2>
                    </div>
                    <p style={{ fontSize: '11.5px', color: '#70665c', margin: '2px 0 0 26px' }}>
                      Pick a category — we'll match the best-fit purohit in your area.
                    </p>
                  </div>

                  {/* Filter Pills */}
                  <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px' }} className="custom-scroll">
                    {['All rituals', 'Auspicious', 'Home', 'Business'].map((filter, i) => (
                      <button 
                        key={filter}
                        style={{
                          padding: '8px 16px',
                          borderRadius: '20px',
                          backgroundColor: i === 0 ? '#36211a' : 'white',
                          color: i === 0 ? 'white' : '#70665c',
                          border: i === 0 ? 'none' : '1px solid #ebdcd0',
                          fontWeight: 'bold',
                          fontSize: '11.5px',
                          whiteSpace: 'nowrap',
                          cursor: 'pointer'
                        }}
                      >
                        {filter}
                      </button>
                    ))}
                  </div>

                  {/* 2-Column Category Cards Grid */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                    {[
                      {
                        title: 'Shubha Muhurtha',
                        desc: 'Weddings, engagement, upanayana',
                        icon: '🌅',
                        pills: ['Wedding', 'Nischayardham +3']
                      },
                      {
                        title: 'Griha & Vastu',
                        desc: 'New home, vastu shanti, bhoomi pooja',
                        icon: '🏠',
                        pills: ['Griha Pravesh', 'Vastu Shanti +1']
                      },
                      {
                        title: 'Homa & Yagna',
                        desc: 'Ganapathi, Rudra, Navagraha, Chandi',
                        icon: '🔥',
                        pills: ['Ganapathi Homa', 'Rudra Homa +3']
                      },
                      {
                        title: 'Office / Store Pooja',
                        desc: 'New office, inauguration, monthly',
                        icon: '🏢',
                        pills: ['Office Opening', 'Ayudha Pooja +2']
                      },
                      {
                        title: 'Festivals & Navaratri',
                        desc: 'Golu, Ganesh, Varalakshmi, Deepavali',
                        icon: '🌺',
                        pills: ['Navaratri Golu', 'Ganesh Chaturthi +3']
                      },
                      {
                        title: 'Baby & Family',
                        desc: 'Namakarana, annaprasana, birthday',
                        icon: '🍼',
                        pills: ['Namakarana', 'Annaprasana +2']
                      },
                      {
                        title: 'Antim Sanskar (Apara)',
                        desc: 'Last rites & cremation rituals',
                        icon: '🕯️',
                        dark: true,
                        pills: ['Antyeshti', '10-day rituals +2']
                      },
                      {
                        title: 'Shraddha & Tarpanam',
                        desc: 'Ancestral & monthly rites',
                        icon: '🌾',
                        pills: ['Pitru Paksha', 'Masika Shraddha +2']
                      },
                      {
                        title: 'Special Sankalpa',
                        desc: 'Custom pooja on your intention',
                        icon: '🕉️',
                        purpleIcon: true,
                        pills: ['Sankata Nashana', 'Sudarshana Homa +1']
                      }
                    ].map((cat, idx) => (
                      <div 
                        key={idx}
                        onClick={() => setActiveTab('purohits')}
                        style={{
                          backgroundColor: cat.dark ? '#36211a' : 'white',
                          color: cat.dark ? 'white' : '#2b1c12',
                          borderRadius: '24px',
                          border: cat.dark ? 'none' : '1px solid #ebdcd0',
                          padding: '16px',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '8px',
                          cursor: 'pointer',
                          boxShadow: '0 2px 8px rgba(0,0,0,0.02)'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center' }}>
                          {cat.purpleIcon ? (
                            <div style={{ width: '28px', height: '28px', borderRadius: '8px', backgroundColor: '#ab47bc', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '15px' }}>
                              🕉️
                            </div>
                          ) : (
                            <span style={{ fontSize: '24px' }}>{cat.icon}</span>
                          )}
                        </div>

                        <div>
                          <strong style={{ fontSize: '13px', display: 'block', lineHeight: 1.2 }}>{cat.title}</strong>
                          <span style={{ fontSize: '10px', color: cat.dark ? '#d4c4b5' : '#70665c', display: 'block', marginTop: '3px' }}>
                            {cat.desc}
                          </span>
                        </div>

                        {cat.pills.length > 0 && (
                          <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap', marginTop: '4px' }}>
                            {cat.pills.map(p => (
                              <span 
                                key={p} 
                                style={{ 
                                  fontSize: '9px', 
                                  backgroundColor: cat.dark ? 'rgba(255,255,255,0.15)' : '#f5efe6', 
                                  color: cat.dark ? 'white' : '#2b1c12', 
                                  padding: '3px 7px', 
                                  borderRadius: '8px', 
                                  fontWeight: '500' 
                                }}
                              >
                                {p}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Dashed AI Assistant Box */}
                  <div style={{ backgroundColor: '#f9f5ee', border: '1.5px dashed #d9ccb9', borderRadius: '20px', padding: '16px 18px', marginTop: '4px' }}>
                    <p style={{ margin: 0, fontSize: '11.5px', color: '#36211a', lineHeight: 1.45 }}>
                      <strong>Not sure which ritual?</strong> Tell Paduka AI your intention (health, new venture, ancestors) and we'll suggest the right one.
                    </p>
                  </div>

                  {/* Ask Paduka AI Primary Button */}
                  <button 
                    onClick={() => setChatOpen(true)}
                    style={{
                      width: '100%',
                      padding: '14px 20px',
                      borderRadius: '24px',
                      backgroundColor: '#36211a',
                      color: 'white',
                      border: 'none',
                      fontWeight: 'bold',
                      fontSize: '13.5px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      boxShadow: '0 4px 14px rgba(54, 33, 26, 0.25)',
                      marginBottom: '8px'
                    }}
                  >
                    Ask Paduka AI to help me choose →
                  </button>
                </div>
              )}

              {/* Sub Screen: PUROHIT PROFILE (07) */}
              {homeSubScreen === 'purohit-profile' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', margin: '0 -16px' }}>
                  {/* Hero Banner with Overlay Buttons */}
                  <div style={{ height: '140px', background: 'linear-gradient(180deg, #5d3023 0%, #a35d3d 100%)', position: 'relative', zIndex: 1, padding: '12px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <button onClick={() => setHomeSubScreen('main')} style={{ width: '32px', height: '32px', borderRadius: '50%', border: 'none', backgroundColor: 'rgba(0,0,0,0.3)', color: 'white', fontSize: '16px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      ←
                    </button>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button style={{ width: '32px', height: '32px', borderRadius: '50%', border: 'none', backgroundColor: 'rgba(0,0,0,0.3)', color: 'white', fontSize: '14px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        ♡
                      </button>
                      <button style={{ width: '32px', height: '32px', borderRadius: '50%', border: 'none', backgroundColor: 'rgba(0,0,0,0.3)', color: 'white', fontSize: '14px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        ⇡
                      </button>
                    </div>
                  </div>

                  {/* Overlapping Profile Info Header */}
                  <div style={{ padding: '0 16px', marginTop: '-45px', position: 'relative', zIndex: 10 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '10px', position: 'relative', zIndex: 10 }}>
                      <div style={{ width: '80px', height: '80px', borderRadius: '24px', border: '4px solid white', backgroundColor: '#f2ebe1', overflow: 'hidden', boxShadow: '0 4px 12px rgba(0,0,0,0.15)', position: 'relative', zIndex: 20 }}>
                        <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=160&q=80" alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      </div>
                      <span style={{ backgroundColor: '#00897b', color: 'white', fontSize: '10px', fontWeight: 'bold', padding: '4px 10px', borderRadius: '12px', letterSpacing: '0.5px', position: 'relative', zIndex: 10 }}>
                        KYC ✓
                      </span>
                    </div>

                    <h2 style={{ fontSize: '24px', fontFamily: 'Playfair Display, serif', fontWeight: 'bold', color: '#2b1c12', margin: '0 0 2px 0' }}>
                      Pt. Anantha Sharma
                    </h2>
                    <span style={{ fontSize: '11.5px', color: '#70665c', display: 'block' }}>
                      Rig Veda · Ghanapathi · 22 yrs
                    </span>
                  </div>

                  {/* 4 Stats Cards */}
                  <div style={{ padding: '0 16px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
                      {[
                        { label: 'Rating', val: '4.9 ★' },
                        { label: 'Poojas', val: '1,240' },
                        { label: 'Exp', val: '22 yr' },
                        { label: 'Replies', val: '15 min' }
                      ].map((st, i) => (
                        <div key={i} style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '20px', padding: '10px 4px', textAlign: 'center', boxShadow: '0 2px 6px rgba(0,0,0,0.02)' }}>
                          <strong style={{ fontSize: '13px', color: '#2b1c12', display: 'block' }}>{st.val}</strong>
                          <span style={{ fontSize: '10px', color: '#8c7e73', marginTop: '2px', display: 'block' }}>{st.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* ABOUT Section */}
                  <div style={{ padding: '0 16px' }}>
                    <span style={{ fontSize: '9.5px', fontWeight: 'bold', color: '#8c7e73', letterSpacing: '0.8px', display: 'block', marginBottom: '6px' }}>
                      ABOUT
                    </span>
                    <p style={{ margin: 0, fontSize: '12px', color: '#5d4037', lineHeight: 1.45 }}>
                      Fourth-generation purohit trained at Sringeri. Specialises in Vedic homas, weddings and griha pravesh. Available for on-site & online pooja.
                    </p>
                  </div>

                  {/* LANGUAGES Section */}
                  <div style={{ padding: '0 16px' }}>
                    <span style={{ fontSize: '9.5px', fontWeight: 'bold', color: '#8c7e73', letterSpacing: '0.8px', display: 'block', marginBottom: '8px' }}>
                      LANGUAGES
                    </span>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      {['Kannada', 'Sanskrit', 'English', 'Tamil'].map(lang => (
                        <span key={lang} style={{ fontSize: '11.5px', backgroundColor: 'white', border: '1px solid #ebdcd0', color: '#2b1c12', padding: '6px 14px', borderRadius: '20px', fontWeight: '500' }}>
                          {lang}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* CREDENTIALS Section */}
                  <div style={{ padding: '0 16px' }}>
                    <span style={{ fontSize: '9.5px', fontWeight: 'bold', color: '#8c7e73', letterSpacing: '0.8px', display: 'block', marginBottom: '8px' }}>
                      CREDENTIALS
                    </span>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {[
                        '✓ Veda Bhushana · Sringeri Peetham',
                        '✓ Ghanapathi certification (2008)',
                        '✓ Purohit Sangha member #4421'
                      ].map((cred, idx) => (
                        <div key={idx} style={{ backgroundColor: '#f7efe6', borderRadius: '16px', padding: '10px 14px', fontSize: '11.5px', color: '#2b1c12', fontWeight: '500' }}>
                          {cred}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* POOJAS OFFERED Section */}
                  <div style={{ padding: '0 16px 20px 16px' }}>
                    <span style={{ fontSize: '9.5px', fontWeight: 'bold', color: '#8c7e73', letterSpacing: '0.8px', display: 'block', marginBottom: '8px' }}>
                      POOJAS OFFERED
                    </span>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {[
                        { name: 'Satyanarayana Pooja', sub: '~ 2h 30m · ★ 4.9 (312)' },
                        { name: 'Griha Pravesh', sub: '~ 3h · ★ 4.8 (188)' }
                      ].map((pj, i) => (
                        <div key={i} style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '20px', padding: '14px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <div>
                            <strong style={{ fontSize: '13px', color: '#2b1c12', display: 'block' }}>{pj.name}</strong>
                            <span style={{ fontSize: '10.5px', color: '#8c7e73', marginTop: '2px', display: 'block' }}>{pj.sub}</span>
                          </div>
                          <span style={{ fontSize: '11px', color: '#2e7d32', fontWeight: 'bold' }}>
                            Quote after review
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Fixed Action Footer Bar */}
                  <div style={{ position: 'sticky', bottom: 0, left: 0, right: 0, backgroundColor: 'white', borderTop: '1px solid #ebdcd0', padding: '12px 16px', display: 'flex', gap: '10px', zIndex: 20 }}>
                    <button 
                      onClick={() => setChatOpen(true)}
                      style={{ padding: '12px 20px', borderRadius: '24px', border: '1.5px solid #36211a', backgroundColor: 'white', color: '#36211a', fontWeight: 'bold', fontSize: '13px', cursor: 'pointer' }}
                    >
                      Chat
                    </button>
                    <button 
                      onClick={() => setHomeSubScreen('send-request')}
                      style={{ flex: 1, padding: '12px 20px', borderRadius: '24px', border: 'none', backgroundColor: '#36211a', color: 'white', fontWeight: 'bold', fontSize: '13.5px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', boxShadow: '0 4px 12px rgba(54, 33, 26, 0.25)' }}
                    >
                      Send booking request →
                    </button>
                  </div>
                </div>
              )}

              {/* Sub Screen 08: SEND REQUEST */}
              {homeSubScreen === 'send-request' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', paddingTop: '8px' }}>
                  {/* Header */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <button onClick={() => setHomeSubScreen('purohit-profile')} style={{ border: 'none', background: 'none', fontSize: '18px', cursor: 'pointer', color: '#2b1c12' }}>←</button>
                    <h2 style={{ fontSize: '20px', fontFamily: 'Playfair Display, serif', fontWeight: 'bold', color: '#2b1c12', margin: 0 }}>
                      Request pooja
                    </h2>
                  </div>

                  {/* SENDING TO Card */}
                  <div style={{ background: '#3d2119', borderRadius: '20px', padding: '16px', color: 'white', display: 'flex', gap: '12px', alignItems: 'center', boxShadow: '0 4px 12px rgba(61, 33, 25, 0.2)' }}>
                    <div style={{ width: '46px', height: '46px', borderRadius: '50%', border: '2px solid #c4a275', overflow: 'hidden', flexShrink: 0, backgroundColor: '#f2ebe1' }}>
                      <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80" alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <span style={{ fontSize: '9.5px', color: '#c4a275', fontWeight: 'bold', letterSpacing: '0.8px', display: 'block' }}>SENDING TO</span>
                      <strong style={{ fontSize: '15px', color: 'white', display: 'block', margin: '1px 0' }}>Pt. Anantha Sharma</strong>
                      <span style={{ fontSize: '10.5px', color: '#d4c4b5' }}>Usually replies in 15 min</span>
                    </div>
                  </div>

                  {/* Form Field Cards */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {[
                      { label: 'POOJA', val: 'Satyanarayana Pooja' },
                      { label: 'DATE & TIME', val: 'Sat 12 Jul, 8:30 AM' },
                      { label: 'ADDRESS', val: '42, 5th Block, Jayanagar' },
                      { label: 'MODE', val: 'On-site (also available online)' },
                      { label: 'SAMAGRI', val: 'Order from Gurupadakam store' },
                      { label: 'NOTES TO PUROHIT', val: 'Please explain each step in Kannada, family of 6.' }
                    ].map((f, idx) => (
                      <div key={idx} style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '20px', padding: '12px 16px', boxShadow: '0 4px 12px rgba(54, 33, 26, 0.04)' }}>
                        <span style={{ fontSize: '9px', fontWeight: 'bold', color: '#8c7e73', letterSpacing: '0.8px', display: 'block', marginBottom: '2px' }}>
                          {f.label}
                        </span>
                        <strong style={{ fontSize: '12.5px', color: '#2b1c12' }}>{f.val}</strong>
                      </div>
                    ))}
                  </div>

                  {/* Dashed Flow Callout Box */}
                  <div style={{ backgroundColor: '#f9f5ee', border: '1.5px dashed #d9ccb9', borderRadius: '20px', padding: '14px 16px' }}>
                    <p style={{ margin: 0, fontSize: '11px', color: '#5d4037', lineHeight: 1.45 }}>
                      <strong>Flow:</strong> Purohit reviews ➔ may propose changes ➔ you both confirm on call ➔ final confirmed list is locked and shared with you both.
                    </p>
                  </div>

                  {/* Primary Action Button */}
                  <button 
                    onClick={() => setHomeSubScreen('booking-confirmed')}
                    style={{
                      width: '100%',
                      padding: '14px 20px',
                      borderRadius: '24px',
                      backgroundColor: '#b88344',
                      color: 'white',
                      border: 'none',
                      fontWeight: 'bold',
                      fontSize: '13.5px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      boxShadow: '0 4px 14px rgba(184, 131, 68, 0.3)',
                      marginTop: '4px',
                      marginBottom: '16px'
                    }}
                  >
                    Send request to purohit →
                  </button>
                </div>
              )}

              {/* Sub Screen 09: CONFIRMED + ARRANGEMENTS */}
              {homeSubScreen === 'booking-confirmed' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', paddingTop: '8px' }}>
                  {/* Forest Green Header Banner */}
                  <div style={{ backgroundColor: '#0b4d37', borderRadius: '24px', padding: '22px 20px', color: 'white', boxShadow: '0 8px 20px rgba(11, 77, 55, 0.25)' }}>
                    <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'white', color: '#0b4d37', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '18px', marginBottom: '12px' }}>
                      ✓
                    </div>
                    <h2 style={{ fontSize: '22px', fontFamily: 'Playfair Display, serif', fontWeight: 'normal', margin: '0 0 4px 0', color: 'white' }}>
                      Booking confirmed
                    </h2>
                    <span style={{ fontSize: '11px', color: '#a3d9c9' }}>
                      Booking ID · GPK-2026-04821
                    </span>
                  </div>

                  {/* YOUR PUROHIT Card */}
                  <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '24px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
                    <span style={{ fontSize: '9.5px', fontWeight: 'bold', color: '#8c7e73', letterSpacing: '0.8px' }}>YOUR PUROHIT</span>
                    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                      <div style={{ width: '50px', height: '50px', borderRadius: '50%', overflow: 'hidden', backgroundColor: '#f2ebe1', flexShrink: 0 }}>
                        <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80" alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      </div>
                      <div>
                        <strong style={{ fontSize: '15px', color: '#2b1c12', display: 'block' }}>Pt. Anantha Sharma</strong>
                        <span style={{ fontSize: '11px', color: '#70665c' }}>Purohit ID · PUR-1027</span>
                      </div>
                    </div>

                    <div style={{ backgroundColor: '#f7efe6', borderRadius: '14px', padding: '10px 14px', display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#2b1c12', fontWeight: '500' }}>
                      <span>Mobile: <strong>+91 98450 33221</strong></span>
                      <span>Email: <strong>anantha@gpk.in</strong></span>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
                      <button style={{ backgroundColor: '#36211a', color: 'white', border: 'none', borderRadius: '18px', padding: '8px', fontSize: '11.5px', fontWeight: 'bold', cursor: 'pointer' }}>Call</button>
                      <button onClick={() => setChatOpen(true)} style={{ backgroundColor: 'white', border: '1px solid #36211a', color: '#36211a', borderRadius: '18px', padding: '8px', fontSize: '11.5px', fontWeight: 'bold', cursor: 'pointer' }}>Chat</button>
                      <button style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', color: '#36211a', borderRadius: '18px', padding: '8px', fontSize: '11.5px', fontWeight: 'bold', cursor: 'pointer' }}>Email</button>
                    </div>
                  </div>

                  {/* FINAL CONFIRMED LIST Card */}
                  <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '24px', padding: '18px', display: 'flex', flexDirection: 'column', gap: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
                    <span style={{ fontSize: '9.5px', fontWeight: 'bold', color: '#8c7e73', letterSpacing: '0.8px' }}>FINAL CONFIRMED LIST</span>
                    
                    {[
                      { k: 'Pooja', v: 'Satyanarayana Pooja' },
                      { k: 'Date', v: 'Sat 12 Jul · 8:30 AM' },
                      { k: 'Duration', v: '~ 2h 30m' },
                      { k: 'Address', v: '42, 5th Block, Jayanagar' },
                      { k: 'Dakshina', v: 'As mutually agreed on call' },
                      { k: 'Samagri', v: 'Delivered by store · order #ST-4488', isLink: true }
                    ].map((item, idx) => (
                      <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0', borderBottom: idx < 5 ? '1px dashed #ebdcd0' : 'none', fontSize: '12px' }}>
                        <span style={{ color: '#70665c' }}>{item.k}</span>
                        {item.isLink ? (
                          <span onClick={() => setHomeSubScreen('samagri-tracking')} style={{ color: '#2e7d32', fontWeight: 'bold', cursor: 'pointer', textDecoration: 'underline' }}>
                            {item.v}
                          </span>
                        ) : (
                          <strong style={{ color: '#2b1c12' }}>{item.v}</strong>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* OTHER ARRANGEMENTS Box */}
                  <div style={{ backgroundColor: '#f9f5ee', border: '1px solid #ebdcd0', borderRadius: '24px', padding: '18px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '9.5px', fontWeight: 'bold', color: '#8c7e73', letterSpacing: '0.8px' }}>OTHER ARRANGEMENTS</span>
                      <span style={{ fontSize: '10px', backgroundColor: '#e8f5e9', color: '#2e7d32', padding: '2px 8px', borderRadius: '10px', fontWeight: 'bold' }}>2/8</span>
                    </div>
                    <p style={{ margin: 0, fontSize: '11px', color: '#5d4037', lineHeight: 1.4 }}>
                      Tap items you've already arranged — we'll help with the rest.
                    </p>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginTop: '4px' }}>
                      {[
                        { label: 'Flowers & Garland', checked: true },
                        { label: 'Gold & Silver items', checked: true },
                        { label: 'Catering', checked: false },
                        { label: 'Photography', checked: false },
                        { label: 'Event mgmt', checked: false },
                        { label: 'Vedic Samagri', checked: true }
                      ].map((arr, i) => (
                        <div key={i} style={{ backgroundColor: arr.checked ? '#e8f5e9' : 'white', border: arr.checked ? '1px solid #a5d6a7' : '1px solid #ebdcd0', borderRadius: '16px', padding: '8px 12px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '11px', fontWeight: '500', color: '#2b1c12', cursor: 'pointer' }}>
                          <span>{arr.checked ? '✓' : '◯'}</span>
                          <span>{arr.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Sub Screen 10: SAMAGRI TRACKING */}
              {homeSubScreen === 'samagri-tracking' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', paddingTop: '8px' }}>
                  {/* Header */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <button onClick={() => setHomeSubScreen('booking-confirmed')} style={{ border: 'none', background: 'none', fontSize: '18px', cursor: 'pointer', color: '#2b1c12' }}>←</button>
                    <div>
                      <h2 style={{ fontSize: '18px', fontFamily: 'Playfair Display, serif', fontWeight: 'bold', color: '#2b1c12', margin: 0 }}>
                        Track samagri order
                      </h2>
                      <span style={{ fontSize: '10.5px', color: '#70665c' }}>Order #ST-4488 · Sat 12 Jul</span>
                    </div>
                  </div>

                  {/* Live GPS Map Card */}
                  <div style={{ height: '140px', backgroundColor: '#e8f5e9', borderRadius: '24px', border: '1px solid #c8e6c9', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {/* Decorative Grid Lines */}
                    <div style={{ position: 'absolute', inset: 0, opacity: 0.15, backgroundImage: 'radial-gradient(#2e7d32 1px, transparent 1px)', backgroundSize: '16px 16px' }}></div>
                    
                    {/* Delivery Scooter Icon */}
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#36211a', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', boxShadow: '0 4px 10px rgba(0,0,0,0.15)', zIndex: 2 }}>
                      🛵
                    </div>

                    {/* Floating 18 min away Pill */}
                    <div style={{ position: 'absolute', bottom: '12px', right: '12px', backgroundColor: 'white', color: '#2b1c12', fontSize: '11px', fontWeight: 'bold', padding: '6px 12px', borderRadius: '16px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', zIndex: 3 }}>
                      18 min away
                    </div>
                  </div>

                  {/* Live Tracking Timeline Card */}
                  <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '24px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
                    {[
                      { title: 'Order placed', time: '9:12 AM', done: true },
                      { title: 'Store confirmed · Shri Krishna Samagri', time: '9:20 AM', done: true },
                      { title: 'Packed', time: '10:04 AM', done: true },
                      { title: 'Out for delivery · Ravi', time: '11:30 AM', done: true, active: true },
                      { title: 'Delivered', time: 'Expected 12:30 PM', done: false }
                    ].map((step, idx) => (
                      <div key={idx} style={{ display: 'flex', gap: '12px', position: 'relative' }}>
                        {/* Vertical line connecting nodes */}
                        {idx < 4 && (
                          <div style={{ position: 'absolute', left: '7px', top: '16px', bottom: '-16px', width: '2px', backgroundColor: step.done ? '#4caf50' : '#e0e0e0' }}></div>
                        )}
                        
                        {/* Node Icon */}
                        <div style={{ width: '16px', height: '16px', borderRadius: '50%', backgroundColor: step.done ? '#4caf50' : '#e0e0e0', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', zIndex: 2, flexShrink: 0, marginTop: '2px' }}>
                          {step.done ? '✓' : ''}
                        </div>

                        <div>
                          <strong style={{ fontSize: '12.5px', color: step.active ? '#2e7d32' : '#2b1c12', display: 'block' }}>{step.title}</strong>
                          <span style={{ fontSize: '10px', color: '#8c7e73' }}>{step.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Action Button */}
                  <button 
                    style={{
                      width: '100%',
                      padding: '14px 20px',
                      borderRadius: '24px',
                      backgroundColor: 'white',
                      color: '#36211a',
                      border: '1.5px solid #36211a',
                      fontWeight: 'bold',
                      fontSize: '13.5px',
                      cursor: 'pointer',
                      marginTop: '4px',
                      marginBottom: '16px'
                    }}
                  >
                    Call delivery partner
                  </button>
                </div>
              )}

              {/* Sub Screen 13: DEVOTEE SWAP NOTICE */}
              {homeSubScreen === 'devotee-swap-notice' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', paddingTop: '8px' }}>
                  {/* Header */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <button onClick={() => setHomeSubScreen('main')} style={{ border: 'none', background: 'none', fontSize: '18px', cursor: 'pointer', color: '#2b1c12' }}>←</button>
                    <h2 style={{ fontSize: '20px', fontFamily: 'Playfair Display, serif', fontWeight: 'bold', color: '#2b1c12', margin: 0 }}>
                      Devotee Swap Notice
                    </h2>
                  </div>

                  {/* Vibrant Amber Header Banner */}
                  <div style={{ backgroundColor: '#d97706', borderRadius: '24px', padding: '22px 20px', color: 'white', boxShadow: '0 8px 20px rgba(217, 119, 6, 0.25)' }}>
                    <span style={{ fontSize: '9.5px', color: '#fef3c7', fontWeight: 'bold', letterSpacing: '0.8px', display: 'block', marginBottom: '4px' }}>
                      SWAP REQUEST
                    </span>
                    <h2 style={{ fontSize: '20px', fontFamily: 'Playfair Display, serif', fontWeight: 'normal', margin: '0 0 4px 0', color: 'white' }}>
                      Your purohit had to swap this pooja
                    </h2>
                    <span style={{ fontSize: '11px', color: '#fde68a' }}>
                      Griha Pravesh · Today 12:00 PM
                    </span>
                  </div>

                  {/* REASON FROM PT. ANANTHA Card */}
                  <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '20px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <span style={{ fontSize: '9.5px', fontWeight: 'bold', color: '#8c7e73', letterSpacing: '0.8px' }}>
                      REASON FROM PT. ANANTHA
                    </span>
                    <p style={{ margin: 0, fontSize: '12px', color: '#5d4037', fontStyle: 'italic', lineHeight: 1.45 }}>
                      "Family emergency — travelling out of station. Deeply sorry."
                    </p>
                  </div>

                  {/* REPLACEMENT PUROHIT Card */}
                  <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '24px', padding: '18px', display: 'flex', flexDirection: 'column', gap: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
                    <span style={{ fontSize: '9.5px', fontWeight: 'bold', color: '#8c7e73', letterSpacing: '0.8px' }}>
                      REPLACEMENT PUROHIT
                    </span>
                    
                    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                      <div style={{ width: '54px', height: '54px', borderRadius: '50%', overflow: 'hidden', backgroundColor: '#f2ebe1', flexShrink: 0 }}>
                        <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80" alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      </div>
                      <div>
                        <strong style={{ fontSize: '15px', color: '#2b1c12', display: 'block' }}>Pt. Vaidyanatha Iyer</strong>
                        <span style={{ fontSize: '11px', color: '#70665c', display: 'block' }}>PUR-1183 · 4.8★ · 18 yrs</span>
                        <span style={{ fontSize: '10px', color: '#8c7e73', display: 'block' }}>Tamil · Telugu · Sanskrit</span>
                      </div>
                    </div>

                    <div style={{ backgroundColor: '#f7efe6', borderRadius: '14px', padding: '10px 14px', display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#2b1c12', fontWeight: '500' }}>
                      <span>Mobile: <strong>+91 98450 66112</strong></span>
                      <span>Email: <strong>vaidya@gpk.in</strong></span>
                    </div>

                    <div style={{ backgroundColor: '#e8f5e9', color: '#2e7d32', padding: '10px 14px', borderRadius: '14px', fontSize: '11px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span>📞</span>
                      <span>They will call you in the next few minutes to confirm.</span>
                    </div>
                  </div>

                  {/* 2 Action Buttons */}
                  <div style={{ display: 'flex', gap: '10px', marginBottom: '16px' }}>
                    <button 
                      onClick={() => alert('Swap rejected. Our team will contact you.')}
                      style={{
                        flex: 1,
                        padding: '14px',
                        borderRadius: '24px',
                        backgroundColor: 'white',
                        color: '#36211a',
                        border: '1.5px solid #36211a',
                        fontWeight: 'bold',
                        fontSize: '13px',
                        cursor: 'pointer'
                      }}
                    >
                      Reject swap
                    </button>
                    <button 
                      onClick={() => { alert('Replacement accepted!'); setHomeSubScreen('main'); }}
                      style={{
                        flex: 1,
                        padding: '14px',
                        borderRadius: '24px',
                        backgroundColor: '#36211a',
                        color: 'white',
                        border: 'none',
                        fontWeight: 'bold',
                        fontSize: '13px',
                        cursor: 'pointer',
                        boxShadow: '0 4px 12px rgba(54, 33, 26, 0.25)'
                      }}
                    >
                      Accept replacement
                    </button>
                  </div>
                </div>
              )}

              {/* Sub Screen 15: STORE DETAIL + CART */}
              {homeSubScreen === 'store-detail' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', paddingTop: '4px', position: 'relative', minHeight: '100%' }}>
                  {/* Header */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <button onClick={() => setHomeSubScreen('main')} style={{ border: 'none', background: 'white', width: '36px', height: '36px', borderRadius: '50%', fontSize: '18px', cursor: 'pointer', color: '#2b1c12', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 6px rgba(0,0,0,0.1)' }}>←</button>
                  </div>

                  {/* Hero Card */}
                  <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '24px', padding: '18px', display: 'flex', flexDirection: 'column', gap: '6px', boxShadow: '0 4px 14px rgba(54, 33, 26, 0.04)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <h2 style={{ fontSize: '20px', fontFamily: 'Playfair Display, serif', fontWeight: 'bold', color: '#2b1c12', margin: 0 }}>
                        {currentStore?.name || 'Shri Krishna Samagri'}
                      </h2>
                      <span style={{ fontSize: '11px', backgroundColor: '#e8f5e9', color: '#2e7d32', padding: '4px 10px', borderRadius: '12px', fontWeight: 'bold' }}>
                        {currentStore?.rating || '4.8 ★'}
                      </span>
                    </div>
                    <span style={{ fontSize: '11.5px', color: '#70665c' }}>
                      {currentStore?.details || '2.4 km · 20-30 min · Free delivery over ₹300'}
                    </span>
                  </div>

                  {/* Category Chips */}
                  <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '2px' }} className="custom-scroll">
                    {[
                      { id: 'flowers', label: 'Flowers' },
                      { id: 'kits', label: 'Kits' },
                      { id: 'idols', label: 'Idols' },
                      { id: 'oils', label: 'Oils' },
                      { id: 'copper', label: 'Copper' }
                    ].map((c, idx) => (
                      <button
                        key={c.id}
                        style={{
                          padding: '6px 14px',
                          borderRadius: '20px',
                          backgroundColor: idx === 0 ? '#36211a' : 'white',
                          color: idx === 0 ? 'white' : '#70665c',
                          border: idx === 0 ? 'none' : '1px solid #ebdcd0',
                          fontWeight: 'bold',
                          fontSize: '11px',
                          whiteSpace: 'nowrap',
                          cursor: 'pointer'
                        }}
                      >
                        {c.label}
                      </button>
                    ))}
                  </div>

                  {/* 2-Column Product Grid */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', paddingBottom: '80px' }}>
                    {[
                      { name: 'Marigold Garland', price: 80, img: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=300&q=80' },
                      { name: 'Ganesh Puja Kit', price: 450, img: 'https://images.unsplash.com/photo-1608985580556-96a6669c5e3d?auto=format&fit=crop&w=300&q=80' },
                      { name: 'Til Oil 500ml', price: 220, img: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=300&q=80' },
                      { name: 'Camphor Pack', price: 60, img: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=300&q=80' }
                    ].map((p, idx) => (
                      <div key={idx} style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '22px', overflow: 'hidden', padding: '12px', display: 'flex', flexDirection: 'column', gap: '8px', boxShadow: '0 3px 10px rgba(54, 33, 26, 0.04)' }}>
                        <div style={{ height: '110px', backgroundColor: '#f9f5ee', borderRadius: '16px', overflow: 'hidden' }}>
                          <img src={p.img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                        <strong style={{ fontSize: '13px', color: '#2b1c12' }}>{p.name}</strong>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                          <strong style={{ fontSize: '14px', color: '#2b1c12' }}>₹{p.price}</strong>
                          <button 
                            onClick={() => alert(`Added ${p.name} to cart`)}
                            style={{ padding: '4px 14px', borderRadius: '16px', border: '1.5px solid #36211a', backgroundColor: 'white', color: '#36211a', fontWeight: 'bold', fontSize: '11px', cursor: 'pointer' }}
                          >
                            ADD
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Fixed Bottom Dark Cart Bar */}
                  <div style={{ position: 'fixed', bottom: '20px', left: '16px', right: '16px', backgroundColor: '#36211a', borderRadius: '24px', padding: '14px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'white', zIndex: 100, boxShadow: '0 8px 24px rgba(54, 33, 26, 0.35)' }}>
                    <div>
                      <span style={{ fontSize: '10.5px', color: '#d4c4b5', display: 'block' }}>2 items</span>
                      <strong style={{ fontSize: '18px', color: 'white' }}>₹530</strong>
                    </div>
                    <button 
                      onClick={() => { setHomeSubScreen('samagri-tracking'); }}
                      style={{ backgroundColor: '#c99354', color: '#36211a', border: 'none', borderRadius: '20px', padding: '10px 20px', fontWeight: 'bold', fontSize: '13px', cursor: 'pointer' }}
                    >
                      VIEW CART →
                    </button>
                  </div>
                </div>
              )}

              {/* Sub Screen 16: LIVE DARSHAN */}
              {homeSubScreen === 'darshan' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', paddingTop: '4px', backgroundColor: '#160e0a', margin: '-12px -16px -80px -16px', padding: '16px 16px 90px 16px', minHeight: '100%' }}>
                  {/* Header */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <h2 style={{ fontSize: '22px', fontFamily: 'Playfair Display, serif', fontWeight: 'bold', color: 'white', margin: 0 }}>
                        Live Darshan
                      </h2>
                      <span style={{ fontSize: '11px', color: '#d4c4b5' }}>18 poojas streaming now</span>
                    </div>
                    <button onClick={() => setHomeSubScreen('main')} style={{ border: 'none', background: 'rgba(255,255,255,0.1)', color: 'white', width: '36px', height: '36px', borderRadius: '50%', fontSize: '16px', cursor: 'pointer' }}>←</button>
                  </div>

                  {/* Stream Cards */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {[
                      { title: 'Rudra Homa · Pt. Vaidyanatha', viewers: '1.2k', img: 'https://images.unsplash.com/photo-1608985580556-96a6669c5e3d?auto=format&fit=crop&w=600&q=80' },
                      { title: 'Satyanarayana · Pt. Anantha', viewers: '482', img: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=600&q=80' },
                      { title: 'Ganapathi Homa · Pt. Krishnamurthy', viewers: '310', img: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80' }
                    ].map((st, idx) => (
                      <div key={idx} style={{ backgroundColor: '#2b1d16', border: '1px solid #3f2a20', borderRadius: '24px', overflow: 'hidden', boxShadow: '0 6px 18px rgba(0,0,0,0.4)' }}>
                        {/* Video Frame */}
                        <div style={{ height: '170px', position: 'relative', backgroundColor: '#36211a' }}>
                          <img src={st.img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.85 }} />
                          
                          {/* LIVE Badge */}
                          <span style={{ position: 'absolute', top: '12px', left: '12px', backgroundColor: '#d32f2f', color: 'white', fontSize: '9px', fontWeight: 'bold', padding: '3px 8px', borderRadius: '8px', letterSpacing: '0.5px' }}>
                            🔴 LIVE
                          </span>

                          {/* Viewers Badge */}
                          <span style={{ position: 'absolute', bottom: '12px', right: '12px', backgroundColor: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(4px)', color: 'white', fontSize: '10px', padding: '4px 10px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                            👁 {st.viewers}
                          </span>
                        </div>

                        {/* Title Bar */}
                        <div style={{ padding: '14px 16px' }}>
                          <strong style={{ fontSize: '14px', color: 'white' }}>{st.title}</strong>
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

            {/* Slide 1: Pandits / Best-fit Purohits (0 6 b) */}
            <div className="custom-scroll" style={{ width: '25%', height: '100%', overflowY: 'auto', padding: '0 16px 90px 16px', boxSizing: 'border-box' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {/* Header */}
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '2px' }}>
                    <button onClick={() => setActiveTab('home')} style={{ border: 'none', background: 'none', fontSize: '18px', cursor: 'pointer', color: '#2b1c12' }}>←</button>
                    <h2 style={{ fontSize: '22px', fontFamily: 'Playfair Display, serif', fontWeight: 'bold', color: '#2b1c12', margin: 0 }}>
                      Best-fit Purohits
                    </h2>
                  </div>
                  <span style={{ fontSize: '11px', color: '#70665c', display: 'block', marginLeft: '26px' }}>
                    For · Griha Pravesh · Jayanagar · Kannada
                  </span>
                </div>

                {/* Filter Pills */}
                <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px' }} className="custom-scroll">
                  {['Best fit', 'Nearest', 'Top rated', 'Available now'].map((filter, i) => (
                    <button 
                      key={filter}
                      style={{
                        padding: '8px 16px',
                        borderRadius: '20px',
                        backgroundColor: i === 0 ? '#36211a' : 'white',
                        color: i === 0 ? 'white' : '#70665c',
                        border: i === 0 ? 'none' : '1px solid #ebdcd0',
                        fontWeight: 'bold',
                        fontSize: '11.5px',
                        whiteSpace: 'nowrap',
                        cursor: 'pointer'
                      }}
                    >
                      {filter}
                    </button>
                  ))}
                </div>

                {/* Purohit Cards List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {[
                    {
                      id: 'pur-1',
                      name: 'Pt. Anantha Sharma',
                      rating: '4.9 ★',
                      exp: '22 yrs · Rig Veda',
                      langs: 'Kannada · Sanskrit · English',
                      match: '98% match',
                      online: true,
                      poojas: ['Satyanarayana', 'Griha Pravesh', 'Ganapathi Homa'],
                      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80'
                    },
                    {
                      id: 'pur-2',
                      name: 'Pt. Vaidyanatha Iyer',
                      rating: '4.8 ★',
                      exp: '18 yrs · Rig Veda',
                      langs: 'Tamil · Telugu · Sanskrit',
                      match: '94% match',
                      online: true,
                      poojas: ['Rudra Homa', 'Navagraha', 'Wedding'],
                      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80'
                    },
                    {
                      id: 'pur-3',
                      name: 'Pt. Krishnamurthy',
                      rating: '4.7 ★',
                      exp: '12 yrs · Rig Veda',
                      langs: 'Telugu · Hindi',
                      match: '89% match',
                      online: false,
                      poojas: ['Ganapathi Homa', 'Vastu Shanti'],
                      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80'
                    }
                  ].map(p => (
                    <div key={p.id} onClick={() => { setActiveTab('home'); setHomeSubScreen('purohit-profile'); }} style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '24px', padding: '16px', boxShadow: '0 2px 8px rgba(0,0,0,0.02)', cursor: 'pointer' }}>
                      {/* Top Info */}
                      <div style={{ display: 'flex', gap: '12px', marginBottom: '12px' }}>
                        <div style={{ width: '64px', height: '64px', borderRadius: '20px', backgroundColor: '#f2ebe1', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, overflow: 'hidden' }}>
                          <img src={p.avatar} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                        <div style={{ flex: 1 }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <strong style={{ fontSize: '15px', color: '#2b1c12' }}>{p.name}</strong>
                            <span style={{ fontSize: '10.5px', backgroundColor: '#e8f5e9', color: '#2e7d32', padding: '3px 8px', borderRadius: '12px', fontWeight: 'bold' }}>
                              {p.rating}
                            </span>
                          </div>
                          <span style={{ fontSize: '11px', color: '#70665c', display: 'block', marginTop: '2px' }}>
                            {p.exp}
                          </span>
                          <span style={{ fontSize: '10px', color: '#8c7e73', display: 'block', marginTop: '1px' }}>
                            {p.langs}
                          </span>
                          <div style={{ display: 'flex', gap: '6px', marginTop: '8px' }}>
                            <span style={{ fontSize: '10px', backgroundColor: '#e8f5e9', color: '#2e7d32', padding: '3px 8px', borderRadius: '12px', fontWeight: 'bold' }}>
                              ✓ {p.match}
                            </span>
                            {p.online && (
                              <span style={{ fontSize: '10px', backgroundColor: '#f5efe6', color: '#2b1c12', padding: '3px 8px', borderRadius: '12px', fontWeight: 'bold' }}>
                                Online pooja ✓
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Poojas Offered */}
                      <div style={{ borderTop: '1px solid #f2ebe1', paddingTop: '10px', marginTop: '10px' }}>
                        <span style={{ fontSize: '9px', fontWeight: 'bold', color: '#8c7e73', letterSpacing: '0.8px', display: 'block', marginBottom: '6px' }}>
                          POOJAS OFFERED
                        </span>
                        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '10px' }}>
                          {p.poojas.map(pj => (
                            <span key={pj} style={{ fontSize: '10.5px', backgroundColor: '#f5efe6', color: '#2b1c12', padding: '4px 10px', borderRadius: '12px', fontWeight: '500' }}>
                              {pj}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Dakshina call note */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '10.5px', color: '#2e7d32', backgroundColor: '#f4fbf7', padding: '8px 10px', borderRadius: '10px' }}>
                        <span>💬</span>
                        <span>Dakshina discussed & agreed on the confirmation call — no hidden fee</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Slide 2: Stores (SCREEN 14: STORES · 3 TABS) */}
            <div className="custom-scroll" style={{ width: '25%', height: '100%', overflowY: 'auto', padding: '12px 12px 90px 12px', boxSizing: 'border-box' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {/* Header */}
                <div>
                  <h2 style={{ fontSize: '20px', fontFamily: 'Playfair Display, serif', fontWeight: 'bold', color: '#2b1c12', margin: 0 }}>
                    Pooja Stores
                  </h2>
                  <span style={{ fontSize: '11px', color: '#70665c' }}>Delivering to Jayanagar · 20-30 min</span>
                </div>

                {/* 3 Main Tabs: Pooja Store · Flowers · Nadaswaram */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '6px', backgroundColor: '#f5efe6', borderRadius: '24px', padding: '4px' }}>
                  {[
                    { id: 'pooja', label: 'Pooja Store', icon: '🕉' },
                    { id: 'flowers', label: 'Flowers', icon: '🌸' },
                    { id: 'nadaswaram', label: 'Nadaswaram', icon: '🎵' }
                  ].map(tab => {
                    const isActive = storeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setStoreTab(tab.id)}
                        style={{
                          padding: '8px 4px',
                          borderRadius: '20px',
                          border: 'none',
                          backgroundColor: isActive ? '#36211a' : 'transparent',
                          color: isActive ? 'white' : '#70665c',
                          fontWeight: 'bold',
                          fontSize: '10.5px',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '4px',
                          boxShadow: isActive ? '0 2px 6px rgba(54, 33, 26, 0.2)' : 'none'
                        }}
                      >
                        <span>{tab.icon}</span>
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Category Filter Chips */}
                <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '2px' }} className="custom-scroll">
                  {[
                    { id: 'all', label: 'All' },
                    { id: 'kits', label: 'Samagri kits' },
                    { id: 'idols', label: 'Idols' },
                    { id: 'oils', label: 'Oils' },
                    { id: 'copper', label: 'Copper' }
                  ].map(c => {
                    const isActive = storeCategory === c.id;
                    return (
                      <button
                        key={c.id}
                        onClick={() => setStoreCategory(c.id)}
                        style={{
                          padding: '6px 14px',
                          borderRadius: '20px',
                          backgroundColor: isActive ? '#36211a' : 'white',
                          color: isActive ? 'white' : '#70665c',
                          border: isActive ? 'none' : '1px solid #ebdcd0',
                          fontWeight: 'bold',
                          fontSize: '11px',
                          whiteSpace: 'nowrap',
                          cursor: 'pointer',
                          boxShadow: '0 2px 6px rgba(0,0,0,0.02)'
                        }}
                      >
                        {c.label}
                      </button>
                    );
                  })}
                </div>

                {/* Store Cards List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  {/* Store Card 1 (SPONSORED - Shri Krishna Samagri) */}
                  <div 
                    onClick={() => {
                      setCurrentStore({
                        name: 'Shri Krishna Samagri',
                        rating: '4.8 ★',
                        details: '2.4 km · 20-30 min · Free delivery over ₹300'
                      });
                      setHomeSubScreen('store-detail');
                    }}
                    style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '24px', overflow: 'hidden', cursor: 'pointer', boxShadow: '0 6px 18px rgba(54, 33, 26, 0.06)' }}
                  >
                    <div style={{ height: '140px', backgroundColor: '#f3e9dc', position: 'relative', overflow: 'hidden' }}>
                      <img src="https://images.unsplash.com/photo-1608985580556-96a6669c5e3d?auto=format&fit=crop&w=600&q=80" alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      <span style={{ position: 'absolute', top: '10px', right: '10px', backgroundColor: '#36211a', color: 'white', fontSize: '9px', fontWeight: 'bold', padding: '3px 8px', borderRadius: '10px', letterSpacing: '0.5px' }}>
                        SPONSORED
                      </span>
                    </div>
                    
                    <div style={{ padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <strong style={{ fontSize: '15px', color: '#2b1c12' }}>Shri Krishna Samagri</strong>
                        <span style={{ fontSize: '10.5px', backgroundColor: '#e8f5e9', color: '#2e7d32', padding: '3px 8px', borderRadius: '10px', fontWeight: 'bold' }}>
                          4.8 ★
                        </span>
                      </div>
                      <span style={{ fontSize: '11px', color: '#70665c' }}>Flowers · Oil · Incense · 2.4 km · 20-30 min</span>
                      
                      <div style={{ display: 'flex', gap: '6px', marginTop: '6px' }}>
                        <span style={{ fontSize: '9.5px', backgroundColor: '#f5efe6', color: '#5d4037', padding: '3px 8px', borderRadius: '8px', fontWeight: 'bold' }}>FLAT ₹50 OFF</span>
                        <span style={{ fontSize: '9.5px', backgroundColor: '#f5efe6', color: '#5d4037', padding: '3px 8px', borderRadius: '8px', fontWeight: 'bold' }}>FREE DELIVERY</span>
                      </div>
                    </div>
                  </div>

                  {/* Store Card 2 (Om Shanti Stores) */}
                  <div 
                    onClick={() => {
                      setCurrentStore({
                        name: 'Om Shanti Stores',
                        rating: '4.4 ★',
                        details: '5.1 km · 20-30 min · Idols & Frames'
                      });
                      setHomeSubScreen('store-detail');
                    }}
                    style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '24px', overflow: 'hidden', cursor: 'pointer', boxShadow: '0 4px 14px rgba(54, 33, 26, 0.04)' }}
                  >
                    <div style={{ height: '140px', backgroundColor: '#f3e9dc', position: 'relative', overflow: 'hidden' }}>
                      <img src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=600&q=80" alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    
                    <div style={{ padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <strong style={{ fontSize: '15px', color: '#2b1c12' }}>Om Shanti Stores</strong>
                        <span style={{ fontSize: '10.5px', backgroundColor: '#e8f5e9', color: '#2e7d32', padding: '3px 8px', borderRadius: '10px', fontWeight: 'bold' }}>
                          4.4 ★
                        </span>
                      </div>
                      <span style={{ fontSize: '11px', color: '#70665c' }}>Idols · Frames · Copper · 5.1 km · 20-30 min</span>
                    </div>
                  </div>

                  {/* Store Card 3 (Ganga Flowers) */}
                  <div 
                    onClick={() => {
                      setCurrentStore({
                        name: 'Ganga Flowers',
                        rating: '4.7 ★',
                        details: '1.2 km · 20-30 min · Fresh Flowers & Garlands'
                      });
                      setHomeSubScreen('store-detail');
                    }}
                    style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '24px', overflow: 'hidden', cursor: 'pointer', boxShadow: '0 4px 14px rgba(54, 33, 26, 0.04)' }}
                  >
                    <div style={{ height: '140px', backgroundColor: '#f3e9dc', position: 'relative', overflow: 'hidden' }}>
                      <img src="https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80" alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    
                    <div style={{ padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <strong style={{ fontSize: '15px', color: '#2b1c12' }}>Ganga Flowers</strong>
                        <span style={{ fontSize: '10.5px', backgroundColor: '#e8f5e9', color: '#2e7d32', padding: '3px 8px', borderRadius: '10px', fontWeight: 'bold' }}>
                          4.7 ★
                        </span>
                      </div>
                      <span style={{ fontSize: '11px', color: '#70665c' }}>Marigold · Jasmine · Rose · 1.2 km · 20-30 min</span>
                      
                      <div style={{ display: 'flex', gap: '6px', marginTop: '4px' }}>
                        <span style={{ fontSize: '9.5px', backgroundColor: '#f5efe6', color: '#5d4037', padding: '3px 8px', borderRadius: '8px', fontWeight: 'bold' }}>20% OFF</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Slide 3: Bookings */}
            <div className="custom-scroll" style={{ width: '25%', height: '100%', overflowY: 'auto', padding: '12px 12px 90px 12px', boxSizing: 'border-box' }}>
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

        {/* Bottom Navigation matching mockup */}
        <div style={{ backgroundColor: 'white', borderTop: '1px solid #ebdcd0', padding: '8px 0 12px 0', display: 'flex', justifyContent: 'space-around', alignItems: 'center', position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 10 }}>
          {[
            { id: 'home', label: 'HOME', icon: '🔴' },
            { id: 'purohits', label: 'PUROHITS', icon: '⭕' },
            { id: 'stores', label: 'STORES', icon: '⭕' },
            { id: 'darshan', label: 'LIVE', icon: '🔴' },
            { id: 'profile', label: 'YOU', icon: '⭕' }
          ].map(tab => {
            const isActive = activeTab === tab.id || (tab.id === 'home' && activeTab === 'home');
            return (
              <div 
                key={tab.id} 
                onClick={() => {
                  if (tab.id === 'darshan') setHomeSubScreen('darshan');
                  else if (tab.id === 'profile') setProfileModalOpen(true);
                  else setActiveTab(tab.id);
                }}
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px', cursor: 'pointer' }}
              >
                <span style={{ fontSize: '10px', color: isActive ? '#36211a' : '#a09488' }}>
                  {tab.icon}
                </span>
                <span style={{ fontSize: '8.5px', fontWeight: 'bold', color: isActive ? '#36211a' : '#a09488', letterSpacing: '0.5px' }}>
                  {tab.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <>
      {renderMobile()}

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
