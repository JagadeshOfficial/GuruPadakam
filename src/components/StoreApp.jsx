import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Store, ShoppingCart, Percent, Heart, Bell, AlertTriangle, 
  ArrowRight, ShieldCheck, DollarSign, CheckCircle2, User, Landmark,
  ListPlus, Phone, RefreshCw, Send, Check, Star, Calendar, FileText,
  MapPin, Clock, Camera, CheckSquare, XCircle, Info, ChevronRight, HelpCircle
} from 'lucide-react';

const itemImages = {
  'Haldi (Turmeric) - 50g': 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=150&auto=format&fit=crop&q=60',
  'Kumkum - 50g': 'https://images.unsplash.com/photo-1590590409347-1857a86c05a0?w=150&auto=format&fit=crop&q=60',
  'Coconuts': 'https://images.unsplash.com/photo-1584947935740-424a612543b5?w=150&auto=format&fit=crop&q=60',
  'Mango Leaves': 'https://images.unsplash.com/photo-1627914841983-000c010b9ad0?w=150&auto=format&fit=crop&q=60',
  'Betel Leaves & Nuts': 'https://images.unsplash.com/photo-1626497335299-fc7d90d7c757?w=150&auto=format&fit=crop&q=60',
  'Rice - 1kg': 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=150&auto=format&fit=crop&q=60',
  'Ghee - 250g': 'https://images.unsplash.com/photo-1589733901241-5e341b539427?w=150&auto=format&fit=crop&q=60',
  'Panchapatra & Uddharini (Brass)': 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=150&auto=format&fit=crop&q=60'
};

