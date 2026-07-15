import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  ShieldAlert, Landmark, Sparkles, AlertTriangle, CheckCircle, 
  Clock, MapPin, User, ListPlus, Phone, RefreshCw, Send, Check,
  Star, Calendar
} from 'lucide-react';

export default function PurohitApp() {
  const {
    purohits, setPurohits, bookings, updateBookingStatus, 
    updateConsultationDetails, verifyBankPennyDrop, requestEmergencySwap, acceptEmergencySwap,
    notifications, setNotifications
  } = useApp();

  // Find Pt. Anantha (our default logged-in Purohit)
  const myProfile = purohits.find(p => p.id === 'pur-1') || purohits[0];
  const [activeTab, setActiveTab] = useState('home'); // home, requests, calendar, earnings, emergency, profile, checklist, reviews, support
  
  const getPurohitName = (id) => {
    const p = purohits.find(x => x.id === id);
    return p ? p.name : 'Unknown Pandit';
  };

  const [panditAuthState, setPanditAuthState] = useState('login'); // login, register
  const [loginMobile, setLoginMobile] = useState('+91 98450 12345');
  const [loginOtp, setLoginOtp] = useState(['4', '8', '2', '1', '•', '•']);
  const [otpSent, setOtpSent] = useState(false);
  const [notificationsModalOpen, setNotificationsModalOpen] = useState(false);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editProfileForm, setEditProfileForm] = useState({
    guruParampara: '',
    education: '',
    templeAssociation: '',
    experience: 0,
    basePrice: 0
  });

  const handleSaveProfile = () => {
    setPurohits(prev => prev.map(p => p.id === myProfile.id ? {
      ...p,
      guruParampara: editProfileForm.guruParampara,
      education: editProfileForm.education,
      templeAssociation: editProfileForm.templeAssociation,
      experience: editProfileForm.experience,
      basePrice: editProfileForm.basePrice
    } : p));
    setIsEditingProfile(false);
    alert('Public profile updated successfully!');
  };

  const handleCloseNotifications = () => {
    setNotificationsModalOpen(false);
    // Mark notifications as read
    setNotifications(prev => prev.map(n => n.targetRole === 'purohit' ? { ...n, read: true } : n));
  };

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

  const selectStyle = {
    ...inputStyle,
    height: '46px',
    backgroundColor: '#faf8f5',
    cursor: 'pointer'
  };
  
  // States for consultation editing
  const [editingBookingId, setEditingBookingId] = useState(null);
  const [editNotes, setEditNotes] = useState('');
  const [editPanchang, setEditPanchang] = useState({ tithi: 'Krishna Amavasya', nakshatra: 'Ardra', auspiciousTime: '09:12 AM - 10:48 AM' });
  const [newChecklistItem, setNewChecklistItem] = useState('');
  const [editChecklist, setEditChecklist] = useState([]);
  
  // Registration Wizard States
  const [regStep, setRegStep] = useState(1);
  const [regForm, setRegForm] = useState({
    fullName: 'Pt. Anantha Sharma',
    dob: '1984-08-15',
    gender: 'Male',
    mobile: '+91 98450 12345',
    email: 'anantha.sharma@gurupadukam.com',
    address: 'No. 42, 3rd Cross, Jayanagar',
    nativePlace: 'Gokarna, Karnataka',
    currentCity: 'Bengaluru',
    languages: ['Sanskrit', 'Kannada', 'Hindi', 'English'],
    experience: 22,
    guruParampara: 'Sringeri Peetham Shishya',
    templeAssociation: 'Gavi Gangadhareshwara Temple',
    education: 'Rig Veda, Veda Pathashala, Varanasi',
    expertise: ['Gruhapravesham', 'Ganapathi Homam', 'Satyanarayana Vratham', 'Navaratri Pujas'],
    aadhaar: '3210-4560-8912',
    pan: 'BGPKA1234F',
    selfieVerified: true,
    addressProof: 'Uploaded',
    certificates: 'Uploaded',
    profilePhoto: 'Uploaded',
    coverPhoto: 'Uploaded',
    acNum: '102030405060',
    ifsc: 'SBIN0004821',
    upi: 'anantha@okaxis',
    emergencyContact: '+91 99000 98765'
  });
  
  // KYC simulation states
  const [kycForm, setKycForm] = useState({ aadhaar: '3210-4560-8912', pan: 'BGPKA1234F', acNum: '102030405060', ifsc: 'SBIN0004821', upi: 'anantha@okaxis' });
  const [isPennyDropping, setIsPennyDropping] = useState(false);
  const [pennyDropSuccess, setPennyDropSuccess] = useState(false);
  
  // Emergency swap simulation state
  const [emergencyReason, setEmergencyReason] = useState('Family health emergency - traveling out of station.');

  // Penny Drop Simulation
  const handlePennyDrop = () => {
    setIsPennyDropping(true);
    setTimeout(() => {
      verifyBankPennyDrop(myProfile.id);
      setIsPennyDropping(false);
      setPennyDropSuccess(true);
    }, 1500);
  };

  // Setup editing for consultation
  const startEditingConsultation = (b) => {
    setEditingBookingId(b.id);
    setEditNotes(b.notes || '');
    setEditPanchang(b.panchangDetails || { tithi: 'Dwitiya', nakshatra: 'Pushya', auspiciousTime: '08:15 AM - 09:45 AM' });
    setEditChecklist([...b.checklist]);
  };

  const addChecklistItem = () => {
    if (newChecklistItem.trim()) {
      setEditChecklist(prev => [...prev, { item: newChecklistItem, quantity: '1 unit', checked: false }]);
      setNewChecklistItem('');
    }
  };

  const removeChecklistItem = (index) => {
    setEditChecklist(prev => prev.filter((_, i) => i !== index));
  };

  const handleSaveConsultation = () => {
    updateConsultationDetails(editingBookingId, editNotes, editPanchang, editChecklist);
    setEditingBookingId(null);
  };

  // Bookings that belong to Pt. Anantha
  const myBookings = bookings.filter(b => b.purohitId === myProfile.id);
  const pendingConsultations = myBookings.filter(b => b.status === 'Consultation Pending');
  const activeRituals = myBookings.filter(b => ['Advance Paid', 'Preparing', 'Out for Delivery', 'Delivered', 'Purohit Travelling', 'Ritual Started'].includes(b.status));

  // Find emergency swap requests on platform (excluding my active bookings if I am receiving, or show Pt Anantha's active booking request)
  const bookingsWithSwapRequest = bookings.filter(b => b.swapRequest && b.swapRequest.status === 'pending');

  const totalEarnings = 42000 + myBookings
    .filter(b => ['Ritual Completed', 'Settlement Released'].includes(b.status))
    .reduce((sum, b) => sum + b.paymentSplit.purohitDakshina, 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', backgroundColor: myProfile.kycStatus === 'Unsubmitted' ? '#0d0703' : '#fdfcfb' }}>
      {/* Profile Header */}
      {myProfile.kycStatus !== 'Unsubmitted' && (
        <div style={{ backgroundColor: 'white', padding: '16px', borderBottom: '1px solid #ebdcd0', display: 'flex', gap: '12px', alignItems: 'center' }}>
          <img 
            src={myProfile.avatar} 
            alt={myProfile.name} 
            onClick={() => setActiveTab('profile')} 
            style={{ width: '48px', height: '48px', borderRadius: '50%', objectFit: 'cover', cursor: 'pointer' }} 
          />
          <div style={{ flex: 1, cursor: 'pointer' }} onClick={() => setActiveTab('profile')}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <h2 style={{ fontSize: '16px', margin: 0 }}>{myProfile.name}</h2>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', marginTop: '2px' }}>
              <span style={{ padding: '2px 6px', backgroundColor: '#e8f5e9', color: '#2e7d32', borderRadius: '4px', fontWeight: 'bold' }}>
                {myProfile.kycStatus === 'Verified' ? 'Verified KYC' : 'Pending Verification'}
              </span>
              <span>•</span>
              <span style={{ color: '#70665c' }}>Rig Veda</span>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span 
              onClick={() => setNotificationsModalOpen(true)} 
              style={{ fontSize: '18px', cursor: 'pointer', position: 'relative', userSelect: 'none', padding: '6px' }}
              title="Notifications"
            >
              🔔
              {notifications.filter(n => n.targetRole === 'purohit' && !n.read).length > 0 && (
                <span style={{ position: 'absolute', top: '4px', right: '4px', width: '8px', height: '8px', backgroundColor: '#ff6f00', borderRadius: '50%' }}></span>
              )}
            </span>
          </div>
        </div>
      )}      {/* MAIN SCREEN DISPLAY */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '16px', paddingBottom: '76px' }}>
        
        {/* PANDIT AUTHENTICATION FLOW (LOGIN OR REGISTER) */}
        {myProfile.kycStatus === 'Unsubmitted' && (
          <div className="animate-slide-up">
            
            {/* 1. LOGIN SCREEN */}
            {panditAuthState === 'login' && (
              <div 
                style={{ 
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
                }}
              >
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
                  <User size={24} color="#ffc107" />
                </div>

                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '24px', fontWeight: '700', marginBottom: '8px', color: '#ffc107' }}>
                  Pandit Portal Login
                </h2>
                <p style={{ fontSize: '12px', color: '#ebdcd0', opacity: 0.85, textAlign: 'center', marginBottom: '24px', lineHeight: '1.45' }}>
                  Access your dashboard, manage rituals, and view settlements.
                </p>

                <div style={{ width: '100%', textAlign: 'left' }}>
                  <label style={{ fontSize: '10px', fontWeight: '700', color: '#ffcc80', display: 'block', marginBottom: '6px', letterSpacing: '0.8px', textTransform: 'uppercase' }}>Registered Mobile Number</label>
                  <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
                    <span style={{ padding: '12px 14px', backgroundColor: 'rgba(255,255,255,0.03)', borderRadius: '12px', border: '1px solid rgba(255, 193, 7, 0.15)', fontSize: '13px', fontWeight: '700', color: '#ffcc80', display: 'flex', alignItems: 'center' }}>+91</span>
                    <input 
                      type="text" 
                      value={loginMobile} 
                      onChange={e => setLoginMobile(e.target.value)}
                      placeholder="Enter mobile number"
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
                      <label style={{ fontSize: '10px', fontWeight: '700', color: '#ffcc80', display: 'block', marginBottom: '6px', letterSpacing: '0.8px', textTransform: 'uppercase' }}>6-Digit OTP</label>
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
                        if (loginMobile.replace(/\s+/g, '') === '+919845012345' || loginMobile.replace(/\s+/g, '') === '9845012345') {
                          setOtpSent(true);
                        } else {
                          alert('This mobile number is not registered. Please register as a new Pandit below.');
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
                      Send OTP
                    </button>
                  ) : (
                    <button 
                      onClick={() => {
                        setPurohits(prev => prev.map(p => p.id === 'pur-1' ? { ...p, kycStatus: 'Verified' } : p));
                        alert('Welcome back, Pt. Anantha Sharma!');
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
                      Verify & Login
                    </button>
                  )}

                  <div style={{ borderTop: '1px solid rgba(255, 193, 7, 0.15)', marginTop: '24px', paddingTop: '16px', textAlign: 'center' }}>
                    <span style={{ fontSize: '12px', color: '#ebdcd0', opacity: 0.85 }}>
                      New to GuruPadukam?{' '}
                      <span 
                        onClick={() => setPanditAuthState('register')} 
                        style={{ color: '#ffc107', fontWeight: 'bold', cursor: 'pointer', textDecoration: 'underline' }}
                      >
                        Register as a Pandit
                      </span>
                    </span>
                  </div>

                </div>
              </div>
            )}

            {/* 2. REGISTRATION WIZARD */}
            {panditAuthState === 'register' && (
              <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '20px', borderRadius: '24px', boxShadow: 'var(--shadow-sm)' }}>
                
                {/* Wizard Header / Progress Indicator */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <span style={{ fontSize: '11px', fontWeight: 'bold', color: '#ff6f00', textTransform: 'uppercase', letterSpacing: '0.8px' }}>Pandit Registration</span>
                  <span 
                    onClick={() => setPanditAuthState('login')} 
                    style={{ fontSize: '11px', fontWeight: 'bold', color: '#ff6f00', cursor: 'pointer', textDecoration: 'underline' }}
                  >
                    Back to Login
                  </span>
                </div>
                
                {/* Visual Progress Bar */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', fontSize: '11px', fontWeight: 'bold', color: '#70665c' }}>
                  <span>Vedic Onboarding Progress</span>
                  <span>Step {regStep} of 7</span>
                </div>
                <div style={{ width: '100%', height: '6px', backgroundColor: '#f2e8df', borderRadius: '3px', marginBottom: '24px', overflow: 'hidden' }}>
                  <div style={{ width: `${(regStep / 7) * 100}%`, height: '100%', backgroundColor: '#ff6f00', transition: 'width 0.3s ease' }}></div>
                </div>

                {/* STEP 1: Personal Details */}
                {regStep === 1 && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    <h3 style={{ fontSize: '15px', color: '#2b2620', fontWeight: 'bold', margin: '0 0 4px 0', textAlign: 'left' }}>1. Personal Details</h3>
                    <div style={{ textAlign: 'left' }}>
                      <label style={{ display: 'block', fontSize: '11px', fontWeight: 'bold', color: '#70665c', marginBottom: '4px' }}>FULL NAME</label>
                      <input type="text" style={inputStyle} value={regForm.fullName} onChange={e => setRegForm({...regForm, fullName: e.target.value})} />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', textAlign: 'left' }}>
                      <div>
                        <label style={{ display: 'block', fontSize: '11px', fontWeight: 'bold', color: '#70665c', marginBottom: '4px' }}>DATE OF BIRTH</label>
                        <input type="date" style={inputStyle} value={regForm.dob} onChange={e => setRegForm({...regForm, dob: e.target.value})} />
                      </div>
                      <div>
                        <label style={{ display: 'block', fontSize: '11px', fontWeight: 'bold', color: '#70665c', marginBottom: '4px' }}>GENDER</label>
                        <select style={selectStyle} value={regForm.gender} onChange={e => setRegForm({...regForm, gender: e.target.value})}>
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>
                    </div>
                    <div style={{ textAlign: 'left' }}>
                      <label style={{ display: 'block', fontSize: '11px', fontWeight: 'bold', color: '#70665c', marginBottom: '4px' }}>MOBILE NUMBER</label>
                      <input type="text" style={inputStyle} value={regForm.mobile} onChange={e => setRegForm({...regForm, mobile: e.target.value})} />
                    </div>
                    <div style={{ textAlign: 'left' }}>
                      <label style={{ display: 'block', fontSize: '11px', fontWeight: 'bold', color: '#70665c', marginBottom: '4px' }}>EMAIL ADDRESS</label>
                      <input type="email" style={inputStyle} value={regForm.email} onChange={e => setRegForm({...regForm, email: e.target.value})} />
                    </div>
                    <div style={{ textAlign: 'left' }}>
                      <label style={{ display: 'block', fontSize: '11px', fontWeight: 'bold', color: '#70665c', marginBottom: '4px' }}>RESIDENTIAL ADDRESS</label>
                      <input type="text" style={inputStyle} value={regForm.address} onChange={e => setRegForm({...regForm, address: e.target.value})} />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', textAlign: 'left' }}>
                      <div>
                        <label style={{ display: 'block', fontSize: '11px', fontWeight: 'bold', color: '#70665c', marginBottom: '4px' }}>NATIVE PLACE</label>
                        <input type="text" style={inputStyle} value={regForm.nativePlace} onChange={e => setRegForm({...regForm, nativePlace: e.target.value})} />
                      </div>
                      <div>
                        <label style={{ display: 'block', fontSize: '11px', fontWeight: 'bold', color: '#70665c', marginBottom: '4px' }}>CURRENT CITY</label>
                        <input type="text" style={inputStyle} value={regForm.currentCity} onChange={e => setRegForm({...regForm, currentCity: e.target.value})} />
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 2: Professional Background */}
                {regStep === 2 && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    <h3 style={{ fontSize: '15px', color: '#2b2620', fontWeight: 'bold', margin: '0 0 4px 0', textAlign: 'left' }}>2. Professional Background</h3>
                    <div style={{ textAlign: 'left' }}>
                      <label style={{ display: 'block', fontSize: '11px', fontWeight: 'bold', color: '#70665c', marginBottom: '4px' }}>VEDIC EDUCATION / GURUKULAM</label>
                      <input type="text" style={inputStyle} value={regForm.education} onChange={e => setRegForm({...regForm, education: e.target.value})} placeholder="e.g. Sama Veda Gurukulam, Gokarna" />
                    </div>
                    <div style={{ textAlign: 'left' }}>
                      <label style={{ display: 'block', fontSize: '11px', fontWeight: 'bold', color: '#70665c', marginBottom: '4px' }}>GURU PARAMPARA / TRADITION</label>
                      <input type="text" style={inputStyle} value={regForm.guruParampara} onChange={e => setRegForm({...regForm, guruParampara: e.target.value})} placeholder="e.g. Sringeri Peetham Shishya" />
                    </div>
                    <div style={{ textAlign: 'left' }}>
                      <label style={{ display: 'block', fontSize: '11px', fontWeight: 'bold', color: '#70665c', marginBottom: '4px' }}>TEMPLE ASSOCIATION (OPTIONAL)</label>
                      <input type="text" style={inputStyle} value={regForm.templeAssociation} onChange={e => setRegForm({...regForm, templeAssociation: e.target.value})} placeholder="e.g. Gavi Gangadhareshwara Temple" />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '10px', textAlign: 'left' }}>
                      <div>
                        <label style={{ display: 'block', fontSize: '11px', fontWeight: 'bold', color: '#70665c', marginBottom: '4px' }}>LANGUAGES KNOWN (COMMA SEP)</label>
                        <input type="text" style={inputStyle} value={regForm.languages.join(', ')} onChange={e => setRegForm({...regForm, languages: e.target.value.split(',').map(s => s.trim())})} />
                      </div>
                      <div>
                        <label style={{ display: 'block', fontSize: '11px', fontWeight: 'bold', color: '#70665c', marginBottom: '4px' }}>EXPERIENCE (YEARS)</label>
                        <input type="number" style={inputStyle} value={regForm.experience} onChange={e => setRegForm({...regForm, experience: parseInt(e.target.value) || 0})} />
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 3: Ritual Expertise */}
                {regStep === 3 && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', textAlign: 'left' }}>
                    <h3 style={{ fontSize: '15px', color: '#2b2620', fontWeight: 'bold', margin: '0 0 4px 0' }}>3. Ritual Expertise</h3>
                    <span style={{ fontSize: '11px', color: '#70665c' }}>Select the services you are certified and experienced to perform (from the master list):</span>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxHeight: '250px', overflowY: 'auto', padding: '2px' }}>
                      {['Gruhapravesham', 'Ganapathi Homam', 'Satyanarayana Vratham', 'Daily Pooja', 'Office / Shop Pooja', 'Navaratri Pujas', 'Sudarshana Homam', 'Vastu Shanti', 'Funeral & Aparam'].map(item => {
                        const isChecked = regForm.expertise.includes(item);
                        return (
                          <label key={item} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '12px', border: '1px solid #ebdcd0', borderRadius: '12px', backgroundColor: isChecked ? '#fff3e0' : 'white', cursor: 'pointer', fontSize: '13px', transition: 'all 0.2s' }}>
                            <input 
                              type="checkbox" 
                              checked={isChecked}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setRegForm({ ...regForm, expertise: [...regForm.expertise, item] });
                                } else {
                                  setRegForm({ ...regForm, expertise: regForm.expertise.filter(x => x !== item) });
                                }
                              }}
                            />
                            <strong>{item}</strong>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* STEP 4: Identity Documents */}
                {regStep === 4 && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', textAlign: 'left' }}>
                    <h3 style={{ fontSize: '15px', color: '#2b2620', fontWeight: 'bold', margin: '0 0 4px 0' }}>4. Identity Documents</h3>
                    <div>
                      <label style={{ display: 'block', fontSize: '11px', fontWeight: 'bold', color: '#70665c', marginBottom: '4px' }}>AADHAAR NUMBER</label>
                      <input type="text" style={inputStyle} value={regForm.aadhaar} onChange={e => setRegForm({...regForm, aadhaar: e.target.value})} placeholder="3210-4560-8912" />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '11px', fontWeight: 'bold', color: '#70665c', marginBottom: '4px' }}>PAN CARD NUMBER</label>
                      <input type="text" style={inputStyle} value={regForm.pan} onChange={e => setRegForm({...regForm, pan: e.target.value})} placeholder="BGPKA1234F" />
                    </div>
                    
                    <div style={{ borderTop: '1px solid #ebdcd0', paddingTop: '12px', marginTop: '4px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '12px', color: '#2b2620' }}>📸 Address Proof Document</span>
                        <span style={{ fontSize: '11px', color: '#2e7d32', fontWeight: 'bold' }}>✓ Uploaded</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '12px', color: '#2b2620' }}>🤳 Live Selfie Verification</span>
                        <span style={{ fontSize: '11px', color: '#2e7d32', fontWeight: 'bold' }}>✓ Completed</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 5: Profile Media */}
                {regStep === 5 && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', textAlign: 'left' }}>
                    <h3 style={{ fontSize: '15px', color: '#2b2620', fontWeight: 'bold', margin: '0 0 4px 0' }}>5. Profile Media</h3>
                    <span style={{ fontSize: '11px', color: '#70665c' }}>Add visual assets to display on your public profile page for devotees.</span>
                    
                    <div style={{ border: '2px dashed #ebdcd0', padding: '20px', borderRadius: '14px', textAlign: 'center', backgroundColor: '#faf6f0' }}>
                      <div style={{ fontSize: '24px', marginBottom: '6px' }}>🧔</div>
                      <strong style={{ fontSize: '12px', display: 'block' }}>Profile Photo</strong>
                      <span style={{ fontSize: '10px', color: '#2e7d32', fontWeight: 'bold' }}>✓ Selected & Optimized</span>
                    </div>

                    <div style={{ border: '2px dashed #ebdcd0', padding: '20px', borderRadius: '14px', textAlign: 'center', backgroundColor: '#faf6f0' }}>
                      <div style={{ fontSize: '24px', marginBottom: '6px' }}>🖼️</div>
                      <strong style={{ fontSize: '12px', display: 'block' }}>Cover Background Banner</strong>
                      <span style={{ fontSize: '10px', color: '#2e7d32', fontWeight: 'bold' }}>✓ Selected & Optimized</span>
                    </div>
                  </div>
                )}

                {/* STEP 6: Payout Details */}
                {regStep === 6 && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', textAlign: 'left' }}>
                    <h3 style={{ fontSize: '15px', color: '#2b2620', fontWeight: 'bold', margin: '0 0 4px 0' }}>6. Payout & Emergency</h3>
                    <div>
                      <label style={{ display: 'block', fontSize: '11px', fontWeight: 'bold', color: '#70665c', marginBottom: '4px' }}>BANK ACCOUNT NUMBER</label>
                      <input type="text" style={inputStyle} value={regForm.acNum} onChange={e => setRegForm({...regForm, acNum: e.target.value})} />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '11px', fontWeight: 'bold', color: '#70665c', marginBottom: '4px' }}>IFSC CODE</label>
                      <input type="text" style={inputStyle} value={regForm.ifsc} onChange={e => setRegForm({...regForm, ifsc: e.target.value})} />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '11px', fontWeight: 'bold', color: '#70665c', marginBottom: '4px' }}>UPI ID FOR INSTANT TRANSFERS</label>
                      <input type="text" style={inputStyle} value={regForm.upi} onChange={e => setRegForm({...regForm, upi: e.target.value})} />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '11px', fontWeight: 'bold', color: '#70665c', marginBottom: '4px' }}>EMERGENCY CONTACT NUMBER</label>
                      <input type="text" style={inputStyle} value={regForm.emergencyContact} onChange={e => setRegForm({...regForm, emergencyContact: e.target.value})} placeholder="In case of emergency handoffs" />
                    </div>
                  </div>
                )}

                {/* STEP 7: Review & Submit */}
                {regStep === 7 && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', textAlign: 'left' }}>
                    <h3 style={{ fontSize: '15px', color: '#2b2620', fontWeight: 'bold', margin: '0 0 4px 0' }}>7. Review & Submit</h3>
                    <span style={{ fontSize: '11px', color: '#70665c' }}>Please verify the registered details. Clicking submit initiates verification.</span>
                    
                    <div style={{ fontSize: '11px', display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '200px', overflowY: 'auto', border: '1px solid #ebdcd0', padding: '12px', borderRadius: '12px', backgroundColor: '#faf6f0' }}>
                      <div><strong>Name:</strong> {regForm.fullName} <span style={{ color: '#ff6f00', cursor: 'pointer', marginLeft: '6px' }} onClick={() => setRegStep(1)}>[Edit]</span></div>
                      <div><strong>DOB / Gender:</strong> {regForm.dob} ({regForm.gender})</div>
                      <div><strong>Mobile:</strong> {regForm.mobile}</div>
                      <div><strong>Email:</strong> {regForm.email}</div>
                      <div><strong>Vedic Education:</strong> {regForm.education} <span style={{ color: '#ff6f00', cursor: 'pointer', marginLeft: '6px' }} onClick={() => setRegStep(2)}>[Edit]</span></div>
                      <div><strong>Experience:</strong> {regForm.experience} years</div>
                      <div><strong>Expertise:</strong> {regForm.expertise.join(', ')} <span style={{ color: '#ff6f00', cursor: 'pointer', marginLeft: '6px' }} onClick={() => setRegStep(3)}>[Edit]</span></div>
                      <div><strong>Aadhaar / PAN:</strong> {regForm.aadhaar} / {regForm.pan} <span style={{ color: '#ff6f00', cursor: 'pointer', marginLeft: '6px' }} onClick={() => setRegStep(4)}>[Edit]</span></div>
                      <div><strong>UPI Account:</strong> {regForm.upi} <span style={{ color: '#ff6f00', cursor: 'pointer', marginLeft: '6px' }} onClick={() => setRegStep(6)}>[Edit]</span></div>
                    </div>
                  </div>
                )}

                {/* Wizard Navigation Footer */}
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '24px', gap: '10px' }}>
                  {regStep > 1 ? (
                    <button 
                      type="button" 
                      onClick={() => setRegStep(s => s - 1)} 
                      className="btn-secondary" 
                      style={{ flex: 1, padding: '10px' }}
                    >
                      Back
                    </button>
                  ) : (
                    <div style={{ flex: 1 }} />
                  )}

                  {regStep < 7 ? (
                    <button 
                      type="button" 
                      onClick={() => setRegStep(s => s + 1)} 
                      className="btn-primary" 
                      style={{ flex: 1, padding: '10px' }}
                    >
                      Next
                    </button>
                  ) : (
                    <button 
                      type="button" 
                      onClick={() => {
                        // Update Pt. Anantha to Pending and set details
                        setPurohits(prev => prev.map(p => p.id === myProfile.id ? { 
                          ...p, 
                          kycStatus: 'Pending',
                          name: regForm.fullName,
                          education: regForm.education,
                          languages: regForm.languages,
                          expertise: regForm.expertise,
                          experience: regForm.experience,
                          guruParampara: regForm.guruParampara,
                          templeAssociation: regForm.templeAssociation
                        } : p));
                        alert('Registration submitted! Redirecting to Verification Tracker.');
                      }} 
                      className="btn-primary" 
                      style={{ flex: 1, padding: '10px', background: 'linear-gradient(135deg, #ffe082 0%, #ffc107 100%)', color: '#3e0c05' }}
                    >
                      Submit
                    </button>
                  )}
                </div>

              </div>
            )}
          </div>
        )}

        {/* VERIFICATION STATUS DASHBOARD */}
        {myProfile.kycStatus === 'Pending' && (
          <div className="animate-slide-up" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            
            {/* Status Banner */}
            <div style={{ backgroundColor: '#ffe0b2', border: '1px solid #ffe082', padding: '14px', borderRadius: '16px', display: 'flex', gap: '10px', color: '#e65100', textAlign: 'left' }}>
              <Clock size={20} style={{ flexShrink: 0, marginTop: '2px' }} />
              <div>
                <div style={{ fontSize: '13px', fontWeight: 'bold' }}>Profile Under Review</div>
                <div style={{ fontSize: '11px', marginTop: '2px' }}>Your profile will remain hidden from devotees until KYC documentation is verified.</div>
              </div>
            </div>

            {/* Progress Tracker Card */}
            <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '16px', borderRadius: '16px', textAlign: 'left' }}>
              <h3 style={{ fontSize: '14px', marginBottom: '16px', color: '#ff6f00', fontWeight: 'bold' }}>
                Onboarding Verification Tracker
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '12px' }}>
                
                {/* Step 1: Documents Uploaded */}
                <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                  <div style={{ width: '20px', height: '20px', borderRadius: '50%', backgroundColor: '#e8f5e9', color: '#2e7d32', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: 'bold', flexShrink: 0 }}>✓</div>
                  <div>
                    <div style={{ fontWeight: 'bold' }}>Documents Uploaded</div>
                    <div style={{ fontSize: '10px', color: '#70665c' }}>Aadhaar Card, PAN Card, Selfie verification, and Vedic certificates.</div>
                  </div>
                </div>

                {/* Step 2: Bank Details Added */}
                <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                  <div style={{ width: '20px', height: '20px', borderRadius: '50%', backgroundColor: '#e8f5e9', color: '#2e7d32', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: 'bold', flexShrink: 0 }}>✓</div>
                  <div>
                    <div style={{ fontWeight: 'bold' }}>Bank Details Added</div>
                    <div style={{ fontSize: '10px', color: '#70665c' }}>IFSC & Account number mapped for secure payouts.</div>
                  </div>
                </div>

                {/* Step 3: ₹1 Penny Drop Verification */}
                <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                  {myProfile.bankVerified || pennyDropSuccess ? (
                    <div style={{ width: '20px', height: '20px', borderRadius: '50%', backgroundColor: '#e8f5e9', color: '#2e7d32', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: 'bold', flexShrink: 0 }}>✓</div>
                  ) : (
                    <div style={{ width: '20px', height: '20px', borderRadius: '50%', backgroundColor: '#ffe0b2', color: '#e65100', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: 'bold', flexShrink: 0 }}>!</div>
                  )}
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ fontWeight: 'bold' }}>₹1 Verification Penny Drop</div>
                      {myProfile.bankVerified || pennyDropSuccess ? (
                        <span style={{ fontSize: '10px', color: '#2e7d32', fontWeight: 'bold' }}>Success</span>
                      ) : (
                        <button 
                          onClick={handlePennyDrop}
                          disabled={isPennyDropping}
                          style={{ padding: '3px 8px', fontSize: '9px', backgroundColor: '#ff6f00', border: 'none', color: 'white', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
                        >
                          {isPennyDropping ? 'Testing...' : 'Run Test'}
                        </button>
                      )}
                    </div>
                    <div style={{ fontSize: '10px', color: '#70665c' }}>Penny drop transaction to validate name matching.</div>
                  </div>
                </div>

                {/* Step 4: Admin Review */}
                <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                  <div style={{ width: '20px', height: '20px', borderRadius: '50%', backgroundColor: '#f2e8df', color: '#70665c', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: 'bold', flexShrink: 0 }}>4</div>
                  <div>
                    <div style={{ fontWeight: 'bold' }}>Super Admin Final Review</div>
                    <div style={{ fontSize: '10px', color: '#70665c' }}>Verification queue audit by GuruPadukam support.</div>
                  </div>
                </div>
              </div>

              {/* Review Time Expectations */}
              <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#fdfbf9', borderRadius: '8px', border: '1px solid #ebdcd0', fontSize: '11px', color: '#70665c', textAlign: 'center' }}>
                ⌛ Usually reviewed and approved within <strong>2 business days</strong>.
              </div>
            </div>

            {/* Test Simulation Controls */}
            <div style={{ borderTop: '1px solid #ebdcd0', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <button 
                onClick={() => {
                  setPurohits(prev => prev.map(p => p.id === myProfile.id ? { ...p, kycStatus: 'Verified' } : p));
                  alert('Verification Approved! Welcome to the live Pandit Dashboard.');
                }}
                className="btn-primary"
                style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
              >
                <CheckCircle size={16} /> Simulate Admin Approval
              </button>

              <button 
                onClick={() => {
                  setPurohits(prev => prev.map(p => p.id === myProfile.id ? { ...p, kycStatus: 'Unsubmitted' } : p));
                  setRegStep(1);
                }}
                className="btn-secondary"
                style={{ width: '100%' }}
              >
                Reset KYC & View 7-Step Wizard
              </button>
            </div>

          </div>
        )}

        {/* ACTIVE MAIN VIEWS (If KYC Approved) */}
        {myProfile.kycStatus === 'Verified' && (
          <div className="animate-slide-up">
            {/* HOME VIEW */}
            {activeTab === 'home' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }} className="animate-slide-up">
                {/* Today's Status Card */}
                <div style={{ margin: '0 0 16px 0', padding: '14px', borderRadius: '16px', background: 'linear-gradient(135deg, #3e2723 0%, #1a0f0d 100%)', color: 'white', boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <span style={{ fontSize: '11px', color: '#ffb300', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Sparkles size={12} /> Today's Status
                    </span>
                    <span style={{ fontSize: '10px', backgroundColor: 'rgba(255,255,255,0.15)', padding: '2px 8px', borderRadius: '8px' }}>15 Jul 2026</span>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '12px' }}>
                    <div><span style={{ color: '#d7ccc8' }}>Availability:</span> <strong style={{ color: myProfile.availability === 'Available' ? '#a5d6a7' : '#ffcc80' }}>{myProfile.availability || 'Available'}</strong></div>
                    <div><span style={{ color: '#d7ccc8' }}>Today's Bookings:</span> <strong style={{ color: '#ffcc80' }}>{myBookings.filter(b => b.date === '2026-07-15').length}</strong></div>
                    <div style={{ gridColumn: 'span 2' }}>
                      <span style={{ color: '#d7ccc8' }}>Next Ritual:</span>{' '}
                      {(() => {
                        const upcoming = myBookings
                          .filter(b => !['Ritual Completed', 'Settlement Released', 'Closed'].includes(b.status))
                          .sort((a, b) => new Date(a.date) - new Date(b.date))[0];
                        
                        if (upcoming) {
                          return (
                            <strong style={{ color: '#ffcc80' }}>
                              {upcoming.ritualCategory} ({upcoming.date} • {upcoming.timeSlot})
                            </strong>
                          );
                        }
                        return <strong style={{ color: '#ffcc80' }}>None scheduled</strong>;
                      })()}
                    </div>
                  </div>
                </div>

                {/* Earnings Banner */}
                <div 
                  onClick={() => setActiveTab('earnings')}
                  style={{ 
                    margin: '0 0 16px 0', 
                    borderRadius: '16px', 
                    overflow: 'hidden', 
                    position: 'relative',
                    border: '1px solid #ebdcd0',
                    boxShadow: 'var(--shadow-sm)',
                    background: 'linear-gradient(135deg, #1b3a1e 0%, #0a1c0d 100%)',
                    height: '140px',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                    padding: '14px',
                    color: 'white'
                  }}
                >
                  <span style={{ fontSize: '9px', backgroundColor: '#ffd54f', color: '#2b2620', padding: '2px 6px', borderRadius: '4px', fontWeight: 'bold', alignSelf: 'flex-start', marginBottom: '4px' }}>FINANCIAL SUMMARY</span>
                  <h3 style={{ fontSize: '15px', color: '#fff', marginBottom: '2px' }}>This Month's Earnings</h3>
                  <p style={{ fontSize: '10px', color: '#ddd', marginBottom: '8px' }}>Total dakshina earned and payouts processed this month.</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '20px', fontWeight: '800', color: '#ffd54f' }}>₹{totalEarnings.toLocaleString('en-IN')}</span>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveTab('earnings');
                      }}
                      style={{ padding: '6px 12px', backgroundColor: '#ff6f00', border: 'none', borderRadius: '8px', color: 'white', fontSize: '11px', fontWeight: 'bold', cursor: 'pointer' }}
                    >
                      Full Ledger →
                    </button>
                  </div>
                </div>

                {/* Quick Actions Grid */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 0 8px 0' }}>
                  <h2 style={{ fontSize: '15px', color: '#2b2620' }}>Quick Actions</h2>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px', marginBottom: '16px' }}>
                  {[
                    { id: 'requests', name: 'Requests', icon: '📥', badge: pendingConsultations.length },
                    { id: 'calendar', name: 'Calendar', icon: '📅' },
                    { id: 'checklist', name: 'Checklist', icon: '📋' },
                    { id: 'reviews', name: 'Reviews', icon: '⭐' },
                    { id: 'earnings', name: 'Earnings', icon: '💰' },
                    { id: 'emergency', name: 'Emergency', icon: '🚨' },
                    { id: 'profile', name: 'Profile', icon: '👤' },
                    { id: 'support', name: 'Support', icon: '💬' }
                  ].map(action => (
                    <div 
                      key={action.id} 
                      onClick={() => setActiveTab(action.id)}
                      className="category-card"
                      style={{ 
                        flex: 'unset', 
                        position: 'relative',
                        padding: '10px 4px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        height: '76px'
                      }}
                    >
                      <div className="category-icon" style={{ fontSize: '20px', width: 'auto', height: 'auto', marginBottom: '4px' }}>
                        {action.icon}
                      </div>
                      <span className="category-label" style={{ fontSize: '11px', fontWeight: '600' }}>
                        {action.name}
                      </span>
                      {action.badge > 0 && (
                        <span style={{ 
                          position: 'absolute', 
                          top: '-4px', 
                          right: '-4px', 
                          backgroundColor: '#d32f2f', 
                          color: 'white', 
                          fontSize: '9px', 
                          fontWeight: 'bold', 
                          padding: '2px 6px', 
                          borderRadius: '10px',
                          boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                          animation: 'pulse-badge 1.5s infinite'
                        }}>
                          {action.badge}
                        </span>
                      )}
                    </div>
                  ))}
                </div>

                {/* Upcoming rituals section */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0 8px 0' }}>
                  <h2 style={{ fontSize: '15px', color: '#2b2620' }}>Upcoming Rituals</h2>
                  <span 
                    style={{ fontSize: '11px', color: '#ff6f00', fontWeight: '600', cursor: 'pointer' }} 
                    onClick={() => setActiveTab('requests')}
                  >
                    See all
                  </span>
                </div>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {myBookings.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '20px', backgroundColor: 'white', borderRadius: '16px', border: '1px solid #ebdcd0', color: '#70665c', fontSize: '12px' }}>
                      No upcoming rituals scheduled.
                    </div>
                  ) : (
                    myBookings.slice(0, 3).map(b => (
                      <div 
                        key={b.id} 
                        onClick={() => { setActiveTab('requests'); }}
                        style={{ display: 'flex', gap: '12px', padding: '12px', backgroundColor: 'white', borderRadius: '16px', border: '1px solid #ebdcd0', cursor: 'pointer', transition: 'all 0.2s' }}
                      >
                        {/* Devotee Initials Avatar */}
                        <div style={{ 
                          width: '60px', 
                          height: '60px', 
                          borderRadius: '12px', 
                          backgroundColor: '#ffe0b2', 
                          color: '#e65100', 
                          display: 'flex', 
                          alignItems: 'center', 
                          justifyContent: 'center', 
                          fontSize: '18px', 
                          fontWeight: 'bold',
                          flexShrink: 0
                        }}>
                          {b.devoteeName.split(' ').map(n => n[0]).join('')}
                        </div>
                        
                        <div style={{ flex: 1 }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <h3 style={{ fontSize: '14px', color: '#2b2620' }}>{b.devoteeName}</h3>
                            <span style={{ 
                              fontSize: '9px', 
                              backgroundColor: b.status.includes('Paid') || b.status.includes('Completed') ? '#e8f5e9' : '#fff3e0', 
                              color: b.status.includes('Paid') || b.status.includes('Completed') ? '#2e7d32' : '#ff6f00', 
                              padding: '2px 6px', 
                              borderRadius: '4px', 
                              fontWeight: 'bold' 
                            }}>
                              {b.status}
                            </span>
                          </div>
                          
                          <p style={{ margin: '4px 0 2px 0', fontSize: '12px', fontWeight: '600', color: '#2b2620' }}>{b.ritualCategory}</p>
                          <p style={{ margin: '2px 0', fontSize: '11px', color: '#70665c' }}>📅 {b.date} • ⏰ {b.timeSlot}</p>
                          
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '6px' }}>
                            <span style={{ fontSize: '11px', color: '#70665c' }}>Dakshina: <strong style={{ color: '#ff6f00' }}>₹{b.paymentSplit.purohitDakshina}</strong></span>
                            <span style={{ fontSize: '10px', color: b.escrowPaid ? '#2e7d32' : '#f57c00', fontWeight: 'bold' }}>
                              {b.escrowPaid ? '✓ Escrow Secured' : 'Payment Pending'}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
            {activeTab === 'profile' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }} className="animate-slide-up">
                
                {/* Hero profile header card */}
                <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '24px', overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}>
                  <div style={{ height: '80px', background: 'linear-gradient(135deg, #3e2723 0%, #1a0c02 100%)', position: 'relative' }}>
                    <div style={{ position: 'absolute', bottom: '-30px', left: '20px' }}>
                      <img 
                        src={myProfile.avatar} 
                        alt={myProfile.name} 
                        style={{ width: '70px', height: '70px', borderRadius: '50%', border: '3px solid #ffb300', objectFit: 'cover', boxShadow: '0 4px 10px rgba(0,0,0,0.15)' }} 
                      />
                    </div>
                  </div>
                  
                  <div style={{ padding: '40px 20px 20px 20px', textAlign: 'left' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div>
                        <h4 style={{ fontSize: '18px', fontWeight: '800', margin: '0 0 2px 0', color: '#2b2620' }}>{myProfile.name}</h4>
                        <span style={{ fontSize: '12px', color: '#ff6f00', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <Sparkles size={12} /> {myProfile.guruParampara}
                        </span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '4px', backgroundColor: '#fff8e1', padding: '4px 8px', borderRadius: '8px', border: '1px solid #ffe082' }}>
                        <Star size={14} color="#ffb300" fill="#ffb300" />
                        <span style={{ fontSize: '12px', fontWeight: '700', color: '#b78103' }}>4.9</span>
                      </div>
                    </div>

                    {/* Quick Stats Grid */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px', marginTop: '20px', borderTop: '1px solid #f5f5f5', paddingTop: '16px' }}>
                      <div style={{ textAlign: 'center', backgroundColor: '#faf8f5', padding: '10px', borderRadius: '12px', border: '1px solid #ebdcd0' }}>
                        <div style={{ fontSize: '16px', fontWeight: '800', color: '#ff6f00' }}>{myProfile.experience}+</div>
                        <div style={{ fontSize: '9px', color: '#70665c', textTransform: 'uppercase', fontWeight: '700', marginTop: '2px' }}>Yrs Exp</div>
                      </div>
                      <div style={{ textAlign: 'center', backgroundColor: '#faf8f5', padding: '10px', borderRadius: '12px', border: '1px solid #ebdcd0' }}>
                        <div style={{ fontSize: '16px', fontWeight: '800', color: '#2e7d32' }}>₹{myProfile.basePrice}</div>
                        <div style={{ fontSize: '9px', color: '#70665c', textTransform: 'uppercase', fontWeight: '700', marginTop: '2px' }}>Base Price</div>
                      </div>
                      <div style={{ textAlign: 'center', backgroundColor: '#faf8f5', padding: '10px', borderRadius: '12px', border: '1px solid #ebdcd0' }}>
                        <div style={{ fontSize: '16px', fontWeight: '800', color: '#2b2620' }}>150+</div>
                        <div style={{ fontSize: '9px', color: '#70665c', textTransform: 'uppercase', fontWeight: '700', marginTop: '2px' }}>Pujas Done</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Vedic credentials card */}
                <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '18px', borderRadius: '20px', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '14px', boxShadow: 'var(--shadow-sm)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#ff6f00', borderBottom: '1px solid #f5f5f5', paddingBottom: '10px' }}>
                    <Landmark size={16} />
                    <h3 style={{ fontSize: '13px', fontWeight: '800', textTransform: 'uppercase', margin: 0 }}>Vedic Credentials</h3>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '12px' }}>
                    <div>
                      <strong style={{ color: '#70665c', display: 'block', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: '2px' }}>Vedic Gurukulam Education</strong>
                      <span style={{ color: '#2b2620', fontWeight: '500' }}>{myProfile.education}</span>
                    </div>

                    {myProfile.templeAssociation && (
                      <div>
                        <strong style={{ color: '#70665c', display: 'block', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: '2px' }}>Temple Association</strong>
                        <span style={{ color: '#2b2620', fontWeight: '500' }}>{myProfile.templeAssociation}</span>
                      </div>
                    )}

                    <div>
                      <strong style={{ color: '#70665c', display: 'block', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: '2px' }}>Veda Shakha / Sampradaya</strong>
                      <span style={{ color: '#2b2620', fontWeight: '500' }}>Krishna Yajur Veda / Smartha</span>
                    </div>
                  </div>
                </div>

                {/* Offerings & Language Card */}
                <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '18px', borderRadius: '20px', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '14px', boxShadow: 'var(--shadow-sm)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#ff6f00', borderBottom: '1px solid #f5f5f5', paddingBottom: '10px' }}>
                    <ListPlus size={16} />
                    <h3 style={{ fontSize: '13px', fontWeight: '800', textTransform: 'uppercase', margin: 0 }}>Rituals & Languages</h3>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '12px' }}>
                    <div>
                      <strong style={{ color: '#70665c', display: 'block', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: '6px' }}>Languages Spoken</strong>
                      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                        {myProfile.languages.map(l => (
                          <span key={l} style={{ padding: '4px 10px', backgroundColor: '#faf6f0', border: '1px solid #ebdcd0', borderRadius: '8px', fontSize: '11px', color: '#70665c', fontWeight: '500' }}>
                            {l}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <strong style={{ color: '#70665c', display: 'block', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: '6px' }}>Ritual Expertise</strong>
                      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                        {myProfile.expertise.map(e => (
                          <span key={e} style={{ padding: '4px 10px', backgroundColor: '#fff3e0', border: '1px solid #ffe082', borderRadius: '8px', fontSize: '11px', color: '#e65100', fontWeight: '600' }}>
                            {e}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Edit Public Profile / Form Block */}
                <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '18px', borderRadius: '20px', textAlign: 'left', boxShadow: 'var(--shadow-sm)' }}>
                  {isEditingProfile ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      <h4 style={{ fontSize: '13px', fontWeight: '800', textTransform: 'uppercase', color: '#ff6f00', margin: '0 0 6px 0' }}>Edit Public Details</h4>
                      <div>
                        <label style={{ display: 'block', fontSize: '10px', fontWeight: 'bold', color: '#70665c', marginBottom: '4px' }}>GURU PARAMPARA</label>
                        <input type="text" style={inputStyle} value={editProfileForm.guruParampara} onChange={e => setEditProfileForm({...editProfileForm, guruParampara: e.target.value})} />
                      </div>
                      <div>
                        <label style={{ display: 'block', fontSize: '10px', fontWeight: 'bold', color: '#70665c', marginBottom: '4px' }}>VEDIC EDUCATION</label>
                        <input type="text" style={inputStyle} value={editProfileForm.education} onChange={e => setEditProfileForm({...editProfileForm, education: e.target.value})} />
                      </div>
                      <div>
                        <label style={{ display: 'block', fontSize: '10px', fontWeight: 'bold', color: '#70665c', marginBottom: '4px' }}>TEMPLE ASSOCIATION</label>
                        <input type="text" style={inputStyle} value={editProfileForm.templeAssociation} onChange={e => setEditProfileForm({...editProfileForm, templeAssociation: e.target.value})} />
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                        <div>
                          <label style={{ display: 'block', fontSize: '10px', fontWeight: 'bold', color: '#70665c', marginBottom: '4px' }}>EXPERIENCE (YEARS)</label>
                          <input type="number" style={inputStyle} value={editProfileForm.experience} onChange={e => setEditProfileForm({...editProfileForm, experience: parseInt(e.target.value) || 0})} />
                        </div>
                        <div>
                          <label style={{ display: 'block', fontSize: '10px', fontWeight: 'bold', color: '#70665c', marginBottom: '4px' }}>BASE PRICE (₹)</label>
                          <input type="number" style={inputStyle} value={editProfileForm.basePrice} onChange={e => setEditProfileForm({...editProfileForm, basePrice: parseInt(e.target.value) || 0})} />
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                        <button type="button" onClick={() => setIsEditingProfile(false)} className="btn-secondary" style={{ flex: 1, padding: '10px' }}>Cancel</button>
                        <button type="button" onClick={handleSaveProfile} className="btn-primary" style={{ flex: 1, padding: '10px' }}>Save Changes</button>
                      </div>
                    </div>
                  ) : (
                    <button 
                      onClick={() => {
                        setEditProfileForm({
                          guruParampara: myProfile.guruParampara || '',
                          education: myProfile.education || '',
                          templeAssociation: myProfile.templeAssociation || '',
                          experience: myProfile.experience || 0,
                          basePrice: myProfile.basePrice || 0
                        });
                        setIsEditingProfile(true);
                      }}
                      className="btn-secondary"
                      style={{ padding: '10px', width: '100%', fontSize: '12px' }}
                    >
                      ✏️ Edit Public Profile
                    </button>
                  )}
                </div>

                {/* Status Availability Settings */}
                <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '18px', borderRadius: '20px', boxShadow: 'var(--shadow-sm)' }}>
                  <h3 style={{ fontSize: '14px', marginBottom: '8px', fontWeight: '800', color: '#2b2620', textAlign: 'left' }}>Set Your Availability</h3>
                  <p style={{ fontSize: '11px', color: '#70665c', marginBottom: '14px', textAlign: 'left' }}>Devotees can see your current status in real-time before booking.</p>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {['Available', 'Busy', 'On Ritual', 'Emergency Mode', 'Offline'].map(status => (
                      <button
                        key={status}
                        onClick={() => {
                          setPurohits(prev => prev.map(p => p.id === myProfile.id ? { ...p, availability: status } : p));
                        }}
                        style={{
                          padding: '10px 14px',
                          borderRadius: '12px',
                          border: myProfile.availability === status ? '1.5px solid #ff6f00' : '1px solid #ebdcd0',
                          backgroundColor: myProfile.availability === status ? '#fff3e0' : 'white',
                          color: myProfile.availability === status ? '#e65100' : '#2b2620',
                          fontSize: '12px',
                          fontWeight: myProfile.availability === status ? '800' : '600',
                          cursor: 'pointer',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          transition: 'all 0.2s ease',
                          outline: 'none'
                        }}
                      >
                        <span>{status}</span>
                        {myProfile.availability === status && <CheckCircle size={14} color="#e65100" />}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Financial Ledger Card */}
                <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '18px', borderRadius: '20px', boxShadow: 'var(--shadow-sm)' }}>
                  <h3 style={{ fontSize: '14px', marginBottom: '12px', fontWeight: '800', color: '#2b2620', textAlign: 'left' }}>Financial Ledger</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', textAlign: 'center' }}>
                    <div style={{ borderRight: '1px solid #ebdcd0', paddingRight: '8px' }}>
                      <div style={{ fontSize: '10px', color: '#70665c', fontWeight: '700', textTransform: 'uppercase', marginBottom: '4px' }}>Today's Earnings</div>
                      <div style={{ fontSize: '20px', fontWeight: '800', color: '#2e7d32' }}>₹3,500</div>
                    </div>
                    <div style={{ paddingLeft: '8px' }}>
                      <div style={{ fontSize: '10px', color: '#70665c', fontWeight: '700', textTransform: 'uppercase', marginBottom: '4px' }}>Escrow Held</div>
                      <div style={{ fontSize: '20px', fontWeight: '800', color: '#ff8f00' }}>
                        ₹{bookings.filter(b => b.purohitId === myProfile.id && b.status === 'Advance Paid').reduce((acc, curr) => acc + curr.paymentSplit.purohitDakshina, 0)}
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            )}


            {/* REQUESTS TAB */}
            {activeTab === 'requests' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }} className="animate-slide-up">
                
                {/* 1. Pending consultations */}
                {pendingConsultations.length > 0 && (
                  <div>
                    <h3 style={{ fontSize: '13px', color: '#ff6f00', textTransform: 'uppercase', marginBottom: '8px' }}>Pending Consultations</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {pendingConsultations.map(b => (
                        <div key={b.id} style={{ backgroundColor: 'white', border: '1px solid #ffe082', padding: '14px', borderRadius: '16px', boxShadow: 'var(--shadow-sm)' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <div>
                              <strong style={{ fontSize: '14px' }}>{b.devoteeName}</strong>
                              <div style={{ fontSize: '11px', color: '#70665c' }}>{b.devoteePhone}</div>
                            </div>
                            <span className="pill pill-warning">CONSULTATION REQ</span>
                          </div>
                          
                          <div style={{ margin: '10px 0', fontSize: '12px', borderLeft: '3px solid #ff6f00', paddingLeft: '8px' }}>
                            <strong>{b.ritualCategory}</strong>
                            <div style={{ color: '#70665c', marginTop: '2px' }}>Date: {b.date} • Duration: {b.durationDays} day(s)</div>
                          </div>

                          {editingBookingId === b.id ? (
                            // Edit Consultation Form
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '12px', borderTop: '1px solid #ebdcd0', paddingTop: '12px' }}>
                              <span style={{ fontSize: '11px', fontWeight: 'bold', color: '#70665c' }}>1. MUHURTHAM DETAILS</span>
                              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                                <input type="text" placeholder="Tithi" className="search-input" style={{ border: '1px solid #ebdcd0', padding: '6px', borderRadius: '6px', fontSize: '12px' }} value={editPanchang.tithi} onChange={e => setEditPanchang({...editPanchang, tithi: e.target.value})} />
                                <input type="text" placeholder="Nakshatra" className="search-input" style={{ border: '1px solid #ebdcd0', padding: '6px', borderRadius: '6px', fontSize: '12px' }} value={editPanchang.nakshatra} onChange={e => setEditPanchang({...editPanchang, nakshatra: e.target.value})} />
                              </div>
                              <input type="text" placeholder="Auspicious Timing" className="search-input" style={{ border: '1px solid #ebdcd0', padding: '6px', borderRadius: '6px', fontSize: '12px' }} value={editPanchang.auspiciousTime} onChange={e => setEditPanchang({...editPanchang, auspiciousTime: e.target.value})} />

                              <span style={{ fontSize: '11px', fontWeight: 'bold', color: '#70665c', marginTop: '6px' }}>2. FINAL SAMAGRI CHECKLIST</span>
                              <div style={{ display: 'flex', gap: '6px' }}>
                                <input type="text" placeholder="Add samagri item..." className="search-input" style={{ border: '1px solid #ebdcd0', padding: '6px', borderRadius: '6px', fontSize: '12px', flex: 1 }} value={newChecklistItem} onChange={e => setNewChecklistItem(e.target.value)} />
                                <button type="button" onClick={addChecklistItem} style={{ padding: '6px 12px', backgroundColor: '#ebdcd0', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer', fontSize: '12px' }}>Add</button>
                              </div>
                              
                              <div style={{ maxHeight: '120px', overflowY: 'auto', border: '1px solid #ebdcd0', borderRadius: '8px', padding: '6px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                {editChecklist.map((item, idx) => (
                                  <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', padding: '2px 4px', backgroundColor: '#fcfcfc', borderBottom: '1px solid #f5f5f5' }}>
                                    <span>{item.item}</span>
                                    <button type="button" onClick={() => removeChecklistItem(idx)} style={{ color: '#d32f2f', border: 'none', background: 'none', cursor: 'pointer', fontSize: '11px' }}>×</button>
                                  </div>
                                ))}
                              </div>

                              <button type="button" onClick={handleSaveConsultation} className="btn-primary" style={{ padding: '10px', fontSize: '12px' }}>
                                Confirm details & Send checklist
                              </button>
                            </div>
                          ) : (
                            <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                              <button 
                                onClick={() => {
                                  alert('Dialing devotee Ramesh Kumar at +91 98450 12345 via In-App VOIP call...');
                                }} 
                                className="btn-secondary" 
                                style={{ flex: 1, padding: '8px', fontSize: '12px' }}
                              >
                                📞 Call Devotee
                              </button>
                              <button 
                                onClick={() => startEditingConsultation(b)} 
                                className="btn-primary" 
                                style={{ flex: 1, padding: '8px', fontSize: '12px' }}
                              >
                                ✍️ Edit & Confirm
                              </button>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 2. Active Rituals */}
                <div>
                  <h3 style={{ fontSize: '13px', color: '#ff6f00', textTransform: 'uppercase', marginBottom: '8px' }}>Active Escrow Rituals</h3>
                  {activeRituals.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '20px', backgroundColor: 'white', borderRadius: '16px', border: '1px solid #ebdcd0', color: '#70665c', fontSize: '12px' }}>
                      No rituals active right now. Pending devotee payment or booking creation.
                    </div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {activeRituals.map(b => (
                        <div key={b.id} style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '14px', borderRadius: '16px' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                            <strong style={{ fontSize: '14px' }}>{b.devoteeName}</strong>
                            <span className="pill pill-success">{b.status}</span>
                          </div>
                          
                          <div style={{ fontSize: '12px', marginBottom: '10px' }}>
                            <strong>{b.ritualCategory}</strong>
                            <div style={{ color: '#70665c' }}>Address: {b.devoteeAddress}</div>
                          </div>

                          {/* Emergency Broadcast Trigger */}
                          {myProfile.availability === 'Emergency Mode' && (!b.swapRequest || b.swapRequest.status === 'pending') && (
                            <div style={{ backgroundColor: '#ffe0b2', padding: '10px', borderRadius: '12px', marginBottom: '10px', fontSize: '11px', color: '#b75b00' }}>
                              <div style={{ fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                <AlertTriangle size={14} /> Facing an Emergency?
                              </div>
                              <p style={{ margin: '4px 0 8px 0' }}>You can request a verified replacement pandit to hand off this booking instantly.</p>
                              
                              <input 
                                type="text" 
                                value={emergencyReason} 
                                onChange={e => setEmergencyReason(e.target.value)}
                                style={{ width: '100%', padding: '6px', borderRadius: '6px', border: '1px solid #ffd54f', fontSize: '11px', marginBottom: '8px', outline: 'none' }}
                              />

                              <button 
                                type="button"
                                onClick={() => requestEmergencySwap(b.id, emergencyReason, myProfile.id)}
                                style={{ width: '100%', padding: '6px', backgroundColor: '#e65100', color: 'white', border: 'none', borderRadius: '6px', fontSize: '11px', fontWeight: 'bold', cursor: 'pointer' }}
                              >
                                Broadcast Handoff Request
                              </button>
                            </div>
                          )}

                          {b.swapRequest && b.swapRequest.status === 'pending' && (
                            <div style={{ backgroundColor: '#fff8e1', border: '1px dashed #ffe082', padding: '8px', borderRadius: '8px', fontSize: '10px', color: '#ff8f00', marginBottom: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                              <span>🔄 Handoff Request Broadcasted...</span>
                              <button 
                                onClick={() => acceptEmergencySwap(b.id, 'pur-2')}
                                style={{ padding: '4px 8px', backgroundColor: '#ff8f00', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
                              >
                                Simulate Pt. Vaidyanatha Accept
                              </button>
                            </div>
                          )}

                          {b.swapRequest && b.swapRequest.status === 'accepted' && (
                            <div style={{ backgroundColor: '#e8f5e9', border: '1px solid #c8e6c9', padding: '8px', borderRadius: '8px', fontSize: '10px', color: '#2e7d32', marginBottom: '10px' }}>
                              ✓ Replacement pandit has taken over! This booking is reassigned.
                            </div>
                          )}

                          <div style={{ display: 'flex', gap: '8px' }}>
                            {b.status === 'Advance Paid' && (
                              <button 
                                onClick={() => updateBookingStatus(b.id, 'Purohit Travelling')}
                                className="btn-primary" 
                                style={{ flex: 1, padding: '8px', fontSize: '11px' }}
                              >
                                🗺️ Start Travel
                              </button>
                            )}
                            {b.status === 'Purohit Travelling' && (
                              <button 
                                onClick={() => updateBookingStatus(b.id, 'Ritual Started')}
                                className="btn-primary" 
                                style={{ flex: 1, padding: '8px', fontSize: '11px' }}
                              >
                                🕉️ Start Ritual
                              </button>
                            )}
                            {b.status === 'Ritual Started' && (
                              <button 
                                onClick={() => updateBookingStatus(b.id, 'Ritual Completed')}
                                className="btn-primary" 
                                style={{ flex: 1, padding: '8px', fontSize: '11px', backgroundColor: '#2e7d32' }}
                              >
                                ✓ Mark Completed
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

              </div>
            )}

            {/* CALENDAR TAB */}
            {activeTab === 'calendar' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }} className="animate-slide-up">
                <h3 style={{ fontSize: '16px', color: '#ff6f00', textTransform: 'uppercase', marginBottom: '4px' }}>Ritual Calendar</h3>
                
                {/* Weekly Calendar Strip */}
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #ebdcd0' }}>
                  {[
                    { day: 'Mon', date: '13', current: false, hasBooking: false },
                    { day: 'Tue', date: '14', current: false, hasBooking: false },
                    { day: 'Wed', date: '15', current: true, hasBooking: true },
                    { day: 'Thu', date: '16', current: false, hasBooking: true },
                    { day: 'Fri', date: '17', current: false, hasBooking: false },
                    { day: 'Sat', date: '18', current: false, hasBooking: false },
                    { day: 'Sun', date: '19', current: false, hasBooking: false }
                  ].map((d, idx) => (
                    <div 
                      key={idx} 
                      style={{ 
                        display: 'flex', 
                        flexDirection: 'column', 
                        alignItems: 'center', 
                        padding: '8px 10px', 
                        borderRadius: '12px', 
                        backgroundColor: d.current ? '#ff6f00' : 'white', 
                        color: d.current ? 'white' : '#2b2620',
                        border: '1px solid #ebdcd0',
                        cursor: 'pointer',
                        minWidth: '45px',
                        position: 'relative'
                      }}
                    >
                      <span style={{ fontSize: '10px', opacity: d.current ? 0.9 : 0.6 }}>{d.day}</span>
                      <strong style={{ fontSize: '14px', marginTop: '2px' }}>{d.date}</strong>
                      {d.hasBooking && (
                        <span style={{ 
                          position: 'absolute', 
                          bottom: '4px', 
                          width: '4px', 
                          height: '4px', 
                          borderRadius: '50%', 
                          backgroundColor: d.current ? 'white' : '#ff6f00' 
                        }}></span>
                      )}
                    </div>
                  ))}
                </div>

                {/* Calendar Agenda */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '8px' }}>
                  <h4 style={{ fontSize: '13px', color: '#70665c' }}>Agenda for today (15 Jul 2026)</h4>
                  {myBookings.filter(b => b.date === '2026-07-15').length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '24px', backgroundColor: 'white', borderRadius: '16px', border: '1px solid #ebdcd0', color: '#70665c', fontSize: '12px' }}>
                      No rituals scheduled for today.
                    </div>
                  ) : (
                    myBookings.filter(b => b.date === '2026-07-15').map(b => (
                      <div key={b.id} style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '14px', borderRadius: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                          <span style={{ fontSize: '11px', color: '#ff6f00', fontWeight: 'bold' }}>{b.timeSlot}</span>
                          <h5 style={{ fontSize: '13px', margin: '2px 0 0 0' }}>{b.ritualCategory}</h5>
                          <div style={{ fontSize: '11px', color: '#70665c' }}>Devotee: {b.devoteeName}</div>
                        </div>
                        <span className="pill pill-success" style={{ fontSize: '10px' }}>{b.status}</span>
                      </div>
                    ))
                  )}

                  <h4 style={{ fontSize: '13px', color: '#70665c', marginTop: '10px' }}>Upcoming (Tomorrow)</h4>
                  {myBookings.filter(b => b.date === '2026-07-16').map(b => (
                    <div key={b.id} style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '14px', borderRadius: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <span style={{ fontSize: '11px', color: '#ff6f00', fontWeight: 'bold' }}>{b.timeSlot}</span>
                        <h5 style={{ fontSize: '13px', margin: '2px 0 0 0' }}>{b.ritualCategory}</h5>
                        <div style={{ fontSize: '11px', color: '#70665c' }}>Devotee: {b.devoteeName}</div>
                      </div>
                      <span className="pill pill-warning" style={{ fontSize: '10px' }}>{b.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* EARNINGS TAB */}
            {activeTab === 'earnings' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }} className="animate-slide-up">
                <h3 style={{ fontSize: '16px', color: '#ff6f00', textTransform: 'uppercase' }}>Financial Ledger</h3>
                
                {/* Financial Ledger Widget */}
                <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '16px', borderRadius: '16px' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', textAlign: 'center' }}>
                    <div style={{ borderRight: '1px solid #ebdcd0' }}>
                      <div style={{ fontSize: '10px', color: '#70665c', fontWeight: 'bold' }}>THIS MONTH'S TOTAL</div>
                      <div style={{ fontSize: '20px', fontWeight: '800', color: '#2e7d32' }}>₹{totalEarnings.toLocaleString('en-IN')}</div>
                    </div>
                    <div>
                      <div style={{ fontSize: '10px', color: '#70665c', fontWeight: 'bold' }}>ESCROW HELD</div>
                      <div style={{ fontSize: '20px', fontWeight: '800', color: '#ff8f00' }}>
                        ₹{bookings.filter(b => b.purohitId === myProfile.id && b.status === 'Advance Paid').reduce((acc, curr) => acc + curr.paymentSplit.purohitDakshina, 0)}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bank Account Details */}
                <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '14px', borderRadius: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontSize: '11px', fontWeight: 'bold' }}>Payout Bank Account</div>
                    <div style={{ fontSize: '11px', color: '#70665c', marginTop: '2px' }}>SBI ending in 5060 (IFSC: SBIN0004821)</div>
                  </div>
                  <span style={{ fontSize: '10px', color: '#2e7d32', fontWeight: 'bold', backgroundColor: '#e8f5e9', padding: '2px 8px', borderRadius: '4px' }}>Verified</span>
                </div>

                {/* Transaction List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <h4 style={{ fontSize: '13px', color: '#70665c', margin: '4px 0' }}>Recent Settlements</h4>
                  
                  {[
                    { ritual: 'Satyanarayana Swamy Vratham', date: '14 Jul 2026', amount: 3500, ref: 'TXN821948', status: 'Settled' },
                    { ritual: 'Gruhapravesham (Combo)', date: '10 Jul 2026', amount: 8500, ref: 'TXN820120', status: 'Settled' },
                    { ritual: 'Ganapathi Homam', date: '04 Jul 2026', amount: 3000, ref: 'TXN817342', status: 'Settled' }
                  ].map((txn, idx) => (
                    <div key={idx} style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '12px 14px', borderRadius: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <strong style={{ fontSize: '12px' }}>{txn.ritual}</strong>
                        <div style={{ fontSize: '10px', color: '#70665c', marginTop: '2px' }}>{txn.date} • Ref: {txn.ref}</div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <span style={{ fontSize: '14px', fontWeight: '800', color: '#2e7d32' }}>+₹{txn.amount}</span>
                        <div style={{ fontSize: '9px', color: '#2e7d32', fontWeight: 'bold' }}>{txn.status}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* EMERGENCY HANDOFF TAB */}
            {activeTab === 'emergency' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }} className="animate-slide-up">
                <h3 style={{ fontSize: '13px', color: '#ff6f00', textTransform: 'uppercase' }}>Emergency Handoff</h3>
                
                {bookingsWithSwapRequest.length === 0 ? (
                  <div style={{ textAlign: 'center', padding: '30px', backgroundColor: 'white', borderRadius: '16px', border: '1px solid #ebdcd0', color: '#70665c', fontSize: '12px' }}>
                    No pending emergency handoff requests on the platform right now.
                  </div>
                ) : (
                  bookingsWithSwapRequest.map(b => (
                    <div key={b.id} style={{ backgroundColor: '#fffde7', border: '1px solid #fff59d', padding: '14px', borderRadius: '16px', boxShadow: 'var(--shadow-sm)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                        <span style={{ fontSize: '11px', fontWeight: 'bold', color: '#d32f2f', backgroundColor: '#ffebee', padding: '2px 8px', borderRadius: '4px' }}>EMERGENCY HANDOFF</span>
                        <span style={{ fontSize: '11px', color: '#70665c' }}>{b.swapRequest.requestedAt}</span>
                      </div>
                      
                      <div style={{ fontSize: '13px', marginBottom: '6px' }}>
                        <strong>{getPurohitName(b.purohitId)}</strong> needs replacement for:
                        <div style={{ fontWeight: 'bold', color: '#ff6f00', margin: '4px 0' }}>{b.ritualCategory}</div>
                        <div style={{ color: '#70665c', fontSize: '11px' }}>Date: {b.date} • Venue: {b.devoteeAddress}</div>
                      </div>

                      <div style={{ fontSize: '11px', backgroundColor: 'white', padding: '8px', borderRadius: '8px', border: '1px solid #ebdcd0', color: '#555', marginBottom: '12px' }}>
                        <strong>Reason:</strong> "{b.swapRequest.reason}"
                      </div>

                      <button 
                        onClick={() => {
                          acceptEmergencySwap(b.id, 'pur-2');
                          alert('Handoff request accepted. Pt. Vaidyanatha Iyer will take over the booking.');
                        }}
                        className="btn-primary" 
                        style={{ width: '100%', padding: '10px', fontSize: '12px', backgroundColor: '#2e7d32' }}
                      >
                        Accept Handoff & Take Over
                      </button>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* CHECKLIST TAB */}
            {activeTab === 'checklist' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }} className="animate-slide-up">
                <h3 style={{ fontSize: '16px', color: '#ff6f00', textTransform: 'uppercase' }}>Checklist Dashboard</h3>
                <p style={{ fontSize: '11px', color: '#70665c' }}>Manage material checklists for your active and upcoming rituals.</p>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {myBookings.map(b => (
                    <div key={b.id} style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '14px', borderRadius: '16px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                        <strong style={{ fontSize: '13px' }}>{b.ritualCategory}</strong>
                        <span style={{ fontSize: '11px', color: '#70665c' }}>{b.date}</span>
                      </div>
                      <div style={{ fontSize: '11px', color: '#70665c', marginBottom: '8px' }}>Devotee: {b.devoteeName}</div>
                      
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #ebdcd0', paddingTop: '8px', fontSize: '11px' }}>
                        <span>Items Checklist: <strong>{b.checklist?.length || 0} items</strong></span>
                        <button 
                          onClick={() => {
                            setActiveTab('requests');
                            startEditingConsultation(b);
                          }}
                          style={{ padding: '4px 10px', backgroundColor: '#fff3e0', border: '1px solid #ff6f00', borderRadius: '6px', color: '#ff6f00', fontWeight: 'bold', fontSize: '11px', cursor: 'pointer' }}
                        >
                          Edit Checklist
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* REVIEWS TAB */}
            {activeTab === 'reviews' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }} className="animate-slide-up">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h3 style={{ fontSize: '16px', color: '#ff6f00', textTransform: 'uppercase' }}>Devotee Reviews</h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '14px', fontWeight: 'bold', color: '#ff9100' }}>
                    ★ {myProfile.rating} <span style={{ color: '#70665c', fontWeight: 'normal', fontSize: '11px' }}>(48 reviews)</span>
                  </div>
                </div>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {[
                    { devotee: 'Ramesh Kumar', rating: 5, date: '14 Jul 2026', comment: 'Pt. Anantha Sharma was extremely punctual and performed the Satyanarayana Vratham with complete Vedic authenticity. Explains each step beautifully.' },
                    { devotee: 'Suresh Mahadev', rating: 5, date: '08 Jul 2026', comment: 'Very knowledgeable and patient. Provided a complete explanation of the mantras. Highly recommend him for family pujas.' },
                    { devotee: 'Venkatesh Prasad', rating: 4, date: '01 Jul 2026', comment: 'Pooja was done very systematically. The checklist of materials was detailed and helped us prepare beforehand.' }
                  ].map((r, idx) => (
                    <div key={idx} style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '14px', borderRadius: '16px', textAlign: 'left' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                        <strong style={{ fontSize: '13px' }}>{r.devotee}</strong>
                        <div style={{ display: 'flex', gap: '2px', color: '#ff9100', fontSize: '11px', fontWeight: 'bold' }}>
                          {'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}
                        </div>
                      </div>
                      <p style={{ margin: '4px 0', fontSize: '11px', color: '#70665c' }}>{r.comment}</p>
                      <span style={{ fontSize: '9px', color: '#a19385' }}>{r.date}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* SUPPORT TAB */}
            {activeTab === 'support' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }} className="animate-slide-up">
                <h3 style={{ fontSize: '16px', color: '#ff6f00', textTransform: 'uppercase' }}>GuruPadukam Support</h3>
                
                <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '16px', borderRadius: '16px', textAlign: 'left' }}>
                  <strong style={{ fontSize: '14px', display: 'block', marginBottom: '8px' }}>Need assistance with a ritual?</strong>
                  <p style={{ fontSize: '11px', color: '#70665c', margin: '0 0 16px 0' }}>Our Pandit Helpdesk is available 24/7 to resolve coordination, transport, or samagri delivery issues.</p>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <button 
                      onClick={() => alert('Connecting to Pandit Support Chat...')}
                      className="btn-primary" 
                      style={{ width: '100%', fontSize: '12px' }}
                    >
                      💬 Chat with GuruPadukam Support
                    </button>
                    <button 
                      onClick={() => alert('Calling Pandit Helpline at 1800-VEDIC-HELP...')}
                      className="btn-secondary" 
                      style={{ width: '100%', fontSize: '12px' }}
                    >
                      📞 Call Support Helpline
                    </button>
                  </div>
                </div>

                <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '16px', borderRadius: '16px', textAlign: 'left' }}>
                  <strong style={{ fontSize: '12px', display: 'block', marginBottom: '6px' }}>Frequently Asked Questions</strong>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '11px', color: '#70665c' }}>
                    <div>
                      <strong>Q: When is my dakshina released?</strong>
                      <p style={{ margin: '2px 0 0 0' }}>A: Dakshina is settled within 2 hours of marking the ritual as completed.</p>
                    </div>
                    <div style={{ borderTop: '1px solid #f5f5f5', paddingTop: '8px' }}>
                      <strong>Q: How do I trigger an Emergency Handoff?</strong>
                      <p style={{ margin: '2px 0 0 0' }}>A: Change your status to "Emergency Mode" on the Status page, then broadcast a swap request from the active ritual card.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

      </div>

      {/* Notifications Modal */}
      {notificationsModalOpen && (
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1000, display: 'flex', alignItems: 'flex-end' }} onClick={handleCloseNotifications}>
          <div className="animate-slide-up" onClick={e => e.stopPropagation()} style={{ width: '100%', backgroundColor: 'white', borderTopLeftRadius: '24px', borderTopRightRadius: '24px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px', maxHeight: '80%', overflowY: 'auto', border: '1px solid #ebdcd0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontSize: '15px', display: 'flex', alignItems: 'center', gap: '6px', color: '#ff6f00', fontWeight: 'bold' }}>
                🔔 Notifications
              </h3>
              <button type="button" onClick={handleCloseNotifications} style={{ background: 'none', border: 'none', fontSize: '18px', fontWeight: 'bold', cursor: 'pointer' }}>×</button>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '4px' }}>
              {notifications.filter(n => n.targetRole === 'purohit').length === 0 ? (
                <div style={{ textAlign: 'center', color: '#70665c', padding: '24px 0', fontSize: '12px' }}>
                  No new notifications.
                </div>
              ) : (
                notifications.filter(n => n.targetRole === 'purohit').map(n => (
                  <div key={n.id} style={{ display: 'flex', gap: '8px', padding: '12px', backgroundColor: n.read ? '#fcfbf9' : '#ebdcd0', border: '1px solid #ebdcd0', borderRadius: '12px', fontSize: '12px', alignItems: 'flex-start' }}>
                    <div style={{ fontSize: '12px' }}>✨</div>
                    <div style={{ flex: 1, color: '#2b2620', lineHeight: '1.4', textAlign: 'left' }}>{n.message}</div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Persistent Bottom Tab Bar */}
      {myProfile.kycStatus === 'Verified' && (
        <div className="bottom-nav">
          <div className={`bottom-tab ${activeTab === 'home' ? 'active' : ''}`} onClick={() => setActiveTab('home')}>
            <span className="bottom-tab-icon" style={{ fontSize: '20px' }}>🏡</span>
            <span>Home</span>
          </div>
          <div className={`bottom-tab ${activeTab === 'requests' ? 'active' : ''}`} onClick={() => setActiveTab('requests')}>
            <span className="bottom-tab-icon" style={{ fontSize: '20px' }}>📥</span>
            <span>Requests</span>
          </div>
          <div className={`bottom-tab ${activeTab === 'calendar' ? 'active' : ''}`} onClick={() => setActiveTab('calendar')}>
            <span className="bottom-tab-icon" style={{ fontSize: '20px' }}>📅</span>
            <span>Calendar</span>
          </div>
          <div className={`bottom-tab ${activeTab === 'earnings' ? 'active' : ''}`} onClick={() => setActiveTab('earnings')}>
            <span className="bottom-tab-icon" style={{ fontSize: '20px' }}>💰</span>
            <span>Earnings</span>
          </div>
        </div>
      )}
    </div>
  );
}