export default function StoreApp() {
  const { stores, setStores, bookings, setBookings, submitQuotation, toggleStoreBoost, notifications, setNotifications } = useApp();

  // AUTH STATE: splash, login, register, kyc, app
  const [storeAuthState, setStoreAuthState] = useState('splash');
  const [loggedInStoreId, setLoggedInStoreId] = useState('');
  const [selectedLoginStoreId, setSelectedLoginStoreId] = useState('store-1');

  // Find currently logged-in Store, or fallback to the selection during login/registration
  const myStore = stores.find(s => s.id === (loggedInStoreId || selectedLoginStoreId)) || stores[0];

  // Tab State: home, orders, inventory, settlements, reviews, profile, support, quotes
  const [activeTab, setActiveTab] = useState('home');
  const [notificationsModalOpen, setNotificationsModalOpen] = useState(false);
  const [storeIsOpen, setStoreIsOpen] = useState(true);

  // Authentication Fields
  const [loginMobile, setLoginMobile] = useState('+91 98000 11111');
  const [loginOtp, setLoginOtp] = useState(['4', '8', '2', '1', '•', '•']);
  const [otpSent, setOtpSent] = useState(false);
  const [resendTimer, setResendTimer] = useState(30);

  // Onboarding Wizard States
  const [regStep, setRegStep] = useState(1);
  const [regForm, setRegForm] = useState({
    storeName: 'Saraswati Spiritual Stores',
    ownerName: 'Ramachandra Bhat',
    mobile: '98000 44444',
    email: 'contact@saraswatistores.com',
    gstin: '',
    pan: 'ABCDE1234F',
    aadhaar: '1234 5678 9012',
    bankAccount: '998877665544',
    ifsc: 'SBIN0001234',
    upiId: 'saraswati@okaxis',
    address: 'No 42, Temple Road, Malleshwaram, Bengaluru',
    deliveryRadius: 10,
    operatingHours: '06:00 AM - 08:30 PM',
    categories: ['Pooja Samagri', 'Flowers', 'Brass Items'],
    logoUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=Saraswati&backgroundColor=e65100&textColor=ffffff&bold=true'
  });

  // Rejection handling simulated reason
  const [rejectionReason, setRejectionReason] = useState('GST documentation mismatch with PAN owner details.');

  // Inventory Management State
  const [itemPrices, setItemPrices] = useState({
    'Haldi (Turmeric) - 50g': 40,
    'Kumkum - 50g': 40,
    'Coconuts': 120,
    'Mango Leaves': 30,
    'Betel Leaves & Nuts': 50,
    'Rice - 1kg': 80,
    'Ghee - 250g': 240,
    'Panchapatra & Uddharini (Brass)': 490
  });
  const [itemStocks, setItemStocks] = useState({
    'Haldi (Turmeric) - 50g': 15,
    'Kumkum - 50g': 2, // low stock alert trigger!
    'Coconuts': 25,
    'Mango Leaves': 0, // out of stock
    'Betel Leaves & Nuts': 30,
    'Rice - 1kg': 4,  // low stock alert trigger!
    'Ghee - 250g': 12,
    'Panchapatra & Uddharini (Brass)': 3
  });
  const [festivalPricingActive, setFestivalPricingActive] = useState(false);

  // Quotation Form States
  const [submittingBookingId, setSubmittingBookingId] = useState(null);
  const [quotePrices, setQuotePrices] = useState({});
  const [deliveryFee, setDeliveryFee] = useState(50);

  // Order Detail & Lifecycle Tracking
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [deliveryMode, setDeliveryMode] = useState('platform'); // platform, own
  const [deliveryDriver, setDeliveryDriver] = useState({ name: 'Ramesh Kumar', phone: '+91 99112 23344', eta: '25 mins' });
  const [proofPhotoUploaded, setProofPhotoUploaded] = useState(false);

  // Timer for login OTP resend simulation
  useEffect(() => {
    let interval;
    if (otpSent && resendTimer > 0) {
      interval = setInterval(() => {
        setResendTimer(prev => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [otpSent, resendTimer]);

  const handlePriceChange = (item, val) => {
    setItemPrices(prev => ({ ...prev, [item]: parseInt(val) || 0 }));
  };

  const handleStockChange = (item, val) => {
    setItemStocks(prev => ({ ...prev, [item]: parseInt(val) || 0 }));
  };

  const handlePriceChangeForQuote = (item, val) => {
    setQuotePrices(prev => ({ ...prev, [item]: parseInt(val) || 0 }));
  };

  const handleSendQuote = (bookingId) => {
    submitQuotation(bookingId, myStore.id, quotePrices, deliveryFee);
    setSubmittingBookingId(null);
    alert('Quotation submitted successfully to the devotee!');
  };

  // Find bookings requesting quotations from this store
  const pendingQuotations = bookings.filter(b => b.status === 'Checklist Generated' && (!b.quotations[myStore.id] || !b.quotations[myStore.id].submitted));
  const activeOrders = bookings.filter(b => b.selectedStoreId === myStore.id && ['Advance Paid', 'Preparing', 'Out for Delivery'].includes(b.status));
  const completedOrders = bookings.filter(b => b.selectedStoreId === myStore.id && b.status === 'Ritual Completed');

  // Input styles
  const inputStyle = {
    width: '100%',
    padding: '12px 14px',
    borderRadius: '12px',
    border: '1.5px solid #ebdcd0',
    backgroundColor: '#faf8f5',
    fontSize: '14px',
    color: '#2b2620',
    outline: 'none',
    transition: 'all 0.2s ease',
    fontFamily: 'var(--font-body)'
  };

  const regInputStyle = {
    width: '100%',
    padding: '12px 14px',
    borderRadius: '12px',
    border: '1px solid rgba(255, 193, 7, 0.25)',
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    fontSize: '14px',
    color: '#ffcc80',
    outline: 'none',
    transition: 'all 0.2s ease',
    fontFamily: 'var(--font-body)'
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', backgroundColor: ['splash', 'login', 'register', 'kyc'].includes(storeAuthState) ? '#0d0703' : '#fdfcfb' }}>
      
      {/* 1. SPLASH LANDING SCREEN */}
      {storeAuthState === 'splash' && (
        <div className="splash-bg animate-slide-up" style={{ padding: '24px 20px', background: 'radial-gradient(circle at center, #231207 0%, #0d0703 100%)', display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', textAlign: 'center', color: '#ebdcd0' }}>
          <span style={{ fontSize: '48px', marginBottom: '16px', filter: 'drop-shadow(0 0 10px rgba(255,179,0,0.35))' }}>🏪</span>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '26px', fontWeight: '800', color: '#ffc107', margin: '0 0 10px 0' }}>Store Partner Portal</h1>
          <p style={{ fontSize: '13px', color: '#c9b9ad', margin: '0 auto 32px auto', maxWidth: '300px', lineHeight: '1.5' }}>
            List your spiritual store on GuruPadukam. Supply verified pooja samagri kits and reach thousands of devotees.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '100%', padding: '0 12px', marginBottom: '40px', textAlign: 'left' }}>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center', backgroundColor: '#1e1915', padding: '14px', borderRadius: '16px', border: '1px solid #3d3027' }}>
              <span style={{ fontSize: '22px' }}>📈</span>
              <div>
                <strong style={{ color: '#ffb300', fontSize: '13px', display: 'block' }}>4x Sales Potential</strong>
                <span style={{ fontSize: '11px', color: '#c9b9ad' }}>Receive direct quotation bids automatically when checklists are generated.</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center', backgroundColor: '#1e1915', padding: '14px', borderRadius: '16px', border: '1px solid #3d3027' }}>
              <span style={{ fontSize: '22px' }}>🔒</span>
              <div>
                <strong style={{ color: '#ffb300', fontSize: '13px', display: 'block' }}>Zero Payment Risk</strong>
                <span style={{ fontSize: '11px', color: '#c9b9ad' }}>Devotee pays in advance. Funds are secured in secure digital escrow.</span>
              </div>
            </div>
          </div>

          <button 
            onClick={() => setStoreAuthState('login')}
            className="btn-primary"
            style={{ 
              margin: '0 12px', 
              padding: '16px', 
              fontSize: '14px', 
              background: 'linear-gradient(135deg, #ffe082 0%, #ffc107 100%)', 
              color: '#3e0c05',
              border: 'none',
              fontWeight: '700',
              boxShadow: '0 4px 15px rgba(255, 193, 7, 0.22)'
            }}
          >
            Become a Partner
          </button>
        </div>
      )}

      {/* 2. LOGIN SCREEN */}
      {storeAuthState === 'login' && (
        <div className="splash-bg animate-slide-up" style={{ padding: '24px 20px', background: 'radial-gradient(circle at center, #231207 0%, #0d0703 100%)', display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%' }}>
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
              <Store size={24} color="#ffc107" />
            </div>

            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '22px', fontWeight: '700', marginBottom: '4px', color: '#ffc107' }}>
              Store Partner Login
            </h2>
            <div style={{ fontSize: '9px', backgroundColor: 'rgba(255,193,7,0.12)', color: '#ffc107', padding: '3px 8px', borderRadius: '4px', fontWeight: 'bold', marginBottom: '20px', letterSpacing: '0.5px' }}>
              SIGNING IN AS STORE PARTNER
            </div>

            <div style={{ width: '100%', textAlign: 'left' }}>
              
              {/* Registered Mobile Number */}
              <label style={{ fontSize: '10px', fontWeight: '700', color: '#ffcc80', display: 'block', marginBottom: '6px', letterSpacing: '0.8px', textTransform: 'uppercase' }}>Registered Mobile Number</label>
              <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
                <span style={{ padding: '12px 14px', backgroundColor: 'rgba(255,255,255,0.03)', borderRadius: '12px', border: '1px solid rgba(255, 193, 7, 0.15)', fontSize: '13px', fontWeight: '700', color: '#ffcc80', display: 'flex', alignItems: 'center' }}>+91</span>
                <input 
                  type="text" 
                  value={loginMobile} 
                  onChange={e => setLoginMobile(e.target.value)}
                  placeholder="e.g. 98000 11111"
                  style={{
                    width: '100%',
                    padding: '12px 14px',
                    borderRadius: '12px',
                    border: '1px solid rgba(255, 193, 7, 0.15)',
                    backgroundColor: 'rgba(255,255,255,0.03)',
                    fontSize: '14px',
                    color: '#ffcc80',
                    outline: 'none',
                    transition: 'all 0.2s ease',
                    fontFamily: 'var(--font-body)'
                  }}
                />
              </div>

              {otpSent && (
                <>
                  <div style={{ display: 'flex', justifyModel: 'space-between', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                    <label style={{ fontSize: '10px', fontWeight: '700', color: '#ffcc80', letterSpacing: '0.8px', textTransform: 'uppercase' }}>6-Digit OTP</label>
                    <span style={{ fontSize: '10px', color: '#ebdcd0' }}>
                      {resendTimer > 0 ? `Resend in ${resendTimer}s` : (
                        <span style={{ color: '#ffc107', cursor: 'pointer', fontWeight: 'bold' }} onClick={() => setResendTimer(30)}>Resend OTP</span>
                      )}
                    </span>
                  </div>
                  <div style={{ display: 'flex', gap: '6px', justifyContent: 'space-between', marginBottom: '20px' }}>
                    {loginOtp.map((char, idx) => (
                      <span 
                        key={idx} 
                        style={{ 
                          width: '42px', 
                          height: '42px', 
                          backgroundColor: 'rgba(255,255,255,0.03)', 
                          border: idx < 4 ? '1.5px solid #ffc107' : '1px solid rgba(255, 193, 7, 0.15)', 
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
                </>
              )}

              {!otpSent ? (
                <button 
                  onClick={() => {
                    const cleanNum = loginMobile.replace(/\D/g, '');
                    let matchedId = '';
                    if (cleanNum === '9800011111') matchedId = 'store-1';
                    else if (cleanNum === '9800022222') matchedId = 'store-2';
                    else if (cleanNum === '9800033333') matchedId = 'store-3';
                    else {
                      const found = stores.find(s => s.mobile?.replace(/\D/g, '') === cleanNum);
                      if (found) matchedId = found.id;
                    }

                    if (matchedId) {
                      setSelectedLoginStoreId(matchedId);
                      setOtpSent(true);
                      setResendTimer(30);
                    } else {
                      alert('This mobile number is not registered. Please click "Register Your Store Here" below to register a new store, or use a demo number (e.g. 98000 11111).');
                    }
                  }}
                  className="btn-primary"
                  style={{ 
                    width: '100%', 
                    padding: '14px', 
                    outline: 'none',
                    background: 'linear-gradient(135deg, #ffe082 0%, #ffc107 100%)',
                    color: '#3e0c05',
                    border: 'none',
                    fontWeight: '700',
                    boxShadow: '0 4px 15px rgba(255, 193, 7, 0.22)',
                    cursor: 'pointer'
                  }}
                >
                  Send OTP Verification
                </button>
              ) : (
                <button 
                  onClick={() => {
                    setLoggedInStoreId(selectedLoginStoreId);
                    const storeRecord = stores.find(s => s.id === selectedLoginStoreId);
                    if (selectedLoginStoreId === 'store-3' || (storeRecord && storeRecord.kycStatus === 'Pending')) {
                      setStoreAuthState('kyc');
                    } else {
                      setStoreAuthState('app');
                    }
                    alert(`Welcome back, ${storeRecord ? storeRecord.name : 'Store Partner'}!`);
                  }}
                  className="btn-primary"
                  style={{ 
                    width: '100%', 
                    padding: '14px', 
                    outline: 'none',
                    background: 'linear-gradient(135deg, #ffe082 0%, #ffc107 100%)',
                    color: '#3e0c05',
                    border: 'none',
                    fontWeight: '700',
                    boxShadow: '0 4px 15px rgba(255, 193, 7, 0.22)',
                    cursor: 'pointer'
                  }}
                >
                  Verify & Log In
                </button>
              )}

              {/* Highlighted registration link */}
              <div style={{ textAlign: 'center', marginTop: '16px' }}>
                <span 
                  onClick={() => {
                    setStoreAuthState('register');
                    setRegStep(1);
                  }}
                  style={{ color: '#ffc107', fontSize: '12px', fontWeight: 'bold', cursor: 'pointer', textDecoration: 'underline' }}
                >
                  New Partner? Register Your Store Here
                </span>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* 3. STORE REGISTRATION WIZARD */}
      {storeAuthState === 'register' && (
        <div className="splash-bg animate-slide-up" style={{ padding: '24px 20px', background: 'radial-gradient(circle at center, #231207 0%, #0d0703 100%)', display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', overflowY: 'auto', boxSizing: 'border-box' }}>
          <div style={{ 
            width: '100%',
            backgroundColor: 'rgba(30, 20, 15, 0.7)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            borderRadius: '24px',
            border: '1px solid rgba(255, 193, 7, 0.15)',
            padding: '24px 20px',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5)',
            textAlign: 'center'
          }}>
            
            {/* Step indicators */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', borderBottom: '1px solid rgba(255, 193, 7, 0.15)', paddingBottom: '12px' }}>
              <span style={{ fontSize: '11px', color: '#ffc107', fontWeight: 'bold' }}>Step {regStep} of 7</span>
              <div style={{ display: 'flex', gap: '4px' }}>
                {[1, 2, 3, 4, 5, 6, 7].map(step => (
                  <div key={step} style={{ width: '12px', height: '6px', borderRadius: '3px', backgroundColor: step === regStep ? '#ffc107' : step < regStep ? 'rgba(255,193,7,0.4)' : 'rgba(255,255,255,0.1)' }} />
                ))}
              </div>
            </div>

            {/* STEP 1: Store & Owner Details */}
            {regStep === 1 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', textAlign: 'left' }}>
                <h3 style={{ fontSize: '15px', color: '#ffc107', fontWeight: 'bold', margin: 0 }}>1. Store & Owner Details</h3>
                <div>
                  <label style={{ display: 'block', fontSize: '10px', fontWeight: 'bold', color: '#ffcc80', marginBottom: '4px', letterSpacing: '0.8px' }}>STORE NAME</label>
                  <input type="text" style={regInputStyle} value={regForm.storeName} onChange={e => setRegForm({...regForm, storeName: e.target.value})} placeholder="e.g. Saraswati Spiritual Stores" />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '10px', fontWeight: 'bold', color: '#ffcc80', marginBottom: '4px', letterSpacing: '0.8px' }}>OWNER NAME</label>
                  <input type="text" style={regInputStyle} value={regForm.ownerName} onChange={e => setRegForm({...regForm, ownerName: e.target.value})} placeholder="e.g. Ramachandra Bhat" />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '10px', fontWeight: 'bold', color: '#ffcc80', marginBottom: '4px', letterSpacing: '0.8px' }}>CONTACT MOBILE</label>
                  <input type="text" style={regInputStyle} value={regForm.mobile} onChange={e => setRegForm({...regForm, mobile: e.target.value})} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '10px', fontWeight: 'bold', color: '#ffcc80', marginBottom: '4px', letterSpacing: '0.8px' }}>EMAIL ADDRESS</label>
                  <input type="email" style={regInputStyle} value={regForm.email} onChange={e => setRegForm({...regForm, email: e.target.value})} />
                </div>
              </div>
            )}

            {/* STEP 2: Business Verification */}
            {regStep === 2 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', textAlign: 'left' }}>
                <h3 style={{ fontSize: '15px', color: '#ffc107', fontWeight: 'bold', margin: 0 }}>2. Business Verification</h3>
                <div>
                  <label style={{ display: 'block', fontSize: '10px', fontWeight: 'bold', color: '#ffcc80', marginBottom: '4px', letterSpacing: '0.8px' }}>GSTIN NUMBER (OPTIONAL)</label>
                  <input type="text" style={regInputStyle} value={regForm.gstin} onChange={e => setRegForm({...regForm, gstin: e.target.value})} placeholder="e.g. 29ABCDE1234F1Z5" />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '10px', fontWeight: 'bold', color: '#ffcc80', marginBottom: '4px', letterSpacing: '0.8px' }}>BUSINESS PAN CARD</label>
                  <input type="text" style={regInputStyle} value={regForm.pan} onChange={e => setRegForm({...regForm, pan: e.target.value})} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '10px', fontWeight: 'bold', color: '#ffcc80', marginBottom: '4px', letterSpacing: '0.8px' }}>OWNER AADHAAR CARD</label>
                  <input type="text" style={regInputStyle} value={regForm.aadhaar} onChange={e => setRegForm({...regForm, aadhaar: e.target.value})} placeholder="e.g. 1234 5678 9012" />
                </div>
              </div>
            )}

            {/* STEP 3: Payout Details */}
            {regStep === 3 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', textAlign: 'left' }}>
                <h3 style={{ fontSize: '15px', color: '#ffc107', fontWeight: 'bold', margin: 0 }}>3. Payout Settings</h3>
                <div>
                  <label style={{ display: 'block', fontSize: '10px', fontWeight: 'bold', color: '#ffcc80', marginBottom: '4px', letterSpacing: '0.8px' }}>BANK ACCOUNT NUMBER</label>
                  <input type="text" style={regInputStyle} value={regForm.bankAccount} onChange={e => setRegForm({...regForm, bankAccount: e.target.value})} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '10px', fontWeight: 'bold', color: '#ffcc80', marginBottom: '4px', letterSpacing: '0.8px' }}>BANK IFSC CODE</label>
                  <input type="text" style={regInputStyle} value={regForm.ifsc} onChange={e => setRegForm({...regForm, ifsc: e.target.value})} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '10px', fontWeight: 'bold', color: '#ffcc80', marginBottom: '4px', letterSpacing: '0.8px' }}>UPI ID FOR INSTANT SETTLEMENTS</label>
                  <input type="text" style={regInputStyle} value={regForm.upiId} onChange={e => setRegForm({...regForm, upiId: e.target.value})} placeholder="e.g. storename@okaxis" />
                </div>
              </div>
            )}

            {/* STEP 4: Location & Operating Hours */}
            {regStep === 4 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', textAlign: 'left' }}>
                <h3 style={{ fontSize: '15px', color: '#ffc107', fontWeight: 'bold', margin: 0 }}>4. Location Details</h3>
                <div>
                  <label style={{ display: 'block', fontSize: '10px', fontWeight: 'bold', color: '#ffcc80', marginBottom: '4px', letterSpacing: '0.8px' }}>STORE PHYSICAL ADDRESS</label>
                  <textarea style={{ ...regInputStyle, height: '70px', resize: 'none' }} value={regForm.address} onChange={e => setRegForm({...regForm, address: e.target.value})} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '10px', fontWeight: 'bold', color: '#ffcc80', marginBottom: '4px', letterSpacing: '0.8px' }}>DELIVERY OPERATING RADIUS (KM)</label>
                  <input type="number" style={regInputStyle} value={regForm.deliveryRadius} onChange={e => setRegForm({...regForm, deliveryRadius: parseInt(e.target.value) || 0})} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '10px', fontWeight: 'bold', color: '#ffcc80', marginBottom: '4px', letterSpacing: '0.8px' }}>OPERATING HOURS</label>
                  <input type="text" style={regInputStyle} value={regForm.operatingHours} onChange={e => setRegForm({...regForm, operatingHours: e.target.value})} />
                </div>
              </div>
            )}

            {/* STEP 5: Store Media */}
            {regStep === 5 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', textAlign: 'left' }}>
                <h3 style={{ fontSize: '15px', color: '#ffc107', fontWeight: 'bold', margin: 0 }}>5. Store Media & Photos</h3>
                <div style={{ textAlign: 'center', padding: '30px 10px', border: '2px dashed rgba(255, 193, 7, 0.3)', borderRadius: '16px', backgroundColor: 'rgba(255, 255, 255, 0.02)' }}>
                  <img src={regForm.logoUrl} alt="Store logo preview" style={{ width: '80px', height: '80px', borderRadius: '16px', objectFit: 'cover', margin: '0 auto 12px auto', border: '1px solid rgba(255, 193, 7, 0.15)' }} />
                  <span style={{ fontSize: '12px', color: '#ffc107', fontWeight: 'bold', cursor: 'pointer', display: 'block' }} onClick={() => alert('Simulating camera / file chooser upload...')}>
                    📸 Change Store Logo
                  </span>
                </div>
                <div style={{ border: '1px solid rgba(255, 193, 7, 0.15)', borderRadius: '12px', padding: '12px', fontSize: '11px', color: '#ebdcd0', display: 'flex', gap: '6px' }}>
                  <Info size={16} color="#ffc107" style={{ flexShrink: 0 }} />
                  <span>Having a high-quality logo increases devotee trust and selection rates by 40%.</span>
                </div>
              </div>
            )}

            {/* STEP 6: Categories & Services */}
            {regStep === 6 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', textAlign: 'left' }}>
                <h3 style={{ fontSize: '15px', color: '#ffc107', fontWeight: 'bold', margin: 0 }}>6. Categories Offered</h3>
                <span style={{ fontSize: '11px', color: '#ebdcd0', marginBottom: '4px' }}>Select all categories of items you supply:</span>
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                  {['Pooja Samagri', 'Flowers', 'Fruits', 'Coconut', 'Brass Items', 'Silver', 'Gold', 'Holy Books', 'Decoration', 'Catering'].map(cat => {
                    const isSelected = regForm.categories.includes(cat);
                    return (
                      <div 
                        key={cat}
                        onClick={() => {
                          const updated = isSelected 
                            ? regForm.categories.filter(c => c !== cat) 
                            : [...regForm.categories, cat];
                          setRegForm({ ...regForm, categories: updated });
                        }}
                        style={{
                          padding: '10px',
                          borderRadius: '12px',
                          border: isSelected ? '1.5px solid #ffc107' : '1px solid rgba(255, 193, 7, 0.15)',
                          backgroundColor: isSelected ? 'rgba(255, 193, 7, 0.15)' : 'rgba(255, 255, 255, 0.02)',
                          color: isSelected ? '#ffc107' : '#ebdcd0',
                          fontSize: '12px',
                          fontWeight: isSelected ? 'bold' : 'normal',
                          textAlign: 'center',
                          cursor: 'pointer'
                        }}
                      >
                        {cat}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* STEP 7: Review & Submit */}
            {regStep === 7 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', textAlign: 'left' }}>
                <h3 style={{ fontSize: '15px', color: '#ffc107', fontWeight: 'bold', margin: 0 }}>7. Review Details</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '12px', backgroundColor: 'rgba(255, 255, 255, 0.02)', padding: '14px', borderRadius: '16px', border: '1px solid rgba(255, 193, 7, 0.15)', color: '#ebdcd0' }}>
                  <div><strong>Store Name:</strong> {regForm.storeName} <span style={{ color: '#ffc107', cursor: 'pointer', marginLeft: '6px' }} onClick={() => setRegStep(1)}>[Edit]</span></div>
                  <div><strong>Owner:</strong> {regForm.ownerName} ({regForm.mobile})</div>
                  <div><strong>PAN / Aadhaar:</strong> {regForm.pan} / {regForm.aadhaar} <span style={{ color: '#ffc107', cursor: 'pointer', marginLeft: '6px' }} onClick={() => setRegStep(2)}>[Edit]</span></div>
                  <div><strong>Bank Account:</strong> {regForm.bankAccount} ({regForm.ifsc}) <span style={{ color: '#ffc107', cursor: 'pointer', marginLeft: '6px' }} onClick={() => setRegStep(3)}>[Edit]</span></div>
                  <div><strong>Address:</strong> {regForm.address} <span style={{ color: '#ffc107', cursor: 'pointer', marginLeft: '6px' }} onClick={() => setRegStep(4)}>[Edit]</span></div>
                  <div><strong>Categories:</strong> {regForm.categories.join(', ')} <span style={{ color: '#ffc107', cursor: 'pointer', marginLeft: '6px' }} onClick={() => setRegStep(6)}>[Edit]</span></div>
                </div>
              </div>
            )}

            {/* Wizard Navigation buttons */}
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '24px', gap: '10px' }}>
              {regStep > 1 ? (
                <button 
                  type="button" 
                  onClick={() => setRegStep(s => s - 1)} 
                  style={{ flex: 1, padding: '12px', border: '1px solid rgba(255,255,255,0.2)', backgroundColor: 'transparent', color: 'white', borderRadius: '12px', cursor: 'pointer', fontWeight: 'bold' }}
                >
                  Back
                </button>
              ) : (
                <button 
                  type="button" 
                  onClick={() => setStoreAuthState('login')} 
                  style={{ flex: 1, padding: '12px', border: '1px solid rgba(255,255,255,0.2)', backgroundColor: 'transparent', color: 'white', borderRadius: '12px', cursor: 'pointer', fontWeight: 'bold' }}
                >
                  Cancel
                </button>
              )}

              {regStep < 7 ? (
                <button 
                  type="button" 
                  onClick={() => setRegStep(s => s + 1)} 
                  style={{ flex: 1, padding: '12px', border: 'none', background: 'linear-gradient(135deg, #ffe082 0%, #ffc107 100%)', color: '#3e0c05', borderRadius: '12px', cursor: 'pointer', fontWeight: 'bold', boxShadow: '0 4px 15px rgba(255, 193, 7, 0.22)' }}
                >
                  Next
                </button>
              ) : (
                <button 
                  type="button" 
                  onClick={() => {
                    const newId = `store-${stores.length + 1}`;
                    const newStoreRecord = {
                      id: newId,
                      name: regForm.storeName,
                      rating: 5.0,
                      distance: '3.1 km',
                      deliveryTime: '30-40 min',
                      isBoosted: false,
                      subscriptionExpires: null,
                      categories: regForm.categories,
                      image: regForm.logoUrl,
                      kycStatus: 'Pending',
                      ownerName: regForm.ownerName,
                      mobile: regForm.mobile,
                      email: regForm.email,
                      pan: regForm.pan,
                      aadhaar: regForm.aadhaar,
                      bankAccount: regForm.bankAccount,
                      ifsc: regForm.ifsc,
                      upiId: regForm.upiId,
                      address: regForm.address,
                      deliveryRadius: regForm.deliveryRadius,
                      operatingHours: regForm.operatingHours
                    };
                    setStores(prev => [...prev, newStoreRecord]);
                    setSelectedLoginStoreId(newId);
                    setLoggedInStoreId(newId);
                    setStoreAuthState('kyc');
                    alert('Registration submitted! Redirecting to Verification status portal.');
                  }}
                  style={{ flex: 1, padding: '12px', border: 'none', background: 'linear-gradient(135deg, #ffe082 0%, #ffc107 100%)', color: '#3e0c05', borderRadius: '12px', cursor: 'pointer', fontWeight: 'bold', boxShadow: '0 4px 15px rgba(255, 193, 7, 0.22)' }}
                >
                  Submit
                </button>
              )}
            </div>

          </div>
        </div>
      )}

      {storeAuthState === 'kyc' && (
        <div className="splash-bg animate-slide-up" style={{ padding: '24px 20px', background: 'radial-gradient(circle at center, #231207 0%, #0d0703 100%)', display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', overflowY: 'auto', boxSizing: 'border-box' }}>
          <div style={{
            width: '100%',
            backgroundColor: 'rgba(30, 20, 15, 0.7)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            borderRadius: '24px',
            border: '1px solid rgba(255, 193, 7, 0.15)',
            padding: '24px 20px',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5)',
            textAlign: 'center'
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
              margin: '0 auto 16px auto',
              boxShadow: '0 0 15px rgba(255, 193, 7, 0.08)'
            }}>
              <ShieldCheck size={24} color="#ffc107" />
            </div>

            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '20px', fontWeight: '700', marginBottom: '14px', color: '#ffc107' }}>
              KYC Verification
            </h2>

            {/* Status Banner */}
            {myStore.kycStatus === 'Rejected' ? (
              <div style={{ backgroundColor: 'rgba(211, 47, 47, 0.15)', border: '1px solid rgba(211, 47, 47, 0.3)', padding: '12px', borderRadius: '12px', display: 'flex', gap: '8px', color: '#ff8a80', textAlign: 'left', marginBottom: '16px' }}>
                <XCircle size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
                <div style={{ fontSize: '11px' }}>
                  <strong style={{ display: 'block', fontSize: '12px' }}>Registration Rejected</strong>
                  <div style={{ marginTop: '2px' }}><strong>Reason:</strong> "{rejectionReason}"</div>
                </div>
              </div>
            ) : (
              <div style={{ backgroundColor: 'rgba(255, 193, 7, 0.12)', border: '1px solid rgba(255, 193, 7, 0.2)', padding: '12px', borderRadius: '12px', display: 'flex', gap: '8px', color: '#ffe082', textAlign: 'left', marginBottom: '16px' }}>
                <Clock size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
                <div style={{ fontSize: '11px' }}>
                  <strong style={{ display: 'block', fontSize: '12px' }}>Under Review</strong>
                  <div style={{ marginTop: '2px' }}>Profile hidden from devotees until support team approves documentation.</div>
                </div>
              </div>
            )}

            {/* Progress Tracker Card */}
            <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 193, 7, 0.15)', padding: '16px', borderRadius: '16px', textAlign: 'left', marginBottom: '20px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '12px', color: '#ebdcd0' }}>
                
                {/* Step 1: Documents Uploaded */}
                <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                  <div style={{ width: '18px', height: '18px', borderRadius: '50%', backgroundColor: '#2e7d32', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '9px', fontWeight: 'bold', flexShrink: 0 }}>✓</div>
                  <div>
                    <div style={{ fontWeight: 'bold' }}>Documents Uploaded</div>
                    <div style={{ fontSize: '10px', color: '#c9b9ad' }}>Aadhaar, PAN & Business licenses validated.</div>
                  </div>
                </div>

                {/* Step 2: Bank Payout verified */}
                <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                  <div style={{ width: '18px', height: '18px', borderRadius: '50%', backgroundColor: '#2e7d32', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '9px', fontWeight: 'bold', flexShrink: 0 }}>✓</div>
                  <div>
                    <div style={{ fontWeight: 'bold' }}>Bank Payout Verified</div>
                    <div style={{ fontSize: '10px', color: '#c9b9ad' }}>UPI ID and Bank account successfully mapped.</div>
                  </div>
                </div>

                {/* Step 3: Admin Review */}
                <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                  {myStore.kycStatus === 'Rejected' ? (
                    <div style={{ width: '18px', height: '18px', borderRadius: '50%', backgroundColor: '#d32f2f', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '9px', fontWeight: 'bold', flexShrink: 0 }}>✗</div>
                  ) : (
                    <div style={{ width: '18px', height: '18px', borderRadius: '50%', backgroundColor: '#ffc107', color: '#3e0c05', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '9px', fontWeight: 'bold', flexShrink: 0 }}>!</div>
                  )}
                  <div>
                    <div style={{ fontWeight: 'bold' }}>Super Admin Review</div>
                    <div style={{ fontSize: '10px', color: '#c9b9ad' }}>Verification queue audit by GuruPadukam support.</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sandbox Simulation controls */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <button 
                onClick={() => {
                  setStores(prev => prev.map(s => s.id === myStore.id ? { ...s, kycStatus: 'Verified' } : s));
                  setStoreAuthState('app');
                  alert('Verification Approved! Welcome to the live Store Partner Dashboard.');
                }}
                style={{ width: '100%', padding: '12px', border: 'none', background: 'linear-gradient(135deg, #ffe082 0%, #ffc107 100%)', color: '#3e0c05', borderRadius: '12px', cursor: 'pointer', fontWeight: 'bold', boxShadow: '0 4px 15px rgba(255, 193, 7, 0.22)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
              >
                <CheckCircle2 size={16} /> Simulate Admin Approval
              </button>

              {myStore.kycStatus !== 'Rejected' && (
                <button 
                  onClick={() => {
                    setStores(prev => prev.map(s => s.id === myStore.id ? { ...s, kycStatus: 'Rejected' } : s));
                  }}
                  style={{ width: '100%', padding: '12px', border: '1px solid rgba(211,47,47,0.4)', backgroundColor: 'transparent', color: '#ff8a80', borderRadius: '12px', cursor: 'pointer', fontWeight: 'bold' }}
                >
                  Simulate Admin Rejection
                </button>
              )}

              {myStore.kycStatus === 'Rejected' && (
                <button 
                  onClick={() => {
                    setStores(prev => prev.map(s => s.id === myStore.id ? { ...s, kycStatus: 'Pending' } : s));
                    setStoreAuthState('register');
                    setRegStep(1);
                  }}
                  style={{ width: '100%', padding: '12px', border: '1px solid rgba(255,255,255,0.2)', backgroundColor: 'transparent', color: 'white', borderRadius: '12px', cursor: 'pointer', fontWeight: 'bold' }}
                >
                  Resubmit Onboarding Details
                </button>
              )}

              <button 
                onClick={() => {
                  setLoggedInStoreId('');
                  setStoreAuthState('login');
                }}
                style={{ width: '100%', padding: '12px', border: 'none', background: 'none', color: '#ffcc80', fontSize: '12px', cursor: 'pointer', textDecoration: 'underline', marginTop: '10px' }}
              >
                Log Out
              </button>
            </div>

          </div>
        </div>
      )}

      {/* 5. STORE PARTNER APP (VERIFIED DASHBOARD) */}
      {storeAuthState === 'app' && (
        <>
          {/* Header */}
          <div style={{ backgroundColor: 'white', padding: '16px', borderBottom: '1px solid #ebdcd0', display: 'flex', gap: '12px', alignItems: 'center' }}>
            <img src={myStore.image} alt={myStore.name} style={{ width: '44px', height: '44px', borderRadius: '10px', objectFit: 'cover' }} />
            <div style={{ flex: 1, textAlign: 'left' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <h2 style={{ fontSize: '15px', margin: 0, color: '#2b2620', fontWeight: 'bold' }}>{myStore.name}</h2>
                <span style={{ fontSize: '9px', backgroundColor: '#e8f5e9', color: '#2e7d32', padding: '1px 6px', borderRadius: '4px', fontWeight: 'bold' }}>Verified</span>
              </div>
              <div style={{ fontSize: '11px', color: '#70665c', marginTop: '2px' }}>
                {myStore.categories.slice(0, 2).join(', ')} • {myStore.distance}
              </div>
            </div>
            
            {/* Bell icon for notifications */}
            <span 
              onClick={() => setNotificationsModalOpen(true)} 
              style={{ fontSize: '18px', cursor: 'pointer', position: 'relative', userSelect: 'none', padding: '6px' }}
              title="Notifications"
            >
              🔔
              {notifications.filter(n => n.targetRole === 'store' && !n.read).length > 0 && (
                <span style={{ position: 'absolute', top: '4px', right: '4px', width: '8px', height: '8px', backgroundColor: '#ff6f00', borderRadius: '50%' }}></span>
              )}
            </span>
          </div>

          {/* Main content display */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '16px', paddingBottom: '76px' }}>
            
            {/* HOME TAB */}
            {activeTab === 'home' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }} className="animate-slide-up">
                
                {/* Today's status card */}
                <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '16px', borderRadius: '20px', textAlign: 'left' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #f5f5f5', paddingBottom: '12px', marginBottom: '12px' }}>
                    <span style={{ fontWeight: 'bold', fontSize: '13px', color: '#2b2620' }}>Today's Status</span>
                    <button 
                      onClick={() => setStoreIsOpen(!storeIsOpen)}
                      style={{ 
                        padding: '4px 10px', 
                        backgroundColor: storeIsOpen ? '#e8f5e9' : '#ffebee', 
                        border: storeIsOpen ? '1.5px solid #2e7d32' : '1.5px solid #d32f2f',
                        borderRadius: '6px', 
                        color: storeIsOpen ? '#2e7d32' : '#d32f2f',
                        fontSize: '11px',
                        fontWeight: 'bold',
                        cursor: 'pointer'
                      }}
                    >
                      {storeIsOpen ? '● OPEN' : '○ CLOSED'}
                    </button>
                  </div>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                    <div style={{ backgroundColor: '#faf8f5', padding: '10px', borderRadius: '12px', border: '1px solid #ebdcd0', textAlign: 'center' }}>
                      <div style={{ fontSize: '18px', fontWeight: '800', color: '#ff6f00' }}>{activeOrders.length}</div>
                      <div style={{ fontSize: '10px', color: '#70665c', marginTop: '2px' }}>New Orders</div>
                    </div>
                    <div style={{ backgroundColor: '#faf8f5', padding: '10px', borderRadius: '12px', border: '1px solid #ebdcd0', textAlign: 'center' }}>
                      <div style={{ fontSize: '18px', fontWeight: '800', color: '#ff6f00' }}>{pendingQuotations.length}</div>
                      <div style={{ fontSize: '10px', color: '#70665c', marginTop: '2px' }}>Pending Quotes</div>
                    </div>
                  </div>
                </div>

                {/* Revenue banner */}
                <div style={{ backgroundColor: '#231207', background: 'linear-gradient(135deg, #3e2723 0%, #1a0f0d 100%)', color: 'white', borderRadius: '20px', padding: '16px', textAlign: 'left', position: 'relative' }}>
                  <div style={{ fontSize: '10px', color: '#ffcc80', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.8px' }}>This Month's Revenue</div>
                  <div style={{ fontSize: '26px', fontWeight: '800', margin: '4px 0', color: '#ffb300' }}>₹48,250</div>
                  <button 
                    onClick={() => setActiveTab('settlements')}
                    style={{ background: 'none', border: 'none', color: '#ffcc80', fontSize: '11px', textDecoration: 'underline', padding: 0, cursor: 'pointer', fontWeight: 'bold' }}
                  >
                    View Settlements →
                  </button>
                </div>

                {/* Quick actions grid */}
                <div>
                  <h3 style={{ fontSize: '13px', color: '#ff6f00', textTransform: 'uppercase', marginBottom: '8px', textAlign: 'left', fontWeight: '800' }}>Quick Actions</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
                    {[
                      { label: 'Orders', icon: '📦', tab: 'orders' },
                      { label: 'Quotes', icon: '📝', tab: 'quotes' },
                      { label: 'Inventory', icon: '📋', tab: 'inventory' },
                      { label: 'Settlements', icon: '💰', tab: 'settlements' },
                      { label: 'Reviews', icon: '★', tab: 'reviews' },
                      { label: 'Profile', icon: '👤', tab: 'profile' },
                      { label: 'Support', icon: '📞', tab: 'support' }
                    ].map(act => (
                      <div 
                        key={act.label}
                        onClick={() => setActiveTab(act.tab)}
                        style={{
                          backgroundColor: 'white',
                          border: '1px solid #ebdcd0',
                          borderRadius: '12px',
                          padding: '10px 4px',
                          textAlign: 'center',
                          cursor: 'pointer',
                          boxShadow: 'var(--shadow-sm)'
                        }}
                      >
                        <div style={{ fontSize: '18px', marginBottom: '4px' }}>{act.icon}</div>
                        <span style={{ fontSize: '9px', fontWeight: 'bold', color: '#2b2620', display: 'block' }}>{act.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recent orders list */}
                <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '20px', padding: '16px' }}>
                  <h3 style={{ fontSize: '13px', color: '#2b2620', margin: '0 0 12px 0', textAlign: 'left', fontWeight: 'bold' }}>Recent Orders</h3>
                  
                  {activeOrders.length === 0 ? (
                    <div style={{ fontSize: '11px', color: '#70665c', textAlign: 'center', padding: '20px' }}>No active orders today.</div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {activeOrders.map(b => (
                        <div 
                          key={b.id} 
                          onClick={() => {
                            setSelectedOrderId(b.id);
                            setActiveTab('orders');
                          }}
                          style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px', backgroundColor: '#faf8f5', borderRadius: '12px', border: '1px solid #ebdcd0', cursor: 'pointer', textAlign: 'left' }}
                        >
                          <div>
                            <strong style={{ fontSize: '12px' }}>{b.devoteeName}</strong>
                            <div style={{ fontSize: '10px', color: '#70665c' }}>{b.ritualCategory} • {b.checklist.length} items</div>
                          </div>
                          <ChevronRight size={16} color="#70665c" />
                        </div>
                      ))}
                    </div>
                  )}
                </div>

              </div>
            )}

            {/* ORDERS TAB */}
            {activeTab === 'orders' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }} className="animate-slide-up">
                
                {selectedOrderId ? (
                  // Detailed Order & Lifecycle Tracker
                  (() => {
                    const order = bookings.find(b => b.id === selectedOrderId);
                    if (!order) return <div>Order not found.</div>;
                    
                    const steps = ['Advance Paid', 'Preparing', 'Packed', 'Ready for Dispatch', 'Out for Delivery', 'Delivered'];
                    const currentStepIdx = steps.indexOf(order.status);
                    
                    return (
                      <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '16px', borderRadius: '20px', textAlign: 'left' }}>
                        <button 
                          onClick={() => setSelectedOrderId(null)}
                          style={{ border: 'none', background: 'none', color: '#ff6f00', fontWeight: 'bold', cursor: 'pointer', fontSize: '12px', marginBottom: '12px', padding: 0 }}
                        >
                          ← Back to Orders list
                        </button>
                        
                        <div style={{ borderBottom: '1px solid #f5f5f5', paddingBottom: '10px', marginBottom: '12px' }}>
                          <h3 style={{ fontSize: '14px', fontWeight: 'bold', margin: 0 }}>Order Details</h3>
                          <span style={{ fontSize: '10px', color: '#70665c' }}>ID: {order.id} • Customer: {order.devoteeName}</span>
                        </div>

                        {/* Lifecycle Stepper */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px', backgroundColor: '#faf8f5', padding: '12px', borderRadius: '12px', border: '1px solid #ebdcd0' }}>
                          <span style={{ fontSize: '11px', fontWeight: 'bold', color: '#70665c' }}>Order Progress:</span>
                          <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative', padding: '0 8px' }}>
                            {steps.map((st, idx) => {
                              const isActive = idx <= currentStepIdx;
                              return (
                                <div key={st} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 2 }}>
                                  <div style={{ width: '20px', height: '20px', borderRadius: '50%', backgroundColor: isActive ? '#2e7d32' : '#ebdcd0', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '9px', fontWeight: 'bold' }}>
                                    {idx + 1}
                                  </div>
                                  <span style={{ fontSize: '7px', marginTop: '4px', fontWeight: isActive ? 'bold' : 'normal', color: isActive ? '#2e7d32' : '#70665c' }}>{st.replace('Paid', '')}</span>
                                </div>
                              );
                            })}
                          </div>
                        </div>

                        {/* Order Items list */}
                        <div style={{ marginBottom: '16px' }}>
                          <span style={{ fontSize: '11px', fontWeight: 'bold', color: '#70665c', display: 'block', marginBottom: '6px' }}>Items Requested:</span>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                            {order.checklist.map((c, i) => (
                              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', borderBottom: '1px solid #f5f5f5', paddingBottom: '4px' }}>
                                <span>{c.item}</span>
                                <strong style={{ color: '#2b2620' }}>x{c.quantity || 1}</strong>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Delivery Settings */}
                        <div style={{ borderTop: '1px solid #f5f5f5', paddingTop: '12px', marginBottom: '20px' }}>
                          <span style={{ fontSize: '11px', fontWeight: 'bold', color: '#70665c', display: 'block', marginBottom: '6px' }}>Delivery Settings:</span>
                          <div style={{ display: 'flex', gap: '8px', marginBottom: '10px' }}>
                            <button 
                              onClick={() => setDeliveryMode('platform')}
                              style={{ flex: 1, padding: '8px', fontSize: '11px', borderRadius: '8px', border: deliveryMode === 'platform' ? '1.5px solid #ff6f00' : '1px solid #ebdcd0', backgroundColor: deliveryMode === 'platform' ? '#fff3e0' : 'white', color: deliveryMode === 'platform' ? '#e65100' : '#2b2620', fontWeight: 'bold', cursor: 'pointer' }}
                            >
                              Platform Delivery
                            </button>
                            <button 
                              onClick={() => setDeliveryMode('own')}
                              style={{ flex: 1, padding: '8px', fontSize: '11px', borderRadius: '8px', border: deliveryMode === 'own' ? '1.5px solid #ff6f00' : '1px solid #ebdcd0', backgroundColor: deliveryMode === 'own' ? '#fff3e0' : 'white', color: deliveryMode === 'own' ? '#e65100' : '#2b2620', fontWeight: 'bold', cursor: 'pointer' }}
                            >
                              Own Delivery
                            </button>
                          </div>

                          {deliveryMode === 'own' && (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', backgroundColor: '#faf8f5', padding: '10px', borderRadius: '8px', border: '1px solid #ebdcd0', fontSize: '11px' }}>
                              <div><strong>Driver Name:</strong> Ramesh Kumar</div>
                              <div><strong>Driver Mobile:</strong> +91 99112 23344</div>
                              <div><strong>ETA:</strong> 25 minutes</div>
                            </div>
                          )}
                        </div>

                        {/* Lifecycle update actions */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                          {order.status === 'Advance Paid' && (
                            <button 
                              onClick={() => {
                                setBookings(prev => prev.map(b => b.id === order.id ? { ...b, status: 'Preparing' } : b));
                              }}
                              className="btn-primary"
                              style={{ width: '100%', padding: '12px' }}
                            >
                              ⚙️ Accept & Start Preparing
                            </button>
                          )}
                          {order.status === 'Preparing' && (
                            <button 
                              onClick={() => {
                                setBookings(prev => prev.map(b => b.id === order.id ? { ...b, status: 'Packed' } : b));
                              }}
                              className="btn-primary"
                              style={{ width: '100%', padding: '12px' }}
                            >
                              📦 Mark as Packed
                            </button>
                          )}
                          {order.status === 'Packed' && (
                            <button 
                              onClick={() => {
                                setBookings(prev => prev.map(b => b.id === order.id ? { ...b, status: 'Ready for Dispatch' } : b));
                              }}
                              className="btn-primary"
                              style={{ width: '100%', padding: '12px' }}
                            >
                              🚚 Handover to Driver
                            </button>
                          )}
                          {order.status === 'Ready for Dispatch' && (
                            <button 
                              onClick={() => {
                                setBookings(prev => prev.map(b => b.id === order.id ? { ...b, status: 'Out for Delivery' } : b));
                              }}
                              className="btn-primary"
                              style={{ width: '100%', padding: '12px' }}
                            >
                              🗺️ Dispatch Order (Out for Delivery)
                            </button>
                          )}
                          {order.status === 'Out for Delivery' && (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                              {/* Proof photo upload simulator */}
                              <div style={{ textAlign: 'center', padding: '16px', border: '1px dashed #ebdcd0', borderRadius: '12px', backgroundColor: '#faf8f5' }}>
                                {proofPhotoUploaded ? (
                                  <span style={{ fontSize: '11px', color: '#2e7d32', fontWeight: 'bold' }}>✓ Proof of Delivery Photo Uploaded</span>
                                ) : (
                                  <span 
                                    onClick={() => setProofPhotoUploaded(true)}
                                    style={{ fontSize: '11px', color: '#ff6f00', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}
                                  >
                                    <Camera size={14} /> Upload Delivery Proof Photo
                                  </span>
                                )}
                              </div>
                              <button 
                                onClick={() => {
                                  if (!proofPhotoUploaded) {
                                    alert('Please upload a delivery proof photo before marking as delivered.');
                                    return;
                                  }
                                  setBookings(prev => prev.map(b => b.id === order.id ? { ...b, status: 'Delivered' } : b));
                                }}
                                className="btn-primary"
                                style={{ width: '100%', padding: '12px', backgroundColor: '#2e7d32' }}
                              >
                                Delivered to Devotee
                              </button>
                            </div>
                          )}
                          {order.status === 'Delivered' && (
                            <div style={{ backgroundColor: '#e8f5e9', color: '#2e7d32', padding: '12px', borderRadius: '12px', textAlign: 'center', fontSize: '12px', fontWeight: 'bold' }}>
                              ✓ Order Completed & Delivered!
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })()
                ) : (
                  // Active and Past Orders list queue
                  <div>
                    <h3 style={{ fontSize: '13px', color: '#b78103', textTransform: 'uppercase', marginBottom: '8px', textAlign: 'left' }}>Active Orders</h3>
                    {activeOrders.length === 0 ? (
                      <div style={{ textAlign: 'center', padding: '20px', backgroundColor: 'white', borderRadius: '16px', border: '1px solid #ebdcd0', color: '#70665c', fontSize: '11px', marginBottom: '14px' }}>
                        No active orders right now.
                      </div>
                    ) : (
                      activeOrders.map(b => (
                        <div 
                          key={b.id} 
                          onClick={() => setSelectedOrderId(b.id)}
                          style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '14px', borderRadius: '16px', marginBottom: '10px', cursor: 'pointer', textAlign: 'left' }}
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                            <strong style={{ fontSize: '13px', color: '#2b2620' }}>{b.devoteeName}</strong>
                            <span className="pill pill-warning" style={{ fontSize: '9px' }}>{b.status}</span>
                          </div>
                          <div style={{ fontSize: '11px', color: '#70665c' }}>
                            <strong>{b.ritualCategory}</strong> • {b.checklist.length} items
                          </div>
                        </div>
                      ))
                    )}

                    <h3 style={{ fontSize: '13px', color: '#2e7d32', textTransform: 'uppercase', marginBottom: '8px', marginTop: '16px', textAlign: 'left' }}>Completed Orders</h3>
                    {completedOrders.length === 0 ? (
                      <div style={{ textAlign: 'center', padding: '20px', backgroundColor: 'white', borderRadius: '16px', border: '1px solid #ebdcd0', color: '#70665c', fontSize: '11px' }}>
                        No completed orders yet.
                      </div>
                    ) : (
                      completedOrders.map(b => (
                        <div 
                          key={b.id}
                          style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '14px', borderRadius: '16px', marginBottom: '10px', textAlign: 'left', opacity: 0.8 }}
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                            <strong style={{ fontSize: '12px', color: '#2b2620' }}>{b.devoteeName}</strong>
                            <span style={{ fontSize: '10px', color: '#2e7d32', fontWeight: 'bold' }}>Completed</span>
                          </div>
                          <div style={{ fontSize: '10px', color: '#70665c' }}>{b.ritualCategory}</div>
                        </div>
                      ))
                    )}
                  </div>
                )}

              </div>
            )}

            {/* QUOTATIONS TAB */}
            {activeTab === 'quotes' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }} className="animate-slide-up">
                
                {/* Quotation Requests list */}
                <div>
                  <h3 style={{ fontSize: '13px', color: '#b78103', textTransform: 'uppercase', marginBottom: '8px', textAlign: 'left' }}>Quotation Requests</h3>
                  {pendingQuotations.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '20px', backgroundColor: 'white', borderRadius: '16px', border: '1px solid #ebdcd0', color: '#70665c', fontSize: '11px', marginBottom: '16px' }}>
                      No pending quotation requests.
                    </div>
                  ) : (
                    pendingQuotations.map(b => (
                      <div key={b.id} style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '14px', borderRadius: '16px', marginBottom: '10px', textAlign: 'left' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                          <div>
                            <strong style={{ fontSize: '13px' }}>{b.devoteeName}</strong>
                            <div style={{ fontSize: '9px', color: '#70665c' }}>Booking: {b.id}</div>
                          </div>
                          <span className="pill pill-warning" style={{ fontSize: '9px' }}>PENDING BID</span>
                        </div>

                        <div style={{ fontSize: '12px', marginBottom: '10px' }}>
                          Ritual: <strong>{b.ritualCategory}</strong>
                        </div>

                        {submittingBookingId === b.id ? (
                          <div style={{ borderTop: '1px solid #ebdcd0', paddingTop: '12px', marginTop: '8px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            <span style={{ fontSize: '11px', fontWeight: 'bold', color: '#70665c' }}>Set Pricing for Checklist:</span>
                            
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '180px', overflowY: 'auto', border: '1px solid #ebdcd0', borderRadius: '8px', padding: '8px' }}>
                              {b.checklist.map((item, idx) => (
                                <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '11px' }}>
                                  <span style={{ flex: 1, marginRight: '8px' }}>{item.item}</span>
                                  <input 
                                    type="number" 
                                    style={{ width: '60px', border: '1.5px solid #ebdcd0', padding: '4px 6px', borderRadius: '6px', textAlign: 'right', outline: 'none' }} 
                                    value={quotePrices[item.item] !== undefined ? quotePrices[item.item] : (itemPrices[item.item] || 40)}
                                    onChange={e => handlePriceChangeForQuote(item.item, e.target.value)}
                                  />
                                </div>
                              ))}
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '11px', borderTop: '1px solid #f5f5f5', paddingTop: '8px' }}>
                              <span>Delivery Charge (₹):</span>
                              <input 
                                type="number" 
                                style={{ width: '60px', border: '1.5px solid #ebdcd0', padding: '4px 6px', borderRadius: '6px', textAlign: 'right', outline: 'none' }} 
                                value={deliveryFee}
                                onChange={e => setDeliveryFee(parseInt(e.target.value) || 0)}
                              />
                            </div>

                            <div style={{ display: 'flex', gap: '6px', marginTop: '4px' }}>
                              <button onClick={() => setSubmittingBookingId(null)} className="btn-secondary" style={{ flex: 1, padding: '8px', fontSize: '11px' }}>Cancel</button>
                              <button 
                                onClick={() => handleSendQuote(b.id)}
                                className="btn-primary" 
                                style={{ flex: 1, padding: '8px', fontSize: '11px', backgroundColor: '#ff6f00' }}
                              >
                                Submit Quote
                              </button>
                            </div>
                          </div>
                        ) : (
                          <button 
                            onClick={() => {
                              setSubmittingBookingId(b.id);
                              const initialRates = {};
                              b.checklist.forEach(c => {
                                initialRates[c.item] = quotePrices[c.item] !== undefined ? quotePrices[c.item] : (itemPrices[c.item] || 50);
                              });
                              setQuotePrices(initialRates);
                            }}
                            className="btn-primary" 
                            style={{ width: '100%', padding: '8px', fontSize: '12px', backgroundColor: '#ff6f00', border: 'none' }}
                          >
                            Prepare Quotation
                          </button>
                        )}
                      </div>
                    ))
                  )}

                  {/* Bids History */}
                  <h3 style={{ fontSize: '13px', color: '#2e7d32', textTransform: 'uppercase', marginBottom: '8px', marginTop: '16px', textAlign: 'left' }}>Quotation History</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {bookings.filter(b => b.quotations[myStore.id]?.submitted).map(b => {
                      const bid = b.quotations[myStore.id];
                      const isSelected = b.selectedStoreId === myStore.id;
                      return (
                        <div key={b.id} style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '12px', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', textAlign: 'left' }}>
                          <div>
                            <strong style={{ fontSize: '12px' }}>{b.devoteeName}</strong>
                            <div style={{ fontSize: '10px', color: '#70665c' }}>Ritual: {b.ritualCategory}</div>
                            <div style={{ fontSize: '9px', color: '#a19385', marginTop: '2px' }}>Bid Price: ₹{bid.price} • Delivery: ₹{bid.deliveryFee}</div>
                          </div>
                          <span 
                            style={{ 
                              fontSize: '10px', 
                              fontWeight: 'bold', 
                              color: isSelected ? '#2e7d32' : '#70665c', 
                              backgroundColor: isSelected ? '#e8f5e9' : '#f5f5f5', 
                              padding: '2px 8px', 
                              borderRadius: '4px' 
                            }}
                          >
                            {isSelected ? '✓ Selected' : 'Pending'}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>
            )}

            {/* INVENTORY TAB */}
            {activeTab === 'inventory' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }} className="animate-slide-up">
                
                {/* Catalog Controls */}
                <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '16px', borderRadius: '20px', textAlign: 'left' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                    <h3 style={{ fontSize: '14px', margin: 0, fontWeight: 'bold' }}>Catalog stock & pricing</h3>
                    <span style={{ fontSize: '9px', backgroundColor: '#fff8e1', color: '#b78103', border: '1px solid #ffe082', padding: '2px 6px', borderRadius: '4px', fontWeight: 'bold' }}>Active</span>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    {Object.entries(itemPrices).map(([item, price]) => {
                      const stock = itemStocks[item] || 0;
                      const isLowStock = stock > 0 && stock < 5;
                      const isOutOfStock = stock === 0;

                      return (
                        <div key={item} style={{ display: 'flex', gap: '12px', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #f5f5f5' }}>
                          <img 
                            src={itemImages[item] || 'https://api.dicebear.com/7.x/initials/svg?seed=Pooja'} 
                            alt={item} 
                            style={{ width: '56px', height: '56px', borderRadius: '12px', objectFit: 'cover', border: '1px solid #ebdcd0', flexShrink: 0 }} 
                          />
                          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '4px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                              <span style={{ fontSize: '13px', fontWeight: 'bold', color: '#2b2620' }}>{item}</span>
                              {isOutOfStock ? (
                                <span style={{ fontSize: '8px', color: '#c62828', backgroundColor: '#ffebee', padding: '2px 6px', borderRadius: '4px', fontWeight: 'bold', flexShrink: 0 }}>OUT OF STOCK</span>
                              ) : isLowStock ? (
                                <span style={{ fontSize: '8px', color: '#e65100', backgroundColor: '#ffe0b2', padding: '2px 6px', borderRadius: '4px', fontWeight: 'bold', flexShrink: 0 }}>LOW STOCK ({stock})</span>
                              ) : null}
                            </div>
                            
                            <div style={{ display: 'flex', gap: '12px', marginTop: '2px' }}>
                              {/* Price Input field */}
                              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                <span style={{ fontSize: '10px', color: '#70665c', fontWeight: '600' }}>Price:</span>
                                <div style={{ display: 'flex', alignItems: 'center', position: 'relative' }}>
                                  <span style={{ position: 'absolute', left: '8px', fontSize: '10px', color: '#70665c' }}>₹</span>
                                  <input 
                                    type="number" 
                                    style={{ width: '50px', border: '1px solid #ebdcd0', padding: '4px 4px 4px 16px', borderRadius: '6px', fontSize: '11px', fontWeight: 'bold', outline: 'none', backgroundColor: '#faf8f5', color: '#2b2620' }}
                                    value={price}
                                    onChange={e => handlePriceChange(item, e.target.value)}
                                  />
                                </div>
                              </div>

                              {/* Stock Input field */}
                              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                <span style={{ fontSize: '10px', color: '#70665c', fontWeight: '600' }}>Stock:</span>
                                <input 
                                  type="number" 
                                  style={{ width: '45px', border: '1px solid #ebdcd0', padding: '4px 6px', borderRadius: '6px', fontSize: '11px', fontWeight: 'bold', outline: 'none', backgroundColor: '#faf8f5', color: '#2b2620' }}
                                  value={stock}
                                  onChange={e => handleStockChange(item, e.target.value)}
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Festival Pricing & CSV Upload Controls */}
                <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '16px', borderRadius: '20px', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <h3 style={{ fontSize: '13px', margin: 0, fontWeight: 'bold', color: '#ff6f00' }}>Vedic Campaign Overrides</h3>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: festivalPricingActive ? '#fff8e1' : '#faf8f5', padding: '10px', borderRadius: '12px', border: festivalPricingActive ? '1px solid #ffe082' : '1px solid #ebdcd0' }}>
                    <div>
                      <strong style={{ fontSize: '11px', display: 'block', color: '#2b2620' }}>Festival Discount Mode</strong>
                      <span style={{ fontSize: '9px', color: '#70665c' }}>Applies a flat 15% discount override for Campaign highlights.</span>
                    </div>
                    <button 
                      onClick={() => {
                        setFestivalPricingActive(!festivalPricingActive);
                        if (!festivalPricingActive) {
                          setItemPrices(prev => {
                            const discounted = {};
                            Object.entries(prev).forEach(([k, v]) => discounted[k] = Math.round(v * 0.85));
                            return discounted;
                          });
                          alert('Festival override active! 15% discount applied.');
                        } else {
                          setItemPrices({
                            'Haldi (Turmeric) - 50g': 40,
                            'Kumkum - 50g': 40,
                            'Coconuts': 120,
                            'Mango Leaves': 30,
                            'Betel Leaves & Nuts': 50,
                            'Rice - 1kg': 80,
                            'Ghee - 250g': 240,
                            'Panchapatra & Uddharini (Brass)': 490
                          });
                          alert('Festival override cleared. Normal rates restored.');
                        }
                      }}
                      style={{ padding: '6px 12px', border: 'none', borderRadius: '8px', color: 'white', fontSize: '11px', fontWeight: 'bold', backgroundColor: festivalPricingActive ? '#e65100' : '#ff6f00', cursor: 'pointer' }}
                    >
                      {festivalPricingActive ? 'Active' : 'Enable'}
                    </button>
                  </div>

                  <div style={{ borderTop: '1px solid #f5f5f5', paddingTop: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <span style={{ fontSize: '11px', fontWeight: 'bold', color: '#70665c' }}>Bulk Product Import:</span>
                    <button 
                      onClick={() => {
                        alert('CSV validation successful! Mock-imported 4 spiritual catalog items into inventory.');
                        setItemPrices(prev => ({
                          ...prev,
                          'Brass Deepam (Oil Lamp)': 650,
                          'Camphor (Karpur) - 100g': 90,
                          'Janeu (Sacred Thread) - 3pc': 30,
                          'Agarbatti (Incense) - Box': 60
                        }));
                        setItemStocks(prev => ({
                          ...prev,
                          'Brass Deepam (Oil Lamp)': 10,
                          'Camphor (Karpur) - 100g': 40,
                          'Janeu (Sacred Thread) - 3pc': 50,
                          'Agarbatti (Incense) - Box': 35
                        }));
                      }}
                      className="btn-secondary"
                      style={{ fontSize: '11px', padding: '10px' }}
                    >
                      📁 Upload Inventory CSV File
                    </button>
                  </div>
                </div>

              </div>
            )}

            {/* SETTLEMENTS TAB */}
            {activeTab === 'settlements' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }} className="animate-slide-up">
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                  <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '14px', borderRadius: '16px', textAlign: 'center' }}>
                    <div style={{ fontSize: '10px', color: '#70665c', fontWeight: 'bold', textTransform: 'uppercase' }}>Today's Payout</div>
                    <div style={{ fontSize: '18px', fontWeight: '800', color: '#2e7d32', marginTop: '4px' }}>₹3,500</div>
                  </div>
                  <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '14px', borderRadius: '16px', textAlign: 'center' }}>
                    <div style={{ fontSize: '10px', color: '#70665c', fontWeight: 'bold', textTransform: 'uppercase' }}>Escrow Held</div>
                    <div style={{ fontSize: '18px', fontWeight: '800', color: '#ff8f00', marginTop: '4px' }}>₹1,450</div>
                  </div>
                </div>

                <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '16px', borderRadius: '20px', textAlign: 'left' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <h3 style={{ fontSize: '13px', color: '#2b2620', margin: 0, fontWeight: 'bold' }}>Settlement Statements</h3>
                    <button 
                      onClick={() => alert('Downloading settlement statement invoice PDF...')}
                      style={{ background: 'none', border: 'none', color: '#ff6f00', fontSize: '10px', fontWeight: 'bold', textDecoration: 'underline', padding: 0, cursor: 'pointer' }}
                    >
                      Export PDF
                    </button>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {[
                      { ref: 'ST-99812', date: '14 Jul 2026', gross: 2450, tax: 120, net: 2330 },
                      { ref: 'ST-99210', date: '11 Jul 2026', gross: 3120, tax: 156, net: 2964 },
                      { ref: 'ST-98750', date: '08 Jul 2026', gross: 1890, tax: 94, net: 1796 }
                    ].map(st => (
                      <div key={st.ref} style={{ borderBottom: '1px solid #f5f5f5', paddingBottom: '8px', fontSize: '11px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                          <strong style={{ fontSize: '12px', color: '#2b2620' }}>₹{st.net}</strong>
                          <div style={{ color: '#70665c', fontSize: '10px', marginTop: '2px' }}>{st.date} • Ref: {st.ref}</div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <span style={{ color: '#2e7d32', fontWeight: 'bold' }}>Settled</span>
                          <div style={{ fontSize: '9px', color: '#70665c' }}>Comm: ₹{st.tax}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '16px', borderRadius: '20px', textAlign: 'left' }}>
                  <h3 style={{ fontSize: '13px', color: '#2b2620', marginBottom: '10px', fontWeight: 'bold' }}>Payout Destination</h3>
                  <div>
                    <label style={{ display: 'block', fontSize: '10px', fontWeight: 'bold', color: '#70665c', marginBottom: '4px' }}>UPI ID FOR DIRECT PAYMENTS</label>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <input type="text" style={inputStyle} value={myStore.upiId || 'krishna@okaxis'} readOnly />
                      <button onClick={() => alert('Edit payout destination details...')} className="btn-secondary" style={{ padding: '0 16px', fontSize: '12px', whiteSpace: 'nowrap' }}>Change</button>
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* REVIEWS TAB */}
            {activeTab === 'reviews' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }} className="animate-slide-up">
                
                <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '16px', borderRadius: '20px', textAlign: 'left' }}>
                  <h3 style={{ fontSize: '13px', color: '#2b2620', marginBottom: '12px', fontWeight: 'bold' }}>Vendor Quality Score</h3>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '11px', color: '#70665c' }}>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2px' }}>
                        <span>Product Quality</span>
                        <strong>4.8 ★</strong>
                      </div>
                      <div style={{ height: '6px', borderRadius: '3px', backgroundColor: '#f5f5f5', overflow: 'hidden' }}>
                        <div style={{ width: '96%', height: '100%', backgroundColor: '#ffc107' }} />
                      </div>
                    </div>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2px' }}>
                        <span>Packaging Authenticity</span>
                        <strong>4.6 ★</strong>
                      </div>
                      <div style={{ height: '6px', borderRadius: '3px', backgroundColor: '#f5f5f5', overflow: 'hidden' }}>
                        <div style={{ width: '92%', height: '100%', backgroundColor: '#ffc107' }} />
                      </div>
                    </div>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2px' }}>
                        <span>Delivery Speed & Timings</span>
                        <strong>4.7 ★</strong>
                      </div>
                      <div style={{ height: '6px', borderRadius: '3px', backgroundColor: '#f5f5f5', overflow: 'hidden' }}>
                        <div style={{ width: '94%', height: '100%', backgroundColor: '#ffc107' }} />
                      </div>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {[
                    { devotee: 'Raghavan K.', rating: 5, date: '14 Jul 2026', comment: 'All materials listed in Panditji checklist were fresh and properly packed in labeled covers. Extremely happy with Kumkum quality.' },
                    { devotee: 'Shruti Iyer', rating: 4, date: '10 Jul 2026', comment: 'Coconuts were big and perfect for Kalasha. Delivery was on time as scheduled.' }
                  ].map((rev, i) => (
                    <div key={i} style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '14px', borderRadius: '16px', textAlign: 'left' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                        <strong style={{ fontSize: '12px' }}>{rev.devotee}</strong>
                        <div style={{ display: 'flex', color: '#ffb300', fontSize: '10px' }}>{'★'.repeat(rev.rating)}</div>
                      </div>
                      <p style={{ margin: '4px 0', fontSize: '11px', color: '#70665c' }}>{rev.comment}</p>
                      <span style={{ fontSize: '9px', color: '#a19385' }}>{rev.date}</span>
                    </div>
                  ))}
                </div>

              </div>
            )}

            {/* PROFILE TAB */}
            {activeTab === 'profile' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }} className="animate-slide-up">
                
                <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '16px', borderRadius: '20px', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <h3 style={{ fontSize: '14px', margin: 0, fontWeight: 'bold' }}>Store Configuration</h3>
                  <div>
                    <label style={{ display: 'block', fontSize: '10px', fontWeight: 'bold', color: '#70665c', marginBottom: '4px' }}>STORE PARTNER NAME</label>
                    <input type="text" style={inputStyle} value={myStore.name} readOnly />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '10px', fontWeight: 'bold', color: '#70665c', marginBottom: '4px' }}>STORE PHYSICAL ADDRESS</label>
                    <textarea style={{ ...inputStyle, height: '70px', resize: 'none' }} value={myStore.address || 'No 42, Temple Road, Malleshwaram, Bengaluru'} readOnly />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '10px', fontWeight: 'bold', color: '#70665c', marginBottom: '4px' }}>OPERATIONAL RADIUS (KM)</label>
                    <input type="text" style={inputStyle} value={`${myStore.deliveryRadius || 10} km`} readOnly />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '10px', fontWeight: 'bold', color: '#70665c', marginBottom: '4px' }}>OPERATING SCHEDULE</label>
                    <input type="text" style={inputStyle} value={myStore.operatingHours || '06:00 AM - 08:30 PM'} readOnly />
                  </div>

                  <button 
                    onClick={() => {
                      setLoggedInStoreId('');
                      setStoreAuthState('login');
                      setOtpSent(false);
                      alert('Logged out successfully.');
                    }}
                    className="btn-secondary"
                    style={{ marginTop: '10px', width: '100%', padding: '12px', color: '#d32f2f', borderColor: '#d32f2f' }}
                  >
                    🚪 Log Out Store Partner Account
                  </button>
                </div>

              </div>
            )}

            {/* SUPPORT TAB */}
            {activeTab === 'support' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }} className="animate-slide-up">
                <h3 style={{ fontSize: '15px', color: '#ff6f00', textTransform: 'uppercase', textAlign: 'left', fontWeight: 'bold' }}>Partner Help Center</h3>
                
                <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '16px', borderRadius: '20px', textAlign: 'left' }}>
                  <strong style={{ fontSize: '13px', display: 'block', marginBottom: '8px' }}>Store Partner Support Chat</strong>
                  <p style={{ fontSize: '11px', color: '#70665c', margin: '0 0 16px 0' }}>Chat with our help desk to resolve payout errors, coordinate deliveries, or update verification documents.</p>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <button 
                      onClick={() => alert('Connecting to Partner support chat desk...')}
                      className="btn-primary" 
                      style={{ width: '100%', fontSize: '12px' }}
                    >
                      💬 Start Support Chat
                    </button>
                    <button 
                      onClick={() => alert('Calling Store Partner helpline at 1800-SAMAGRI-HELP...')}
                      className="btn-secondary" 
                      style={{ width: '100%', fontSize: '12px' }}
                    >
                      📞 Call Partner Helpline
                    </button>
                  </div>
                </div>

                <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '16px', borderRadius: '20px', textAlign: 'left' }}>
                  <strong style={{ fontSize: '12px', display: 'block', marginBottom: '6px' }}>Frequently Asked Questions</strong>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '11px', color: '#70665c' }}>
                    <div>
                      <strong>Q: When is payment settled?</strong>
                      <p style={{ margin: '2px 0 0 0' }}>A: Escrow funds are released to your bank/UPI instantly upon Devotee verifying delivery completion.</p>
                    </div>
                    <div style={{ borderTop: '1px solid #f5f5f5', paddingTop: '8px' }}>
                      <strong>Q: How do I boost my store?</strong>
                      <p style={{ margin: '2px 0 0 0' }}>A: Go to your Store Partner subscription dashboard, click boost, and subscribe to get featured on the devotee homepage.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

          </div>

          {/* Persistent Bottom Tab Bar */}
          <div className="bottom-nav">
            <div className={`bottom-tab ${activeTab === 'home' ? 'active' : ''}`} onClick={() => setActiveTab('home')}>
              <span className="bottom-tab-icon" style={{ fontSize: '20px' }}>🏡</span>
              <span>Home</span>
            </div>
            <div className={`bottom-tab ${activeTab === 'orders' ? 'active' : ''}`} onClick={() => { setActiveTab('orders'); setSelectedOrderId(null); }}>
              <span className="bottom-tab-icon" style={{ fontSize: '20px' }}>📦</span>
              <span>Orders</span>
            </div>
            <div className={`bottom-tab ${activeTab === 'inventory' ? 'active' : ''}`} onClick={() => setActiveTab('inventory')}>
              <span className="bottom-tab-icon" style={{ fontSize: '20px' }}>📋</span>
              <span>Inventory</span>
            </div>
            <div className={`bottom-tab ${activeTab === 'settlements' ? 'active' : ''}`} onClick={() => setActiveTab('settlements')}>
              <span className="bottom-tab-icon" style={{ fontSize: '20px' }}>💰</span>
              <span>Settlements</span>
            </div>
          </div>
        </>
      )}

      {/* Notifications Modal */}
      {notificationsModalOpen && (
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1000, display: 'flex', alignItems: 'flex-end' }} onClick={() => setNotificationsModalOpen(false)}>
          <div className="animate-slide-up" onClick={e => e.stopPropagation()} style={{ width: '100%', backgroundColor: 'white', borderTopLeftRadius: '24px', borderTopRightRadius: '24px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px', maxHeight: '80%', overflowY: 'auto', border: '1px solid #ebdcd0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontSize: '15px', display: 'flex', alignItems: 'center', gap: '6px', color: '#ff6f00', fontWeight: 'bold' }}>
                🔔 Notifications
              </h3>
              <button type="button" onClick={() => setNotificationsModalOpen(false)} style={{ background: 'none', border: 'none', fontSize: '18px', fontWeight: 'bold', cursor: 'pointer' }}>×</button>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '4px' }}>
              {notifications.filter(n => n.targetRole === 'store').length === 0 ? (
                <div style={{ textAlign: 'center', color: '#70665c', padding: '24px 0', fontSize: '12px' }}>
                  No new notifications.
                </div>
              ) : (
                notifications.filter(n => n.targetRole === 'store').map(n => (
                  <div key={n.id} style={{ display: 'flex', gap: '8px', padding: '12px', backgroundColor: n.read ? '#fcfbf9' : '#fffdf4', border: '1px solid #ebdcd0', borderRadius: '12px', fontSize: '12px', alignItems: 'flex-start' }}>
                    <div style={{ fontSize: '12px' }}>✨</div>
                    <div style={{ flex: 1, color: '#2b2620', lineHeight: '1.4', textAlign: 'left' }}>{n.message}</div>
                  </div>
                ))
              )}
            </div>
            
            {/* Notification alert preference switches */}
            <div style={{ borderTop: '1px solid #f5f5f5', paddingTop: '12px', marginTop: '8px', textAlign: 'left' }}>
              <strong style={{ fontSize: '11px', color: '#2b2620', display: 'block', marginBottom: '8px' }}>Alert Preferences:</strong>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '11px', color: '#70665c' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>WhatsApp Alerts</span>
                  <input type="checkbox" defaultChecked />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>SMS Notifications</span>
                  <input type="checkbox" defaultChecked />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Email Invoices</span>
                  <input type="checkbox" defaultChecked />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
