import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import {
  Calendar as CalendarIcon, Clock, MapPin, Star, User, BookOpen,
  Phone, ShieldCheck, CreditCard, Sparkles, ListChecks, CheckCircle,
  ArrowRight, ShieldAlert, Award, Compass, Heart, AlertTriangle, Video,
  MessageSquare, FileText, Send, Check, X, Layout, HelpCircle, Bell, ChevronRight, Mic, Hand
} from 'lucide-react';

export default function PurohitApp() {
  const {
    activeRole, setActiveRole, setViewState, setOnboardingStep, logoutUser, bookings, notifications, setNotifications, isDesktop, isTablet, isMobile, deviceType,
    updateBookingStatus, markBookingUnderReview, confirmBookingPrice,
    requestEmergencySwap, acceptEmergencySwap, updateConsultationDetails,
    purohits, tickets, createSupportTicket, submitTicketMessage
  } = useApp();

  const [activeTab, setActiveTab] = useState('home'); // home, requests, calendar, earnings, support
  const [selectedBookingId, setSelectedBookingId] = useState(null);

  // Edit consultation checklist/panchang states
  const [editingBookingId, setEditingBookingId] = useState(null);
  const [editPanchang, setEditPanchang] = useState({ tithi: 'Shasti', nakshatra: 'Rohini', auspiciousTime: '09:00 AM - 10:30 AM' });
  const [editChecklist, setEditChecklist] = useState([]);
  const [newChecklistItem, setNewChecklistItem] = useState('');
  const [emergencyReason, setEmergencyReason] = useState('Sudden fever — unable to travel this morning.');
  const [emergencyReasonCategory, setEmergencyReasonCategory] = useState('Medical');
  const [swapBroadcastSent, setSwapBroadcastSent] = useState(false);
  const [declinedSwapIds, setDeclinedSwapIds] = useState([]);
  const [incomingSwapSecondsLeft, setIncomingSwapSecondsLeft] = useState(228); // 3m 48s, matches mockup

  // Go Live — online pooja video consultation, shared full-viewport overlay (mobile & web)
  const [videoLiveOpen, setVideoLiveOpen] = useState(false);
  const [videoCallSeconds, setVideoCallSeconds] = useState(0);
  const [videoMicMuted, setVideoMicMuted] = useState(false);
  useEffect(() => {
    if (!videoLiveOpen) return;
    const t = setInterval(() => setVideoCallSeconds(s => s + 1), 1000);
    return () => clearInterval(t);
  }, [videoLiveOpen]);

  // Handle Browser Back & Mobile Swipe-Back Navigation
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (activeTab !== 'home' || selectedBookingId || videoLiveOpen) {
      try {
        window.history.pushState({ tab: activeTab, booking: selectedBookingId, live: videoLiveOpen }, '');
      } catch (e) {}
    }

    const handlePopState = () => {
      if (videoLiveOpen) {
        setVideoLiveOpen(false);
      } else if (selectedBookingId) {
        setSelectedBookingId(null);
      } else if (activeTab !== 'home') {
        setActiveTab('home');
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [activeTab, selectedBookingId, videoLiveOpen]);
  const formatCallTime = (totalSeconds) => {
    const m = Math.floor(totalSeconds / 60);
    const s = totalSeconds % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  // Support state
  const [viewingSupportSection, setViewingSupportSection] = useState('chat'); // chat, tickets, ticket-detail
  const [selectedTicketId, setSelectedTicketId] = useState(null);
  const [supportInput, setSupportInput] = useState('');
  const [supportMessages, setSupportMessages] = useState([
    { sender: 'bot', text: 'Namaste Pt. Anantha Sharma! I am GuruAI support. You can ask me coordinate issues or file support tickets.', timestamp: 'Just now' }
  ]);
  const [userTurns, setUserTurns] = useState(0);
  const [chatTicketCreated, setChatTicketCreated] = useState(null);

  // Price agreement input state
  const [agreedPriceInput, setAgreedPriceInput] = useState('3500');

  // Availability and Swap states
  const [purohitActive, setPurohitActive] = useState(true);
  const [swapModalOpen, setSwapModalOpen] = useState(false);
  const [selectedSwapBookingId, setSelectedSwapBookingId] = useState(null);
  const [swapTargetPurohitId, setSwapTargetPurohitId] = useState('pur-2');
  const [swapType, setSwapType] = useState('planned'); // planned, emergency
  const [purohitSubScreen, setPurohitSubScreen] = useState('dashboard'); // dashboard, bookings, request-swap, devotee-swap-notice
  const [bookingFilter, setBookingFilter] = useState('all'); // all, pending, confirmed, completed

  // Modal open states
  const [notificationsModalOpen, setNotificationsModalOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [editProfileModalOpen, setEditProfileModalOpen] = useState(false);

  // Editable Pandit Profile Data
  const [profileData, setProfileData] = useState({
    name: 'Pt. Anantha Sharma',
    title: 'Senior Veda Purohit',
    expYears: '22',
    location: 'Jayanagar, Bengaluru',
    languages: 'Sanskrit, Kannada, Tamil, Telugu, Hindi',
    bio: 'Rigveda Samhita scholar with 22+ years performing Satyanarayana Vratam, Griha Pravesh & Antim Sanskar rites.'
  });

  const myProfile = purohits.find(p => p.id === 'pur-1') || purohits[0];
  const myBookings = bookings.filter(b => b.purohitId === myProfile.id);
  const pendingConsultations = myBookings.filter(b => b.status === 'Requested' || b.status === 'Under review');
  const activeRituals = myBookings.filter(b => b.status === 'Confirmed' || b.status === 'In progress');

  const activeBooking = bookings.find(b => b.id === selectedBookingId) || myBookings[0] || bookings[0];
  const activeTicket = tickets.find(t => t.id === selectedTicketId) || tickets[0];

  // Incoming emergency broadcasts from peer Purohits, addressed to me
  const incomingBroadcasts = bookings.filter(b =>
    b.swapRequest &&
    b.swapRequest.status === 'pending' &&
    b.swapRequest.targetPurohitId === myProfile.id &&
    b.purohitId !== myProfile.id &&
    !declinedSwapIds.includes(b.id)
  );
  const activeIncomingSwap = bookings.find(b => b.id === selectedSwapBookingId) || incomingBroadcasts[0];

  useEffect(() => {
    // Ticks whenever there's an incoming broadcast to show — on the dashboard alert
    // banner (mobile & desktop) as well as the dedicated incoming-swap screen.
    if (incomingBroadcasts.length === 0) return;
    const t = setInterval(() => setIncomingSwapSecondsLeft(s => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, [incomingBroadcasts.length]);

  const formatCountdown = (totalSeconds) => {
    const m = Math.floor(totalSeconds / 60);
    const s = totalSeconds % 60;
    return `${m}M ${String(s).padStart(2, '0')}S LEFT`;
  };

  const startEditingConsultation = (b) => {
    setEditingBookingId(b.id);
    setEditPanchang({
      tithi: b.panchangDetails?.tithi || 'Shasti',
      nakshatra: b.panchangDetails?.nakshatra || 'Rohini',
      auspiciousTime: b.panchangDetails?.auspiciousTime || '09:00 AM - 10:30 AM'
    });
    setEditChecklist(b.checklist || []);
    if (b.status === 'Requested') {
      markBookingUnderReview(b.id);
    }
  };

  const addChecklistItem = () => {
    if (!newChecklistItem.trim()) return;
    setEditChecklist([...editChecklist, { item: newChecklistItem, quantity: '1 unit', checked: false }]);
    setNewChecklistItem('');
  };

  const removeChecklistItem = (index) => {
    setEditChecklist(editChecklist.filter((_, idx) => idx !== index));
  };

  const handleSaveConsultation = () => {
    updateConsultationDetails(editingBookingId, activeBooking.notes, editPanchang, editChecklist);
    alert('Checklist and Muhurtham updated! Please call devotee to confirm and agree on final Dakshina price.');
    setEditingBookingId(null);
  };

  const handleConfirmPrice = (bookingId) => {
    confirmBookingPrice(bookingId, agreedPriceInput);
    alert(`Dakshina price finalized at ₹${agreedPriceInput}. Booking status moved to Confirmed!`);
  };

  const handleSupportChatSubmit = (e) => {
    e.preventDefault();
    if (!supportInput.trim()) return;

    const userMsg = supportInput;
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setSupportMessages(prev => [...prev, { sender: 'user', text: userMsg, timestamp }]);
    setSupportInput('');

    const nextTurns = userTurns + 1;
    setUserTurns(nextTurns);

    setTimeout(() => {
      let reply = "";
      const lower = userMsg.toLowerCase();

      if (lower.includes('emergency') || lower.includes('cancel') || lower.includes('failed') || nextTurns >= 3) {
        const tId = createSupportTicket('Booking & coordination', 'High', userMsg);
        setChatTicketCreated(tId);
        setSelectedTicketId(tId);
        reply = `⚠️ Support request escalated. Ticket **${tId}** has been raised.`;
      } else {
        reply = "Namaste Pt. Anantha Sharma. If you are having issues coordinating with Devotee Ramesh Kumar, let me know. You can also type 'emergency' to file a support ticket.";
      }
      setSupportMessages(prev => [...prev, { sender: 'bot', text: reply, timestamp }]);
    }, 1000);
  };

  // DESKTOP LAYOUT
  const purohitTabTitles = {
    home: 'Dashboard Overview',
    requests: 'Booking Requests',
    calendar: 'Schedule & Calendar',
    earnings: 'Earnings & Settlements',
    swap: 'Swap Center',
    live: 'Live Pooja & Peer Streams',
    support: 'Support Desk',
    profile: 'Pandit Profile'
  };
  const purohitUnreadNotifCount = notifications.filter(n => n.targetRole === 'purohit' && !n.read).length;

  const renderDesktop = () => {
    return (
      <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', backgroundColor: '#faf6f0', color: '#2b2620', fontFamily: 'var(--font-body)' }}>

        {/* Left Navigation Sidebar — Light Sand Theme */}
        <div style={{ width: '260px', minWidth: '220px', flexShrink: 0, height: '100%', overflowY: 'auto', backgroundColor: '#faf3e4', color: '#2a1a17', borderRight: '1px solid #ebdcd0', padding: '24px 16px', display: 'flex', flexDirection: 'column', gap: '20px', boxSizing: 'border-box' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
            <span style={{ fontSize: '28px' }}>🔱</span>
            <div>
              <h2 style={{ fontSize: '16px', color: '#b8894a', margin: 0, fontFamily: 'Playfair Display, serif' }}>Pandit Console</h2>
              <span style={{ fontSize: '10px', color: '#70665c' }}>GuruPadukam Live Console</span>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', flex: 1 }}>
            {[
              { id: 'home', label: '🏠 Dashboard Overview' },
              { id: 'requests', label: '📥 Booking Requests' },
              { id: 'calendar', label: '📅 Schedule & Calendar' },
              { id: 'earnings', label: '💰 Earnings & Settlements' },
              { id: 'swap', label: '◆ Swap Center' },
              { id: 'live', label: '🔴 Live Pooja & Streams' },
              { id: 'support', label: '❓ Support Desk' },
              { id: 'profile', label: '👤 My Profile' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: '12px 16px',
                  borderRadius: '10px',
                  border: activeTab === tab.id ? '1px solid #e2cfb0' : '1px solid transparent',
                  backgroundColor: activeTab === tab.id ? '#f3e6d0' : 'transparent',
                  color: activeTab === tab.id ? '#4a231d' : '#70665c',
                  fontWeight: 'bold',
                  fontSize: '13px',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.2s'
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Profile details */}
          <div style={{ borderTop: '1px solid #ebdcd0', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              <img src={myProfile.avatar} alt="" style={{ width: '36px', height: '36px', borderRadius: '50%', border: '2px solid #b8894a' }} />
              <div style={{ flex: 1 }}>
                <strong style={{ fontSize: '13px', display: 'block', color: '#2a1a17' }}>{myProfile.name}</strong>
                <span style={{ fontSize: '10px', color: '#b8894a', fontWeight: 'bold' }}>★ {myProfile.rating}</span>
              </div>
            </div>
            
            {/* Logout Button */}
            <button
              onClick={logoutUser}
              style={{
                width: '100%',
                padding: '9px',
                borderRadius: '10px',
                backgroundColor: '#f5ede5',
                border: '1px solid #ebdcd0',
                color: '#8b4513',
                fontWeight: 'bold',
                fontSize: '11.5px',
                cursor: 'pointer',
                textAlign: 'center',
                transition: 'all 0.15s'
              }}
            >
              Logout 🚪
            </button>
          </div>
        </div>

        {/* Main Content Pane — its own independent scroll area */}
        <div style={{ flex: 1, minWidth: 0, height: '100%', overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>

          {/* Top Header Bar — sticky within the content pane, profile + notifications */}
          <div style={{ position: 'sticky', top: 0, zIndex: 10, backgroundColor: '#faf6f0', borderBottom: '1px solid #ebdcd0', padding: '16px 24px', display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h1 style={{ fontSize: '18px', fontWeight: 'bold', margin: 0, color: '#2b1c12' }}>{purohitTabTitles[activeTab] || 'Dashboard Overview'}</h1>
              <span style={{ fontSize: '11px', color: '#70665c', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '2px' }}>
                ★ {myProfile.rating} · {myProfile.availability}
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <button
                onClick={() => setNotificationsModalOpen(true)}
                style={{ position: 'relative', width: '38px', height: '38px', borderRadius: '50%', border: '1px solid #ebdcd0', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
              >
                <Bell size={16} color="#2b1c12" />
                {purohitUnreadNotifCount > 0 && (
                  <span style={{ position: 'absolute', top: '-2px', right: '-2px', background: '#d32f2f', color: 'white', fontSize: '9px', fontWeight: 'bold', borderRadius: '10px', minWidth: '16px', height: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 3px', border: '1.5px solid #faf6f0' }}>
                    {purohitUnreadNotifCount}
                  </span>
                )}
              </button>
              <button
                onClick={() => setEditProfileModalOpen(true)}
                style={{ display: 'flex', alignItems: 'center', gap: '8px', border: '1px solid #ebdcd0', background: 'white', borderRadius: '24px', padding: '4px 14px 4px 4px', cursor: 'pointer' }}
              >
                <img src={myProfile.avatar} alt="" style={{ width: '30px', height: '30px', borderRadius: '50%', flexShrink: 0 }} />
                <span style={{ fontSize: '12px', fontWeight: 600, color: '#2b1c12' }}>{myProfile.name}</span>
              </button>
              <button
                onClick={logoutUser}
                style={{ padding: '7px 14px', border: '1px solid #ebdcd0', background: 'white', color: '#8b4513', borderRadius: '24px', fontSize: '12px', fontWeight: 'bold', cursor: 'pointer' }}
              >
                Logout 🚪
              </button>
            </div>
          </div>

          <div style={{ padding: '24px', flex: 1 }}>

          {activeTab === 'home' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {/* Incoming Emergency Broadcast from a peer Purohit */}
              {incomingBroadcasts.length > 0 && (
                <div style={{ background: 'linear-gradient(135deg, #7a1f1f, #c62828)', borderRadius: '16px', padding: '18px 20px', color: 'white', boxShadow: '0 8px 20px rgba(198,40,40,0.25)', display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div>
                    <span style={{ fontSize: '10px', color: '#ffccbc', fontWeight: 'bold', letterSpacing: '0.8px' }}>🚨 INCOMING EMERGENCY · {formatCountdown(incomingSwapSecondsLeft)}</span>
                    <h3 style={{ fontSize: '16px', margin: '4px 0 2px 0' }}>Cover a {incomingBroadcasts[0].ritualCategory} · {incomingBroadcasts[0].devoteeAddress}</h3>
                    <span style={{ fontSize: '11.5px', color: '#ffe0d6' }}>
                      {incomingBroadcasts[0].date} · {incomingBroadcasts[0].timeSlot} · ₹{incomingBroadcasts[0].paymentSplit?.purohitDakshina?.toLocaleString()} · requested by {purohits.find(p => p.id === incomingBroadcasts[0].purohitId)?.name}
                    </span>
                  </div>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <button
                      onClick={() => setDeclinedSwapIds(prev => [...prev, incomingBroadcasts[0].id])}
                      style={{ padding: '10px 18px', borderRadius: '20px', border: '1.5px solid rgba(255,255,255,0.5)', background: 'transparent', color: 'white', fontWeight: 'bold', fontSize: '12px', cursor: 'pointer' }}
                    >
                      Decline
                    </button>
                    <button
                      onClick={() => { acceptEmergencySwap(incomingBroadcasts[0].id, myProfile.id); alert(`Accepted! Calling ${incomingBroadcasts[0].devoteeName}...`); }}
                      style={{ padding: '10px 18px', borderRadius: '20px', border: 'none', background: 'white', color: '#c62828', fontWeight: 'bold', fontSize: '12px', cursor: 'pointer' }}
                    >
                      Accept & call devotee
                    </button>
                  </div>
                </div>
              )}

              {/* Dashboard Stats */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '16px' }}>
                <div style={{ backgroundColor: 'white', borderRadius: '16px', border: '1px solid #ebdcd0', padding: '16px', boxShadow: 'var(--shadow-sm)' }}>
                  <span style={{ fontSize: '11px', color: '#70665c', fontWeight: 'bold', textTransform: 'uppercase' }}>Current Rating</span>
                  <div style={{ fontSize: '24px', fontWeight: '800', color: '#ff6f00', display: 'flex', alignItems: 'center', gap: '6px', marginTop: '4px' }}>
                    ★ {myProfile.rating}
                  </div>
                </div>

                <div style={{ backgroundColor: 'white', borderRadius: '16px', border: '1px solid #ebdcd0', padding: '16px', boxShadow: 'var(--shadow-sm)' }}>
                  <span style={{ fontSize: '11px', color: '#70665c', fontWeight: 'bold', textTransform: 'uppercase' }}>Payout Balance</span>
                  <div style={{ fontSize: '24px', fontWeight: '800', color: '#ff6f00', marginTop: '4px' }}>
                    ₹7,000
                  </div>
                </div>

                <div style={{ backgroundColor: 'white', borderRadius: '16px', border: '1px solid #ebdcd0', padding: '16px', boxShadow: 'var(--shadow-sm)' }}>
                  <span style={{ fontSize: '11px', color: '#70665c', fontWeight: 'bold', textTransform: 'uppercase' }}>Active Rituals</span>
                  <div style={{ fontSize: '24px', fontWeight: '800', color: '#ff6f00', marginTop: '4px' }}>
                    {activeRituals.length}
                  </div>
                </div>

                <div style={{ backgroundColor: 'white', borderRadius: '16px', border: '1px solid #ebdcd0', padding: '16px', boxShadow: 'var(--shadow-sm)' }}>
                  <span style={{ fontSize: '11px', color: '#70665c', fontWeight: 'bold', textTransform: 'uppercase' }}>KYC Onboarding</span>
                  <div style={{ fontSize: '24px', fontWeight: '800', color: '#2e7d32', display: 'flex', alignItems: 'center', gap: '6px', marginTop: '4px' }}>
                    Approved ✓
                  </div>
                </div>
              </div>

              {/* Active Rituals List */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px', alignItems: 'flex-start' }}>
                <div style={{ flex: '2 1 380px', backgroundColor: 'white', borderRadius: '16px', border: '1px solid #ebdcd0', padding: '20px', boxShadow: 'var(--shadow-sm)' }}>
                  <h3 style={{ fontSize: '15px', fontWeight: 'bold', marginBottom: '16px', borderBottom: '1px solid #ebdcd0', paddingBottom: '8px' }}>Active Escrow Pooja Workspaces</h3>

                  {activeRituals.length === 0 ? (
                    <div style={{ textAlign: 'center', color: '#70665c', padding: '30px' }}>No active confirmed rituals.</div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                      {activeRituals.map(b => (
                        <div key={b.id} style={{ border: '1px solid #ebdcd0', borderRadius: '12px', padding: '16px' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                            <div>
                              <strong style={{ fontSize: '14px' }}>{b.devoteeName}</strong>
                              <span style={{ fontSize: '11px', color: '#70665c', display: 'block' }}>{b.devoteePhone} • {b.devoteeAddress}</span>
                            </div>
                            <span className="pill pill-success" style={{ fontSize: '10px' }}>{b.status}</span>
                          </div>

                          <div style={{ margin: '12px 0', fontSize: '13px' }}>
                            <strong>{b.ritualCategory}</strong>
                            <div style={{ color: '#70665c' }}>Date: {b.date} • slot: {b.timeSlot}</div>
                          </div>

                          {/* Emergency Replacement */}
                          {myProfile.availability === 'Emergency Mode' && (!b.swapRequest || b.swapRequest.status === 'pending') && (
                            <div style={{ backgroundColor: '#ffe0b2', padding: '12px', borderRadius: '10px', marginTop: '10px' }}>
                              <strong style={{ fontSize: '12px', color: '#b75b00', display: 'block', marginBottom: '8px' }}>⚠️ Request Emergency Swap Replacement</strong>
                              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '8px' }}>
                                {['Medical', 'Family emergency', 'Travel delay', 'Other ritual'].map(cat => (
                                  <button
                                    key={cat}
                                    type="button"
                                    onClick={() => setEmergencyReasonCategory(cat)}
                                    style={{ padding: '5px 10px', borderRadius: '10px', border: emergencyReasonCategory === cat ? '1.5px solid #c62828' : '1px solid #ffd54f', backgroundColor: emergencyReasonCategory === cat ? '#fdecea' : 'white', color: emergencyReasonCategory === cat ? '#c62828' : '#8b4513', fontWeight: 'bold', fontSize: '10.5px', cursor: 'pointer' }}
                                  >
                                    {cat}
                                  </button>
                                ))}
                              </div>
                              <input
                                type="text"
                                value={emergencyReason}
                                onChange={e => setEmergencyReason(e.target.value)}
                                style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #ffd54f', fontSize: '12px', marginBottom: '8px', outline: 'none', boxSizing: 'border-box' }}
                              />
                              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                                <span style={{ fontSize: '10.5px', color: '#8b4513' }}>Emergency days used: <strong>{myProfile.emergencyDaysUsed || 0} / 3</strong></span>
                                <button
                                  onClick={() => {
                                    if ((myProfile.emergencyDaysUsed || 0) >= 3) {
                                      alert('You have used all 3 emergency broadcasts allowed this month.');
                                      return;
                                    }
                                    requestEmergencySwap(b.id, emergencyReason, myProfile.id, emergencyReasonCategory);
                                  }}
                                  style={{ padding: '8px 16px', backgroundColor: '#e65100', color: 'white', border: 'none', borderRadius: '6px', fontSize: '11px', fontWeight: 'bold', cursor: 'pointer' }}
                                >
                                  Broadcast to 14 nearby purohits
                                </button>
                              </div>
                            </div>
                          )}

                          {b.swapRequest && b.swapRequest.status === 'pending' && (
                            <div style={{ backgroundColor: '#fff8e1', border: '1px dashed #ffe082', padding: '10px', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px' }}>
                              <span style={{ fontSize: '11px', color: '#ff8f00' }}>🔄 Swap request broadcasted to peer network...</span>
                              <button
                                onClick={() => acceptEmergencySwap(b.id, 'pur-2')}
                                style={{ padding: '6px 12px', backgroundColor: '#ff8f00', color: 'white', border: 'none', borderRadius: '6px', fontSize: '11px', cursor: 'pointer', fontWeight: 'bold' }}
                              >
                                Simulate Pt. Vaidyanatha Accept
                              </button>
                            </div>
                          )}

                          {b.swapRequest && b.swapRequest.status === 'accepted' && (
                            <div style={{ backgroundColor: '#e8f5e9', border: '1px solid #c8e6c9', padding: '8px', borderRadius: '8px', fontSize: '11px', color: '#2e7d32', marginTop: '10px' }}>
                              ✓ Replacement pandit has taken over this booking.
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Right side availability */}
                <div style={{ flex: '1 1 260px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div style={{ backgroundColor: 'white', borderRadius: '16px', border: '1px solid #ebdcd0', padding: '16px', boxShadow: 'var(--shadow-sm)' }}>
                    <h3 style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '12px' }}>Pandit Availability</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
                      {['Available', 'Busy', 'Emergency Mode', 'Offline'].map(status => (
                        <button
                          key={status}
                          style={{
                            padding: '8px',
                            borderRadius: '8px',
                            border: '1px solid #ebdcd0',
                            backgroundColor: myProfile.availability === status ? '#fff3e0' : 'white',
                            color: myProfile.availability === status ? '#ff6f00' : '#2b2620',
                            fontWeight: 'bold',
                            fontSize: '11px',
                            cursor: 'pointer'
                          }}
                          onClick={() => {
                            myProfile.availability = status;
                            alert(`Availability status changed to ${status}`);
                          }}
                        >
                          {status}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'requests' && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px', alignItems: 'flex-start' }}>
              {/* Left Column: Inbox */}
              <div style={{ flex: '1 1 340px', backgroundColor: 'white', borderRadius: '16px', border: '1px solid #ebdcd0', padding: '16px', boxShadow: 'var(--shadow-sm)' }}>
                <h2 style={{ fontSize: '16px', marginBottom: '4px', fontWeight: 'bold' }}>Pooja Bookings</h2>
                <p style={{ fontSize: '11px', color: '#70665c', margin: '0 0 12px 0' }}>Manage devotee requests, lock muhurtham & dakshina</p>

                {/* Filter Pills — mirrors mobile Bookings screen */}
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '12px' }}>
                  {[
                    { id: 'all', label: `All (${myBookings.length})` },
                    { id: 'pending', label: `Pending (${myBookings.filter(b => b.status === 'Requested' || b.status === 'Under review').length})` },
                    { id: 'confirmed', label: `Confirmed (${myBookings.filter(b => b.status === 'Confirmed' || b.status === 'In progress').length})` },
                    { id: 'completed', label: `Completed (${myBookings.filter(b => b.status === 'Completed').length})` }
                  ].map(f => (
                    <button
                      key={f.id}
                      onClick={() => setBookingFilter(f.id)}
                      style={{
                        padding: '6px 12px',
                        borderRadius: '16px',
                        backgroundColor: bookingFilter === f.id ? '#36211a' : 'white',
                        color: bookingFilter === f.id ? 'white' : '#70665c',
                        border: bookingFilter === f.id ? 'none' : '1px solid #ebdcd0',
                        fontWeight: 'bold',
                        fontSize: '10.5px',
                        cursor: 'pointer'
                      }}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {myBookings.filter(b => {
                    if (bookingFilter === 'pending') return b.status === 'Requested' || b.status === 'Under review';
                    if (bookingFilter === 'confirmed') return b.status === 'Confirmed' || b.status === 'In progress';
                    if (bookingFilter === 'completed') return b.status === 'Completed';
                    return true;
                  }).length === 0 ? (
                    <p style={{ fontSize: '12px', color: '#70665c', textAlign: 'center', padding: '20px' }}>No bookings in this filter.</p>
                  ) : (
                    myBookings.filter(b => {
                      if (bookingFilter === 'pending') return b.status === 'Requested' || b.status === 'Under review';
                      if (bookingFilter === 'confirmed') return b.status === 'Confirmed' || b.status === 'In progress';
                      if (bookingFilter === 'completed') return b.status === 'Completed';
                      return true;
                    }).map(b => (
                      <div
                        key={b.id}
                        onClick={() => {
                          if (b.status === 'Requested' || b.status === 'Under review') { startEditingConsultation(b); }
                          else { setEditingBookingId(null); setSelectedBookingId(b.id); }
                        }}
                        style={{
                          padding: '12px',
                          borderRadius: '12px',
                          border: (editingBookingId === b.id || (!editingBookingId && selectedBookingId === b.id)) ? '2px solid #ff6f00' : '1px solid #ebdcd0',
                          backgroundColor: (editingBookingId === b.id || (!editingBookingId && selectedBookingId === b.id)) ? '#fff3e0' : '#fcfcfc',
                          cursor: 'pointer'
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontSize: '10px', color: '#9e9e9e' }}>{b.id}</span>
                          <span className={`pill ${b.status === 'Requested' ? 'pill-warning' : b.status === 'Completed' ? 'pill-info' : 'pill-primary'}`} style={{ fontSize: '9px' }}>{b.status}</span>
                        </div>
                        <strong style={{ fontSize: '13px', display: 'block', margin: '4px 0 2px 0' }}>{b.ritualCategory}</strong>
                        <span style={{ fontSize: '11px', color: '#70665c' }}>Yajamana: {b.devoteeName} • Date: {b.date}</span>
                      </div>
                    ))
                  )}
                </div>

                {/* Pandit Tip — matches mobile Bookings screen footer */}
                <div style={{ backgroundColor: '#f9f5ee', border: '1.5px dashed #d9ccb9', borderRadius: '14px', padding: '12px 14px', marginTop: '14px' }}>
                  <p style={{ margin: 0, fontSize: '10.5px', color: '#5d4037', lineHeight: 1.45 }}>
                    💡 <strong>Pandit Tip:</strong> Always confirm Panchang Muhurtham & Dakshina over phone before locking the booking.
                  </p>
                </div>
              </div>

              {/* Right Column: price confirmation / confirmed / completed detail */}
              <div style={{ flex: '2 1 380px', backgroundColor: 'white', borderRadius: '16px', border: '1px solid #ebdcd0', padding: '20px', boxShadow: 'var(--shadow-sm)' }}>
                {editingBookingId ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div style={{ borderBottom: '1px solid #ebdcd0', paddingBottom: '10px', marginBottom: '10px' }}>
                      <span style={{ fontSize: '11px', color: '#70665c' }}>REQUEST DETAIL</span>
                      <h2 style={{ fontSize: '18px' }}>{activeBooking.ritualCategory}</h2>
                      <span style={{ fontSize: '12px' }}>Devotee: <strong>{activeBooking.devoteeName}</strong> ({activeBooking.devoteePhone})</span>
                    </div>

                    <div>
                      <h4 style={{ fontSize: '12px', fontWeight: 'bold', color: '#ff6f00', marginBottom: '8px' }}>1. Edit Ritual Checklist & Muhurtham</h4>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '10px', marginBottom: '10px' }}>
                        <input type="text" placeholder="Tithi" style={{ padding: '8px', border: '1px solid #ebdcd0', borderRadius: '6px', fontSize: '12px' }} value={editPanchang.tithi} onChange={e => setEditPanchang({ ...editPanchang, tithi: e.target.value })} />
                        <input type="text" placeholder="Nakshatra" style={{ padding: '8px', border: '1px solid #ebdcd0', borderRadius: '6px', fontSize: '12px' }} value={editPanchang.nakshatra} onChange={e => setEditPanchang({ ...editPanchang, nakshatra: e.target.value })} />
                        <input type="text" placeholder="Muhurtham Slot" style={{ padding: '8px', border: '1px solid #ebdcd0', borderRadius: '6px', fontSize: '12px' }} value={editPanchang.auspiciousTime} onChange={e => setEditPanchang({ ...editPanchang, auspiciousTime: e.target.value })} />
                      </div>

                      <div style={{ display: 'flex', gap: '6px', marginBottom: '8px' }}>
                        <input type="text" placeholder="Add material item..." style={{ flex: 1, padding: '8px', border: '1px solid #ebdcd0', borderRadius: '6px', fontSize: '12px' }} value={newChecklistItem} onChange={e => setNewChecklistItem(e.target.value)} />
                        <button type="button" onClick={addChecklistItem} style={{ padding: '8px 12px', border: 'none', backgroundColor: '#ffd54f', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer', fontSize: '12px' }}>Add</button>
                      </div>

                      <div style={{ border: '1px solid #ebdcd0', borderRadius: '8px', padding: '10px', maxHeight: '120px', overflowY: 'auto' }}>
                        {editChecklist.map((item, idx) => (
                          <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', borderBottom: '1px solid #eee', padding: '4px 0' }}>
                            <span>{item.item}</span>
                            <button type="button" onClick={() => removeChecklistItem(idx)} style={{ border: 'none', background: 'none', color: '#c62828', cursor: 'pointer' }}>×</button>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div style={{ borderTop: '1px solid #ebdcd0', paddingTop: '16px' }}>
                      <h4 style={{ fontSize: '12px', fontWeight: 'bold', color: '#ff6f00', marginBottom: '8px' }}>2. Price agreement (Phone call agreed)</h4>

                      <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                        <button
                          onClick={() => alert(`Dialing Devotee Ramesh Kumar at ${activeBooking.devoteePhone}...`)}
                          className="btn-secondary"
                          style={{ padding: '10px 18px', fontSize: '12px' }}
                        >
                          📞 Call Devotee
                        </button>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <span style={{ fontSize: '13px', fontWeight: 'bold' }}>₹</span>
                          <input
                            type="number"
                            value={agreedPriceInput}
                            onChange={e => setAgreedPriceInput(e.target.value)}
                            style={{ width: '100px', padding: '8px', border: '1px solid #ebdcd0', borderRadius: '6px', fontSize: '13px', fontWeight: 'bold' }}
                          />
                        </div>

                        <button
                          onClick={() => { handleConfirmPrice(activeBooking.id); handleSaveConsultation(); }}
                          className="btn-primary"
                          style={{ padding: '10px 18px', fontSize: '12px' }}
                        >
                          Confirm & Agree Price
                        </button>
                      </div>
                    </div>
                  </div>
                ) : selectedBookingId && myBookings.find(b => b.id === selectedBookingId && (b.status === 'Confirmed' || b.status === 'In progress')) ? (
                  (() => {
                    const b = myBookings.find(bk => bk.id === selectedBookingId);
                    return (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid #ebdcd0', paddingBottom: '10px' }}>
                          <div>
                            <span style={{ fontSize: '11px', color: '#70665c' }}>CONFIRMED BOOKING</span>
                            <h2 style={{ fontSize: '18px', margin: '4px 0' }}>{b.ritualCategory}</h2>
                            <span style={{ fontSize: '12px' }}>Devotee: <strong>{b.devoteeName}</strong> ({b.devoteePhone})</span>
                          </div>
                          <span className="pill pill-success" style={{ fontSize: '10px' }}>{b.status}</span>
                        </div>

                        <div style={{ backgroundColor: '#f9f5ee', borderRadius: '12px', padding: '14px', display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '12.5px', color: '#5d4037' }}>
                          <div>📅 <strong>{b.date} · {b.timeSlot}</strong></div>
                          <div>📍 <strong>{b.devoteeAddress}</strong></div>
                          <div>💰 <strong>Agreed Dakshina: ₹{b.paymentSplit?.purohitDakshina?.toLocaleString()}</strong></div>
                        </div>

                        <div style={{ display: 'flex', gap: '10px' }}>
                          <button onClick={() => alert('Opening Google Maps navigation...')} className="btn-secondary" style={{ padding: '10px 18px', fontSize: '12px' }}>📍 Start Navigation</button>
                          <button onClick={() => { setSwapType('emergency'); setEmergencyReasonCategory('Medical'); alert('Set your status to Emergency Mode on the Dashboard to broadcast this swap.'); setActiveTab('home'); }} className="btn-secondary" style={{ padding: '10px 18px', fontSize: '12px' }}>🔄 Request Swap</button>
                        </div>
                      </div>
                    );
                  })()
                ) : selectedBookingId && myBookings.find(b => b.id === selectedBookingId && b.status === 'Completed') ? (
                  (() => {
                    const b = myBookings.find(bk => bk.id === selectedBookingId);
                    return (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', opacity: 0.9 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid #ebdcd0', paddingBottom: '10px' }}>
                          <div>
                            <span style={{ fontSize: '11px', color: '#70665c' }}>COMPLETED BOOKING</span>
                            <h2 style={{ fontSize: '18px', margin: '4px 0' }}>{b.ritualCategory}</h2>
                            <span style={{ fontSize: '12px' }}>Devotee: <strong>{b.devoteeName}</strong></span>
                          </div>
                          <span className="pill pill-info" style={{ fontSize: '10px' }}>Completed ✓</span>
                        </div>
                        <div style={{ fontSize: '12.5px', color: '#70665c' }}>
                          Completed on {b.date} · Dakshina ₹{b.paymentSplit?.purohitDakshina?.toLocaleString()} Settled to Bank.
                        </div>
                      </div>
                    );
                  })()
                ) : (
                  <p style={{ color: '#70665c', textAlign: 'center', padding: '40px' }}>Select a puja booking from the list to manage details.</p>
                )}
              </div>
            </div>
          )}

          {activeTab === 'calendar' && (
            <div style={{ backgroundColor: 'white', borderRadius: '16px', border: '1px solid #ebdcd0', padding: '20px', boxShadow: 'var(--shadow-sm)' }}>
              <h2 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '16px' }}>Pandit Schedule Calendar</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '8px', textAlign: 'center' }}>
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
                  <div key={d} style={{ fontWeight: 'bold', fontSize: '12px', color: '#ff6f00', padding: '6px' }}>{d}</div>
                ))}
                {Array.from({ length: 28 }).map((_, idx) => (
                  <div key={idx} style={{ border: '1px solid #eee', borderRadius: '8px', padding: '12px 6px', fontSize: '12px' }}>
                    {idx + 1}
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'earnings' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {/* Green Emerald Monthly Card */}
              <div style={{ background: 'linear-gradient(135deg, #0d5c3a 0%, #08472d 100%)', borderRadius: '24px', padding: '24px 28px', color: 'white', display: 'flex', flexDirection: 'column', gap: '8px', boxShadow: '0 8px 24px rgba(13,92,58,0.25)' }}>
                <span style={{ fontSize: '10.5px', color: '#a3e0c4', fontWeight: 'bold', letterSpacing: '1px' }}>THIS MONTH · DEC 2026</span>
                <h1 style={{ fontSize: '36px', fontFamily: 'Playfair Display, serif', margin: 0, color: 'white', fontWeight: 'bold' }}>
                  ₹ 84,500
                </h1>
                <span style={{ fontSize: '12px', color: '#c2f0dc' }}>
                  ↑ 22% vs Nov · Next payout Fri (₹18,200)
                </span>
              </div>

              {/* 3 Metric Cards */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '14px' }}>
                {[
                  { label: 'Poojas', val: '24' },
                  { label: 'Rating', val: '4.9' },
                  { label: 'Repeat', val: '38%' }
                ].map((st, i) => (
                  <div key={i} style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '20px', padding: '16px', textAlign: 'center', boxShadow: '0 3px 10px rgba(54, 33, 26, 0.04)' }}>
                    <span style={{ fontSize: '11px', color: '#8c7e73', display: 'block', marginBottom: '4px' }}>{st.label}</span>
                    <strong style={{ fontSize: '24px', color: '#2b1c12', fontFamily: 'Playfair Display, serif' }}>{st.val}</strong>
                  </div>
                ))}
              </div>

              {/* EARNINGS TREND Chart */}
              <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '24px', padding: '20px', boxShadow: '0 4px 14px rgba(54, 33, 26, 0.04)' }}>
                <span style={{ fontSize: '10px', color: '#8c7e73', fontWeight: 'bold', letterSpacing: '0.8px', display: 'block', marginBottom: '16px' }}>
                  EARNINGS TREND
                </span>
                <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', height: '110px', padding: '0 10px' }}>
                  {[35, 45, 40, 50, 60, 52, 68, 62, 75, 82, 90, 85].map((h, idx) => (
                    <div
                      key={idx}
                      style={{
                        width: '6%',
                        height: `${h}%`,
                        background: 'linear-gradient(180deg, #b8894a 0%, #4a2d1e 100%)',
                        borderRadius: '6px 6px 0 0'
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* RECENT PAYOUTS Table */}
              <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '24px', padding: '20px', boxShadow: '0 4px 14px rgba(54, 33, 26, 0.04)' }}>
                <span style={{ fontSize: '10px', color: '#8c7e73', fontWeight: 'bold', letterSpacing: '0.8px', display: 'block', marginBottom: '12px' }}>
                  RECENT PAYOUTS
                </span>
                {[
                  { date: 'Fri 06 Dec', amount: '₹22,400', mode: 'UPI' },
                  { date: 'Fri 29 Nov', amount: '₹19,800', mode: 'UPI' },
                  { date: 'Fri 22 Nov', amount: '₹17,200', mode: 'Bank' }
                ].map((row, idx, arr) => (
                  <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: idx < arr.length - 1 ? '1px solid #f5ede5' : 'none' }}>
                    <span style={{ fontSize: '12.5px', color: '#70665c' }}>{row.date}</span>
                    <strong style={{ fontSize: '14px', color: '#2b1c12' }}>{row.amount}</strong>
                    <span style={{ fontSize: '10px', backgroundColor: '#f5efe6', color: '#70665c', padding: '3px 10px', borderRadius: '10px', fontWeight: 'bold' }}>
                      {row.mode}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'live' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {/* Host Stream Banner */}
              <div style={{ background: 'linear-gradient(135deg, #1e140f 0%, #3e0c05 100%)', borderRadius: '20px', padding: '24px 28px', color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 8px 24px rgba(62,12,5,0.25)' }}>
                <div>
                  <span style={{ fontSize: '10px', color: '#ffd54f', fontWeight: 'bold', letterSpacing: '1px' }}>HOST LIVE PUJA</span>
                  <h2 style={{ fontSize: '22px', fontFamily: 'Playfair Display, serif', margin: '6px 0', color: 'white' }}>Start Online Video Stream</h2>
                  <p style={{ fontSize: '12px', color: '#d4c4b5', maxWidth: '440px', margin: '0 0 16px 0' }}>
                    Stream live mantras, Sankalpam chants, and interactive ritual video to participating devotees with HD encryption.
                  </p>
                  <button 
                    onClick={() => { setVideoCallSeconds(0); setVideoMicMuted(false); setVideoLiveOpen(true); }}
                    style={{ padding: '10px 22px', borderRadius: '20px', border: 'none', background: 'linear-gradient(135deg, #d32f2f, #b71c1c)', color: 'white', fontWeight: 'bold', fontSize: '12.5px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: '0 4px 14px rgba(211,47,47,0.4)' }}
                  >
                    <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'white' }} />
                    🔴 Start Live Stream Now →
                  </button>
                </div>
                <span style={{ fontSize: '64px' }}>🕉️</span>
              </div>

              {/* Peer Pandits Live Streams */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h3 style={{ fontSize: '16px', fontFamily: 'Playfair Display, serif', fontWeight: 'bold', color: '#2b1c12', margin: 0 }}>
                    Live Streams by Peer Pandits
                  </h3>
                  <span style={{ fontSize: '11px', color: '#2e7d32', backgroundColor: '#e8f5e9', padding: '3px 10px', borderRadius: '10px', fontWeight: 'bold' }}>
                    18 Streams Active
                  </span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
                  {[
                    { title: 'Rudra Homa · Pt. Vaidyanatha Iyer', viewers: '1.2k', img: 'https://images.unsplash.com/photo-1608985580556-96a6669c5e3d?auto=format&fit=crop&w=600&q=80', host: 'Kanchi Peetham Shishya' },
                    { title: 'Ganapathi Homam · Pt. Krishnamurthy', viewers: '310', img: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80', host: 'Gokarna Gurukula' },
                    { title: 'Satyanarayana Vratham · Pt. Anantha Sharma', viewers: '482', img: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=600&q=80', host: 'Sringeri Peetham Shishya' }
                  ].map((st, idx) => (
                    <div key={idx} style={{ backgroundColor: '#fffdf8', border: '1px solid #ebdcd0', borderRadius: '20px', overflow: 'hidden', boxShadow: '0 4px 14px rgba(42,26,23,0.06)' }}>
                      <div style={{ height: '160px', position: 'relative', backgroundColor: '#1e140f' }}>
                        <img src={st.img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.9 }} />
                        <span style={{ position: 'absolute', top: '10px', left: '10px', backgroundColor: '#d32f2f', color: 'white', fontSize: '9px', fontWeight: 'bold', padding: '3px 8px', borderRadius: '8px' }}>
                          🔴 LIVE
                        </span>
                        <span style={{ position: 'absolute', bottom: '10px', right: '10px', backgroundColor: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(4px)', color: 'white', fontSize: '10px', padding: '4px 10px', borderRadius: '12px' }}>
                          👁 {st.viewers} watching
                        </span>
                      </div>
                      <div style={{ padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        <strong style={{ fontSize: '13.5px', color: '#2b1c12' }}>{st.title}</strong>
                        <span style={{ fontSize: '11px', color: '#70665c' }}>{st.host}</span>
                        <button 
                          onClick={() => alert(`Connecting to ${st.title}...`)} 
                          style={{ marginTop: '6px', padding: '8px 14px', borderRadius: '14px', border: '1px solid #ebdcd0', backgroundColor: '#faf3e4', color: '#2b1c12', fontWeight: 'bold', fontSize: '11.5px', cursor: 'pointer' }}
                        >
                          👁 Watch Live Stream
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'support' && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px', alignItems: 'flex-start' }}>
              <div style={{ flex: '1 1 220px', backgroundColor: 'white', borderRadius: '16px', border: '1px solid #ebdcd0', padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px', boxShadow: 'var(--shadow-sm)' }}>
                <h3 style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '8px' }}>Support Hub</h3>
                {[
                  { id: 'chat', label: '💬 Chat with GuruAI' },
                  { id: 'tickets', label: '🎫 My Tickets' }
                ].map(sec => (
                  <button
                    key={sec.id}
                    onClick={() => setViewingSupportSection(sec.id)}
                    style={{
                      padding: '10px',
                      borderRadius: '8px',
                      border: 'none',
                      backgroundColor: viewingSupportSection === sec.id ? '#fff3e0' : 'transparent',
                      color: viewingSupportSection === sec.id ? '#ff6f00' : '#70665c',
                      fontWeight: 'bold',
                      cursor: 'pointer',
                      textAlign: 'left',
                      fontSize: '13px'
                    }}
                  >
                    {sec.label}
                  </button>
                ))}
              </div>

              <div style={{ flex: '2 1 340px', backgroundColor: 'white', borderRadius: '16px', border: '1px solid #ebdcd0', padding: '20px', minHeight: '350px', boxShadow: 'var(--shadow-sm)' }}>
                {viewingSupportSection === 'chat' && (
                  <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                    <div style={{ borderBottom: '1px solid #ebdcd0', paddingBottom: '8px', marginBottom: '12px' }}>
                      <h3 style={{ fontSize: '14px', fontWeight: 'bold' }}>GuruAI Pandit Assistant</h3>
                    </div>

                    <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '10px', minHeight: '200px' }}>
                      {supportMessages.map((m, idx) => (
                        <div
                          key={idx}
                          style={{
                            alignSelf: m.sender === 'user' ? 'flex-end' : 'flex-start',
                            backgroundColor: m.sender === 'user' ? '#ff6f00' : '#f5f5f5',
                            color: m.sender === 'user' ? 'white' : '#2b2620',
                            padding: '10px 14px',
                            borderRadius: '12px',
                            maxWidth: '75%',
                            fontSize: '12px'
                          }}
                        >
                          <div>{m.text}</div>
                        </div>
                      ))}
                      {chatTicketCreated && (
                        <div style={{ backgroundColor: '#fff8e1', border: '1px solid #ffe082', borderRadius: '8px', padding: '10px', fontSize: '11px', alignSelf: 'center' }}>
                          🎫 Ticket {chatTicketCreated} raised.
                        </div>
                      )}
                    </div>

                    <form onSubmit={handleSupportChatSubmit} style={{ display: 'flex', gap: '8px', borderTop: '1px solid #eee', paddingTop: '10px', marginTop: '10px' }}>
                      <input
                        type="text"
                        value={supportInput}
                        onChange={e => setSupportInput(e.target.value)}
                        placeholder="Type coordination / transport issues..."
                        style={{ flex: 1, padding: '8px 12px', borderRadius: '8px', border: '1px solid #ebdcd0', fontSize: '12px' }}
                      />
                      <button type="submit" className="btn-primary" style={{ padding: '8px 16px', borderRadius: '8px', fontSize: '12px' }}>Send</button>
                    </form>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'swap' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {/* Initiate New Swap */}
              <div style={{ backgroundColor: '#faf3e4', border: '1px solid #ebdcd0', borderRadius: '20px', padding: '22px 24px', color: '#2a1a17', boxShadow: 'var(--shadow-sm)', display: 'flex', flexWrap: 'wrap', gap: '16px', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <span style={{ fontSize: '9.5px', color: '#b8894a', fontWeight: 'bold', letterSpacing: '0.8px' }}>REPLACEMENT NETWORK</span>
                  <strong style={{ fontSize: '16px', color: '#2a1a17', display: 'block', margin: '4px 0 6px 0' }}>Need a replacement for an upcoming pooja?</strong>
                  <p style={{ margin: 0, fontSize: '12px', color: '#70665c', lineHeight: 1.5, maxWidth: '480px' }}>
                    Broadcast to nearby verified Purohits 10h+ in advance or send an instant Emergency Broadcast from your Dashboard.
                  </p>
                </div>
                <button
                  onClick={() => { setActiveTab('home'); }}
                  style={{ backgroundColor: '#b8894a', color: '#fffdf8', border: 'none', borderRadius: '18px', padding: '12px 22px', fontSize: '12.5px', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 3px 8px rgba(184,137,74,0.25)', whiteSpace: 'nowrap' }}
                >
                  + Go to Dashboard to Broadcast →
                </button>
              </div>

              {/* Incoming broadcasts from peers */}
              <div>
                <h3 style={{ fontSize: '14px', fontWeight: 'bold', color: '#2b1c12', marginBottom: '12px' }}>Incoming Emergency Requests ({incomingBroadcasts.length})</h3>
                {incomingBroadcasts.length === 0 ? (
                  <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '16px', padding: '20px', textAlign: 'center', color: '#70665c', fontSize: '12px' }}>No incoming swap requests right now.</div>
                ) : (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '14px' }}>
                    {incomingBroadcasts.map(b => (
                      <div key={b.id} style={{ backgroundColor: 'white', border: '1.5px solid #c62828', borderRadius: '18px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px', boxShadow: '0 6px 16px rgba(198,40,40,0.1)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                          <strong style={{ fontSize: '13.5px', color: '#2b1c12' }}>{b.ritualCategory}</strong>
                          <span style={{ fontSize: '9.5px', backgroundColor: '#fdecea', color: '#c62828', padding: '3px 9px', borderRadius: '10px', fontWeight: 'bold' }}>🚨 {b.swapRequest.reasonCategory}</span>
                        </div>
                        <span style={{ fontSize: '11px', color: '#70665c' }}>{b.date} · {b.timeSlot} · {b.devoteeAddress}</span>
                        <span style={{ fontSize: '11px', color: '#70665c' }}>Requested by {purohits.find(p => p.id === b.purohitId)?.name} · ₹{b.paymentSplit?.purohitDakshina?.toLocaleString()}</span>
                        <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
                          <button onClick={() => setDeclinedSwapIds(prev => [...prev, b.id])} style={{ flex: 1, padding: '8px', borderRadius: '14px', border: '1px solid #ebdcd0', backgroundColor: 'white', color: '#36211a', fontWeight: 'bold', fontSize: '11px', cursor: 'pointer' }}>Decline</button>
                          <button onClick={() => { acceptEmergencySwap(b.id, myProfile.id); alert(`Accepted! Calling ${b.devoteeName}...`); }} style={{ flex: 1.4, padding: '8px', borderRadius: '14px', border: 'none', backgroundColor: '#2e7d32', color: 'white', fontWeight: 'bold', fontSize: '11px', cursor: 'pointer' }}>Accept & call</button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* My own outgoing swap requests */}
              <div>
                <h3 style={{ fontSize: '14px', fontWeight: 'bold', color: '#2b1c12', marginBottom: '12px' }}>My Active Swap Requests</h3>
                {myBookings.filter(b => b.swapRequest).length === 0 ? (
                  <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '16px', padding: '20px', textAlign: 'center', color: '#70665c', fontSize: '12px' }}>You haven't broadcast any swap requests.</div>
                ) : (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '14px' }}>
                    {myBookings.filter(b => b.swapRequest).map(b => (
                      <div key={b.id} style={{ backgroundColor: 'white', border: '1px solid #e8dad0', borderRadius: '18px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px', boxShadow: 'var(--shadow-sm)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                          <strong style={{ fontSize: '13.5px', color: '#2b1c12' }}>{b.ritualCategory}</strong>
                          <span style={{ fontSize: '9.5px', backgroundColor: b.swapRequest.status === 'accepted' ? '#e8f5e9' : '#fff3e0', color: b.swapRequest.status === 'accepted' ? '#2e7d32' : '#d97706', padding: '3px 9px', borderRadius: '10px', fontWeight: 'bold' }}>
                            {b.swapRequest.status === 'accepted' ? '✓ Matched' : 'Broadcasting…'}
                          </span>
                        </div>
                        <span style={{ fontSize: '11px', color: '#70665c' }}>Devotee: {b.devoteeName} · {b.date} {b.timeSlot}</span>
                        <span style={{ fontSize: '11px', color: '#5d4037', fontStyle: 'italic' }}>"{b.swapRequest.reason}"</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'profile' && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px', alignItems: 'flex-start' }}>

              {/* Left: Profile hero card + metrics */}
              <div style={{ flex: '1 1 300px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '20px', padding: '22px', boxShadow: 'var(--shadow-sm)', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                    <div style={{ width: '58px', height: '58px', borderRadius: '50%', backgroundColor: '#f5b000', border: '2px solid #2b1c12', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <span style={{ fontSize: '19px', fontWeight: 'bold', color: '#2b1c12', fontFamily: 'Playfair Display, serif' }}>PA</span>
                    </div>
                    <div style={{ flex: 1 }}>
                      <h3 style={{ fontSize: '17px', fontFamily: 'Playfair Display, serif', fontWeight: 'bold', color: '#2b1c12', margin: 0 }}>{profileData.name}</h3>
                      <span style={{ fontSize: '11px', color: '#70665c', display: 'block' }}>{profileData.title} · PUR-1092</span>
                      <span style={{ fontSize: '10.5px', color: '#70665c', display: 'block', marginTop: '2px' }}>📍 {profileData.location} · {profileData.expYears} yrs exp</span>
                    </div>
                    <div style={{ backgroundColor: '#e8f5e9', padding: '4px 9px', borderRadius: '12px', textAlign: 'center', flexShrink: 0 }}>
                      <span style={{ fontSize: '9px', fontWeight: 'bold', color: '#2e7d32', display: 'block' }}>KYC ✓</span>
                    </div>
                  </div>
                  <div style={{ backgroundColor: '#f9f4ee', borderRadius: '14px', padding: '12px 14px' }}>
                    <p style={{ margin: 0, fontSize: '11.5px', color: '#5d4037', fontStyle: 'italic', lineHeight: 1.5 }}>"{profileData.bio}"</p>
                  </div>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    {profileData.languages.split(',').map(lang => (
                      <span key={lang.trim()} style={{ fontSize: '10.5px', backgroundColor: '#f5efe6', color: '#2b1c12', padding: '5px 12px', borderRadius: '12px', fontWeight: 'bold' }}>{lang.trim()}</span>
                    ))}
                  </div>
                  <button onClick={() => setEditProfileModalOpen(true)} style={{ backgroundColor: 'white', border: '1.5px solid #2b1c12', borderRadius: '16px', padding: '9px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', cursor: 'pointer', fontWeight: 'bold', fontSize: '12px', color: '#2b1c12' }}>
                    ✏️ Edit Profile
                  </button>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
                  {[
                    { label: 'Poojas Done', val: '1,240' },
                    { label: 'Rating', val: '4.9 ★' },
                    { label: 'Earnings (Mo)', val: '₹8.4k' }
                  ].map((st, i) => (
                    <div key={i} style={{ backgroundColor: 'white', border: '1px solid #e8dad0', borderRadius: '14px', padding: '12px 6px', textAlign: 'center', boxShadow: 'var(--shadow-sm)' }}>
                      <strong style={{ fontSize: '14px', color: '#2b1c12', display: 'block' }}>{st.val}</strong>
                      <span style={{ fontSize: '9.5px', color: '#8c7e73', marginTop: '2px', display: 'block' }}>{st.label}</span>
                    </div>
                  ))}
                </div>

                <button onClick={() => alert('Switching role...')} style={{ width: '100%', padding: '12px', borderRadius: '14px', backgroundColor: 'white', color: '#36211a', border: '1.5px solid #36211a', fontWeight: 'bold', fontSize: '12.5px', cursor: 'pointer' }}>
                  Switch Role / Logout
                </button>
              </div>

              {/* Right: Account settings grid */}
              <div style={{ flex: '2 1 420px' }}>
                <h3 style={{ fontSize: '13px', fontWeight: 'bold', color: '#2b1c12', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Account Settings</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
                  {[
                    { title: 'Edit Personal Details', desc: 'Name, bio, languages & location', icon: '👤', action: () => setEditProfileModalOpen(true) },
                    { title: 'Availability Status', desc: purohitActive ? 'Online & Available for bookings' : 'Offline', icon: '🟢', toggle: true },
                    { title: 'Rituals & Dakshina Rates', desc: '4 active poojas configured', icon: '📜', action: () => setEditProfileModalOpen(true) },
                    { title: 'Verification Credentials', desc: 'Veda Pathashala & Aadhaar Verified', icon: '🛡️', action: () => alert('KYC Documents Verified ✓') },
                    { title: 'Bank Account Payouts', desc: 'HDFC Bank ****4910', icon: '🏦', action: () => alert('Bank Account Payout Details Locked & Verified ✓') },
                    { title: 'Help & Admin Support', desc: 'Call 24/7 Gurupadakam helpline', icon: '📞', action: () => alert('Calling Gurupadakam Support: +91 80000 10808') }
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      onClick={item.action}
                      style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '14px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px', cursor: item.action ? 'pointer' : 'default', boxShadow: 'var(--shadow-sm)' }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <span style={{ fontSize: '20px' }}>{item.icon}</span>
                        {item.toggle ? (
                          <input type="checkbox" checked={purohitActive} onChange={() => setPurohitActive(!purohitActive)} onClick={e => e.stopPropagation()} style={{ width: '18px', height: '18px', cursor: 'pointer' }} />
                        ) : (
                          <span style={{ fontSize: '13px', color: '#a09488' }}>›</span>
                        )}
                      </div>
                      <div>
                        <strong style={{ fontSize: '12.5px', color: '#2b1c12', display: 'block' }}>{item.title}</strong>
                        <span style={{ fontSize: '10.5px', color: '#70665c' }}>{item.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          </div>
        </div>
      </div>
    );
  };

  // TABLET LAYOUT
  const renderTablet = () => {
    return (
      <div style={{ display: 'flex', minHeight: '80vh', backgroundColor: '#faf6f0', color: '#2b2620', fontFamily: 'var(--font-body)' }}>
        <div style={{ width: '80px', backgroundColor: '#1e140f', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px', padding: '20px 0' }}>
          <span style={{ fontSize: '32px' }}>🔱</span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', flex: 1 }}>
            {['home', 'requests', 'calendar', 'earnings', 'support'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '10px',
                  border: 'none',
                  backgroundColor: activeTab === tab ? '#ff6f00' : 'transparent',
                  color: 'white',
                  cursor: 'pointer'
                }}
              >
                {tab.substring(0, 2).toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div style={{ flex: 1, padding: '16px', overflowY: 'auto' }}>
          {activeTab === 'home' && (
            <div>
              <h3 style={{ fontSize: '14px', fontWeight: 'bold' }}>Pt. Anantha Sharma Console</h3>
              <p>Welcome to your tablet manager. Please check your Requests tab to manage incoming booking consultations.</p>
            </div>
          )}
          {activeTab === 'requests' && (
            <div>
              {pendingConsultations.map(b => (
                <div key={b.id} onClick={() => startEditingConsultation(b)} style={{ border: '1px solid #ebdcd0', padding: '12px', borderRadius: '12px', marginBottom: '8px', cursor: 'pointer', backgroundColor: 'white' }}>
                  <strong>{b.ritualCategory}</strong>
                  <span>Devotee: {b.devoteeName}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  };

  // MOBILE LAYOUT (MATCHING EXACT DESIGN MOCKUPS 11, 12, 13)
  const renderMobile = () => {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%', position: 'relative', backgroundColor: '#faf6f0' }}>
        {/* Content Container */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '12px 16px 80px 16px', boxSizing: 'border-box' }} className="custom-scroll">

          {/* SCREEN 11: PUROHIT DASHBOARD */}
          {purohitSubScreen === 'dashboard' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {/* Header with Avatar & Availability Toggle */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{ width: '42px', height: '42px', borderRadius: '50%', overflow: 'hidden', backgroundColor: '#f2ebe1' }}>
                    <img src={myProfile.avatar} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div>
                    <span style={{ fontSize: '10.5px', color: '#70665c', display: 'block' }}>Purohit dashboard</span>
                    <strong style={{ fontSize: '16px', color: '#2b1c12', fontFamily: 'Playfair Display, serif' }}>Pt. Anantha Sharma</strong>
                  </div>
                </div>

                {/* Green Available Toggle */}
                <div
                  onClick={() => setPurohitActive(!purohitActive)}
                  style={{
                    backgroundColor: purohitActive ? '#e8f5e9' : '#f5efe6',
                    border: purohitActive ? '1px solid #a5d6a7' : '1px solid #ebdcd0',
                    borderRadius: '20px',
                    padding: '4px 8px 4px 12px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    cursor: 'pointer'
                  }}
                >
                  <span style={{ fontSize: '10.5px', fontWeight: 'bold', color: purohitActive ? '#00897b' : '#70665c' }}>
                    {purohitActive ? 'Available' : 'Offline'}
                  </span>
                  <div style={{ width: '18px', height: '18px', borderRadius: '50%', backgroundColor: purohitActive ? '#00897b' : '#bdbdbd' }}></div>
                </div>
              </div>

              {/* Incoming Emergency Broadcast Alert */}
              {incomingBroadcasts.length > 0 && (
                <div
                  onClick={() => { setSelectedSwapBookingId(incomingBroadcasts[0].id); setIncomingSwapSecondsLeft(228); setPurohitSubScreen('incoming-swap'); }}
                  style={{ background: 'linear-gradient(135deg, #7a1f1f, #c62828)', borderRadius: '18px', padding: '14px 16px', color: 'white', display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', boxShadow: '0 8px 20px rgba(198,40,40,0.3)' }}
                >
                  <span style={{ fontSize: '22px' }}>🚨</span>
                  <div style={{ flex: 1 }}>
                    <span style={{ fontSize: '9.5px', color: '#ffccbc', fontWeight: 'bold', letterSpacing: '0.6px', display: 'block' }}>INCOMING EMERGENCY</span>
                    <strong style={{ fontSize: '13px', display: 'block', marginTop: '2px' }}>Cover a {incomingBroadcasts[0].ritualCategory} · {incomingBroadcasts[0].devoteeAddress?.split(',')[0]}</strong>
                  </div>
                  <ChevronRight size={16} />
                </div>
              )}

              {/* 3 Metric Cards */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
                {[
                  { label: 'Today', val: '3' },
                  { label: 'Earnings', val: '₹8.4k' },
                  { label: 'Rating', val: '4.9★' }
                ].map((st, i) => (
                  <div key={i} style={{ background: 'linear-gradient(180deg, #ffffff 0%, #faf6f0 100%)', border: '1px solid #e8dad0', borderRadius: '20px', padding: '12px 6px', textAlign: 'center', boxShadow: '0 4px 12px rgba(54, 33, 26, 0.05)' }}>
                    <strong style={{ fontSize: '15px', color: '#2b1c12', display: 'block' }}>{st.val}</strong>
                    <span style={{ fontSize: '10px', color: '#8c7e73', marginTop: '2px', display: 'block' }}>{st.label}</span>
                  </div>
                ))}
              </div>

              {/* Today's Schedule Section */}
              <div>
                <h3 style={{ fontSize: '18px', fontFamily: 'Playfair Display, serif', fontWeight: 'bold', color: '#2b1c12', margin: '0 0 10px 0' }}>
                  Today's schedule
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {/* Schedule Item 1 */}
                  <div style={{ background: 'linear-gradient(180deg, #ffffff 0%, #fcf9f5 100%)', border: '1px solid #e8dad0', borderRadius: '22px', padding: '14px 16px', display: 'flex', gap: '12px', alignItems: 'center', boxShadow: '0 4px 14px rgba(54, 33, 26, 0.06)' }}>
                    <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'linear-gradient(135deg, #36211a 0%, #523126 100%)', color: 'white', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: '0 3px 8px rgba(54, 33, 26, 0.2)' }}>
                      <span style={{ fontSize: '8px', color: '#ffd54f', fontWeight: 'bold' }}>AM</span>
                      <strong style={{ fontSize: '13px', lineHeight: 1 }}>8:30</strong>
                    </div>
                    <div style={{ flex: 1 }}>
                      <strong style={{ fontSize: '13.5px', color: '#2b1c12', display: 'block' }}>Satyanarayana · Ramesh K.</strong>
                      <span style={{ fontSize: '10.5px', color: '#8c7e73', display: 'block', marginTop: '2px' }}>📍 Jayanagar · 2.1 km</span>
                      <div style={{ display: 'flex', gap: '6px', marginTop: '8px', alignItems: 'center' }}>
                        <span style={{ fontSize: '9.5px', backgroundColor: '#e8f5e9', color: '#2e7d32', padding: '3px 8px', borderRadius: '10px', fontWeight: 'bold' }}>confirmed</span>
                        <button
                          onClick={() => { setSwapType('planned'); setPurohitSubScreen('request-swap'); }}
                          style={{ fontSize: '9.5px', backgroundColor: 'white', border: '1.5px solid #36211a', color: '#36211a', padding: '3px 9px', borderRadius: '10px', fontWeight: 'bold', cursor: 'pointer' }}
                        >
                          Request swap
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Schedule Item 2 */}
                  <div style={{ background: 'linear-gradient(180deg, #ffffff 0%, #fcf9f5 100%)', border: '1px solid #e8dad0', borderRadius: '22px', padding: '14px 16px', display: 'flex', gap: '12px', alignItems: 'center', boxShadow: '0 4px 14px rgba(54, 33, 26, 0.06)' }}>
                    <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'linear-gradient(135deg, #36211a 0%, #523126 100%)', color: 'white', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: '0 3px 8px rgba(54, 33, 26, 0.2)' }}>
                      <span style={{ fontSize: '8px', color: '#ffd54f', fontWeight: 'bold' }}>PM</span>
                      <strong style={{ fontSize: '13px', lineHeight: 1 }}>12:00</strong>
                    </div>
                    <div style={{ flex: 1 }}>
                      <strong style={{ fontSize: '13.5px', color: '#2b1c12', display: 'block' }}>Griha Pravesh · Meera R.</strong>
                      <span style={{ fontSize: '10.5px', color: '#8c7e73', display: 'block', marginTop: '2px' }}>📍 HSR · 6.4 km</span>
                      <div style={{ display: 'flex', gap: '6px', marginTop: '8px', alignItems: 'center' }}>
                        <span style={{ fontSize: '9.5px', backgroundColor: '#fff3e0', color: '#e65100', padding: '3px 8px', borderRadius: '10px', fontWeight: 'bold' }}>pending</span>
                        <button
                          onClick={() => { setSwapType('emergency'); setPurohitSubScreen('request-swap'); }}
                          style={{ fontSize: '9.5px', backgroundColor: 'white', border: '1.5px solid #36211a', color: '#36211a', padding: '3px 9px', borderRadius: '10px', fontWeight: 'bold', cursor: 'pointer' }}
                        >
                          Request swap
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* NEW REQUESTS Gold Card */}
              <div style={{ background: 'linear-gradient(135deg, #a3723d 0%, #c99354 50%, #e8bc80 100%)', borderRadius: '24px', padding: '18px 20px', color: 'white', boxShadow: '0 8px 22px rgba(163, 114, 61, 0.3)' }}>
                <span style={{ fontSize: '9.5px', color: '#ffe8a3', fontWeight: 'bold', letterSpacing: '0.8px', display: 'block' }}>NEW REQUESTS</span>
                <strong style={{ fontSize: '15px', color: 'white', display: 'block', margin: '4px 0 10px 0' }}>
                  5 devotees waiting for your reply
                </strong>
                <button
                  onClick={() => alert('Reviewing 5 pending booking requests...')}
                  style={{ backgroundColor: '#36211a', color: 'white', border: 'none', borderRadius: '18px', padding: '8px 18px', fontSize: '11.5px', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 3px 8px rgba(0,0,0,0.2)' }}
                >
                  Review →
                </button>
              </div>
            </div>
          )}

          {/* SCREEN 18: ONLINE POOJA · VIDEO (GO LIVE) */}
          {purohitSubScreen === 'golive' && (
            <div style={{ display: 'flex', flexDirection: 'column', height: '100%', backgroundColor: '#1a0c07', margin: '-12px -16px -80px -16px', padding: '16px 16px 80px 16px', position: 'relative', overflow: 'hidden' }}>
              {/* Top Bar */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: '#d32f2f', padding: '4px 10px', borderRadius: '16px' }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'white' }} />
                  <span style={{ fontSize: '10.5px', color: 'white', fontWeight: 'bold', letterSpacing: '0.4px' }}>LIVE · {formatCallTime(videoCallSeconds)}</span>
                </div>
                <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.7)', fontWeight: 600 }}>HD · Encrypted</span>
              </div>

              {/* Main Canvas with Floating Thumbnail & Sankalpam */}
              <div style={{ flex: 1, position: 'relative', background: 'radial-gradient(circle at 50% 30%, #3a150c 0%, #160804 80%)', borderRadius: '20px', overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '16px' }}>
                {/* Floating Self Video Thumbnail */}
                <div style={{ position: 'absolute', top: '12px', right: '12px', width: '72px', height: '94px', borderRadius: '14px', background: '#5d2618', border: '1.5px solid rgba(255,255,255,0.2)', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: '6px', boxShadow: '0 4px 12px rgba(0,0,0,0.5)' }}>
                  <span style={{ fontSize: '9.5px', color: 'white', fontWeight: 600, background: 'rgba(0,0,0,0.5)', padding: '2px 6px', borderRadius: '4px' }}>You</span>
                </div>

                {/* Sankalpam Ticker */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <span style={{ fontSize: '9px', color: '#ffc107', fontWeight: 'bold', letterSpacing: '0.8px' }}>
                    SANKALPAM · NOW RECITING
                  </span>
                  <p style={{ margin: 0, fontSize: '12.5px', color: '#f3e6d8', fontStyle: 'italic', lineHeight: 1.45 }}>
                    "Śrī govinda govinda... asmin vartamāne vyāvahārike..."
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '6px' }}>
                    <span style={{ fontSize: '16px' }}>🪔</span>
                    <span style={{ fontSize: '16px' }}>🌸</span>
                    <span style={{ fontSize: '16px' }}>🪔</span>
                    <strong style={{ fontSize: '11px', color: 'white' }}>Pt. Sharma · Satyanarayana Vratham</strong>
                  </div>
                </div>
              </div>

              {/* Bottom Control Bar */}
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', padding: '14px 0 6px 0' }}>
                <button onClick={() => setVideoMicMuted(m => !m)} style={{ width: '40px', height: '40px', borderRadius: '50%', border: 'none', background: videoMicMuted ? '#d32f2f' : 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                  <Mic size={17} color="white" />
                </button>
                <button onClick={() => setVideoCamOff(c => !c)} style={{ width: '40px', height: '40px', borderRadius: '50%', border: 'none', background: videoCamOff ? '#d32f2f' : 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                  <Video size={17} color="white" />
                </button>
                <button onClick={() => alert('Hand raised to devotee')} style={{ width: '40px', height: '40px', borderRadius: '50%', border: 'none', background: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: '16px' }}>
                  ✋
                </button>
                <button onClick={() => alert('Opening devotee chat...')} style={{ width: '40px', height: '40px', borderRadius: '50%', border: 'none', background: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                  <MessageSquare size={17} color="white" />
                </button>
                <button onClick={() => alert('Chant reaction sent')} style={{ width: '40px', height: '40px', borderRadius: '50%', border: 'none', background: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: '16px' }}>
                  🎭
                </button>
                <button onClick={() => setPurohitSubScreen('dashboard')} style={{ width: '40px', height: '40px', borderRadius: '50%', border: 'none', background: '#d32f2f', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                  <X size={18} />
                </button>
              </div>
            </div>
          )}

          {/* SCREEN 11.5: PANDIT BOOKINGS MANAGEMENT MODULE */}
          {purohitSubScreen === 'bookings' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', paddingTop: '4px' }}>
              {/* Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h2 style={{ fontSize: '20px', fontFamily: 'Playfair Display, serif', fontWeight: 'bold', color: '#2b1c12', margin: 0 }}>
                    Pooja Bookings
                  </h2>
                  <span style={{ fontSize: '10.5px', color: '#70665c' }}>Manage devotee requests, lock muhurtham & dakshina</span>
                </div>
                <button onClick={() => setPurohitSubScreen('dashboard')} style={{ border: 'none', background: 'none', fontSize: '18px', cursor: 'pointer', color: '#2b1c12' }}>←</button>
              </div>

              {/* Filter Pills */}
              <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px' }} className="custom-scroll">
                {[
                  { id: 'all', label: 'All (5)' },
                  { id: 'pending', label: 'Pending (2)', badge: '#fff3e0', color: '#e65100' },
                  { id: 'confirmed', label: 'Confirmed (2)', badge: '#e8f5e9', color: '#2e7d32' },
                  { id: 'completed', label: 'Completed (1)', badge: '#e3f2fd', color: '#1565c0' }
                ].map(f => (
                  <button
                    key={f.id}
                    onClick={() => setBookingFilter(f.id)}
                    style={{
                      padding: '8px 14px',
                      borderRadius: '20px',
                      backgroundColor: bookingFilter === f.id ? '#36211a' : 'white',
                      color: bookingFilter === f.id ? 'white' : '#70665c',
                      border: bookingFilter === f.id ? 'none' : '1px solid #ebdcd0',
                      fontWeight: 'bold',
                      fontSize: '11px',
                      whiteSpace: 'nowrap',
                      cursor: 'pointer',
                      boxShadow: '0 2px 6px rgba(0,0,0,0.02)'
                    }}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              {/* Booking Cards List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {/* Pending Booking 1 */}
                {(bookingFilter === 'all' || bookingFilter === 'pending') && (
                  <div style={{ background: 'linear-gradient(180deg, #ffffff 0%, #fcf9f5 100%)', border: '1.5px solid #dfc299', borderRadius: '22px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px', boxShadow: '0 6px 18px rgba(54, 33, 26, 0.08)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div>
                        <strong style={{ fontSize: '15px', color: '#2b1c12', display: 'block' }}>Satyanarayana Pooja</strong>
                        <span style={{ fontSize: '11px', color: '#70665c' }}>Devotee: <strong>Shri Ramesh K.</strong></span>
                      </div>
                      <span style={{ fontSize: '10px', backgroundColor: '#fff3e0', color: '#e65100', padding: '4px 10px', borderRadius: '12px', fontWeight: 'bold' }}>
                        Pending Review
                      </span>
                    </div>

                    <div style={{ backgroundColor: '#f9f5ee', borderRadius: '14px', padding: '10px 14px', display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '11px', color: '#5d4037' }}>
                      <div>📅 <strong>Sat 12 Jul · 8:30 AM</strong> (~ 2h 30m)</div>
                      <div>📍 <strong>42, 5th Block, Jayanagar</strong> (2.1 km away)</div>
                      <div>👨‍👩‍👧 <em>"Please explain each step in Kannada, family of 6."</em></div>
                    </div>

                    {/* Panchang & Dakshina Form */}
                    <div style={{ borderTop: '1px dashed #ebdcd0', paddingTop: '10px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <span style={{ fontSize: '9.5px', fontWeight: 'bold', color: '#8c7e73', letterSpacing: '0.8px' }}>
                        CONFIRM MUHURTHAM & DAKSHINA
                      </span>

                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                        <div>
                          <label style={{ fontSize: '10px', color: '#70665c', display: 'block', marginBottom: '2px' }}>Tithi & Nakshatra</label>
                          <input type="text" defaultValue="Shasti · Rohini" style={{ width: '100%', padding: '6px 10px', borderRadius: '10px', border: '1px solid #ebdcd0', fontSize: '11px', color: '#2b1c12', boxSizing: 'border-box' }} />
                        </div>
                        <div>
                          <label style={{ fontSize: '10px', color: '#70665c', display: 'block', marginBottom: '2px' }}>Agreed Dakshina (₹)</label>
                          <input type="text" defaultValue="3,500" style={{ width: '100%', padding: '6px 10px', borderRadius: '10px', border: '1px solid #ebdcd0', fontSize: '11px', fontWeight: 'bold', color: '#2b1c12', boxSizing: 'border-box' }} />
                        </div>
                      </div>

                      <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
                        <button onClick={() => alert('Dialing Devotee Ramesh K. (+91 98450 33221)...')} style={{ padding: '8px 14px', borderRadius: '16px', border: '1.5px solid #36211a', backgroundColor: 'white', color: '#36211a', fontWeight: 'bold', fontSize: '11px', cursor: 'pointer' }}>
                          📞 Call Devotee
                        </button>
                        <button onClick={() => alert('Booking confirmed! Muhurtham & Dakshina locked.')} style={{ flex: 1, padding: '8px 14px', borderRadius: '16px', border: 'none', backgroundColor: '#36211a', color: 'white', fontWeight: 'bold', fontSize: '11px', cursor: 'pointer', boxShadow: '0 3px 8px rgba(54,33,26,0.2)' }}>
                          Lock & Accept Booking ✓
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Confirmed Booking 2 */}
                {(bookingFilter === 'all' || bookingFilter === 'confirmed') && (
                  <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '22px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px', boxShadow: '0 4px 14px rgba(54, 33, 26, 0.05)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div>
                        <strong style={{ fontSize: '15px', color: '#2b1c12', display: 'block' }}>Griha Pravesh & Vastu Homa</strong>
                        <span style={{ fontSize: '11px', color: '#70665c' }}>Devotee: <strong>Smt. Meera R.</strong></span>
                      </div>
                      <span style={{ fontSize: '10px', backgroundColor: '#e8f5e9', color: '#2e7d32', padding: '4px 10px', borderRadius: '12px', fontWeight: 'bold' }}>
                        Confirmed ✓
                      </span>
                    </div>

                    <div style={{ backgroundColor: '#f9f5ee', borderRadius: '14px', padding: '10px 14px', display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '11px', color: '#5d4037' }}>
                      <div>📅 <strong>Today · 12:00 PM</strong> (~ 3h)</div>
                      <div>📍 <strong>108, 2nd Main, HSR Layout Sector 1</strong> (6.4 km away)</div>
                      <div>💰 <strong>Agreed Dakshina: ₹4,500</strong> · 🛍️ Samagri: Delivered by Store</div>
                    </div>

                    <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
                      <button onClick={() => alert('Opening Google Maps navigation...')} style={{ flex: 1, padding: '8px 10px', borderRadius: '16px', border: '1px solid #ebdcd0', backgroundColor: '#faf6f0', color: '#2b1c12', fontWeight: 'bold', fontSize: '11px', cursor: 'pointer' }}>
                        📍 Start Navigation
                      </button>
                      <button onClick={() => { setSwapType('emergency'); setPurohitSubScreen('request-swap'); }} style={{ flex: 1, padding: '8px 10px', borderRadius: '16px', border: '1.5px solid #36211a', backgroundColor: 'white', color: '#36211a', fontWeight: 'bold', fontSize: '11px', cursor: 'pointer' }}>
                        🔄 Request Swap
                      </button>
                    </div>
                  </div>
                )}

                {/* Completed Booking 3 */}
                {(bookingFilter === 'all' || bookingFilter === 'completed') && (
                  <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '22px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px', opacity: 0.9 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <div>
                        <strong style={{ fontSize: '14px', color: '#2b1c12', display: 'block' }}>Navagraha Homa</strong>
                        <span style={{ fontSize: '11px', color: '#70665c' }}>Devotee: <strong>Shri Suresh B.</strong></span>
                      </div>
                      <span style={{ fontSize: '10px', backgroundColor: '#e3f2fd', color: '#1565c0', padding: '4px 10px', borderRadius: '12px', fontWeight: 'bold' }}>
                        Completed ✓
                      </span>
                    </div>

                    <div style={{ fontSize: '11px', color: '#70665c' }}>
                      Completed on Yesterday 9:00 AM · Dakshina ₹3,200 Settled to Bank.
                    </div>
                  </div>
                )}
              </div>

              {/* Dashed Tip Box */}
              <div style={{ backgroundColor: '#f9f5ee', border: '1.5px dashed #d9ccb9', borderRadius: '20px', padding: '14px 16px', marginTop: '4px', marginBottom: '16px' }}>
                <p style={{ margin: 0, fontSize: '11px', color: '#5d4037', lineHeight: 1.45 }}>
                  💡 <strong>Pandit Tip:</strong> Always confirm Panchang Muhurtham & Dakshina over phone before locking the booking. Finalized list is automatically shared with the devotee PWA.
                </p>
              </div>
            </div>
          )}

          {/* SCREEN 11.8: PUROHIT SWAP HUB CENTER */}
          {purohitSubScreen === 'swap' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', paddingTop: '4px' }}>
              {/* Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h2 style={{ fontSize: '20px', fontFamily: 'Playfair Display, serif', fontWeight: 'bold', color: '#2b1c12', margin: 0 }}>
                    Swap Center
                  </h2>
                  <span style={{ fontSize: '10.5px', color: '#70665c' }}>Peer-to-peer pooja swap & emergency broadcasts</span>
                </div>
                <button onClick={() => setPurohitSubScreen('dashboard')} style={{ border: 'none', background: 'none', fontSize: '18px', cursor: 'pointer', color: '#2b1c12' }}>←</button>
              </div>

              {/* Initiate New Swap Card */}
              <div style={{ backgroundColor: '#faf3e4', border: '1px solid #ebdcd0', borderRadius: '24px', padding: '18px 20px', color: '#2a1a17', boxShadow: '0 4px 12px rgba(42, 26, 23, 0.05)' }}>
                <span style={{ fontSize: '9.5px', color: '#b8894a', fontWeight: 'bold', letterSpacing: '0.8px', display: 'block' }}>REPLACEMENT NETWORK</span>
                <strong style={{ fontSize: '15px', color: '#2a1a17', display: 'block', margin: '4px 0 6px 0' }}>
                  Need a replacement for an upcoming pooja?
                </strong>
                <p style={{ margin: '0 0 12px 0', fontSize: '11px', color: '#70665c', lineHeight: 1.4 }}>
                  Broadcast to nearby verified Purohits 10h+ in advance or send an instant Emergency Broadcast.
                </p>
                <button
                  onClick={() => setPurohitSubScreen('request-swap')}
                  style={{ backgroundColor: '#b8894a', color: '#fffdf8', border: 'none', borderRadius: '18px', padding: '10px 18px', fontSize: '11.5px', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 3px 8px rgba(184,137,74,0.2)' }}
                >
                  + Initiate Swap Broadcast →
                </button>
              </div>

              {/* Active Swaps Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '4px' }}>
                <h3 style={{ fontSize: '16px', fontFamily: 'Playfair Display, serif', fontWeight: 'bold', color: '#2b1c12', margin: 0 }}>
                  Active Swap Requests (2)
                </h3>
              </div>

              {/* Swap Item 1: Emergency Swap */}
              <div style={{ backgroundColor: 'white', border: '1.5px solid #d97706', borderRadius: '22px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px', boxShadow: '0 6px 18px rgba(217, 119, 6, 0.12)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <strong style={{ fontSize: '15px', color: '#2b1c12', display: 'block' }}>Griha Pravesh & Vastu Homa</strong>
                    <span style={{ fontSize: '11px', color: '#70665c' }}>Devotee: <strong>Smt. Meera R.</strong></span>
                  </div>
                  <span style={{ fontSize: '10px', backgroundColor: '#fff3e0', color: '#d97706', padding: '4px 10px', borderRadius: '12px', fontWeight: 'bold' }}>
                    🚨 Emergency
                  </span>
                </div>

                <div style={{ backgroundColor: '#f9f5ee', borderRadius: '14px', padding: '10px 14px', fontSize: '11px', color: '#5d4037', display: 'flex', flexDirection: 'column', gap: '3px' }}>
                  <div>📅 <strong>Today · 12:00 PM</strong> | 📍 HSR Layout (6.4 km)</div>
                  <div>💬 <em>"Family emergency — travelling out of station."</em></div>
                  <div>💰 <strong>Fare offered: ₹3,500</strong></div>
                </div>

                <div style={{ backgroundColor: '#e8f5e9', color: '#2e7d32', padding: '8px 12px', borderRadius: '12px', fontSize: '10.5px', fontWeight: 'bold', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span>✓ Pt. Vaidyanatha Iyer accepted (1.8 km)</span>
                  <span style={{ fontSize: '9px', backgroundColor: '#2e7d32', color: 'white', padding: '2px 6px', borderRadius: '8px' }}>Matched</span>
                </div>

                <div style={{ display: 'flex', gap: '8px', marginTop: '2px' }}>
                  <button
                    onClick={() => setPurohitSubScreen('request-swap')}
                    style={{ flex: 1, padding: '9px', borderRadius: '16px', border: '1px solid #ebdcd0', backgroundColor: 'white', color: '#36211a', fontWeight: 'bold', fontSize: '11px', cursor: 'pointer' }}
                  >
                    Edit Broadcast
                  </button>
                  <button
                    onClick={() => setPurohitSubScreen('devotee-swap-notice')}
                    style={{ flex: 1, padding: '9px', borderRadius: '16px', border: 'none', backgroundColor: '#36211a', color: 'white', fontWeight: 'bold', fontSize: '11px', cursor: 'pointer', boxShadow: '0 3px 8px rgba(54,33,26,0.2)' }}
                  >
                    View Devotee Notice →
                  </button>
                </div>
              </div>

              {/* Swap Item 2: Planned Swap */}
              <div style={{ backgroundColor: 'white', border: '1px solid #e8dad0', borderRadius: '22px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px', boxShadow: '0 4px 14px rgba(54, 33, 26, 0.05)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <strong style={{ fontSize: '15px', color: '#2b1c12', display: 'block' }}>Satyanarayana Pooja</strong>
                    <span style={{ fontSize: '11px', color: '#70665c' }}>Devotee: <strong>Shri Ramesh K.</strong></span>
                  </div>
                  <span style={{ fontSize: '10px', backgroundColor: '#e3f2fd', color: '#1565c0', padding: '4px 10px', borderRadius: '12px', fontWeight: 'bold' }}>
                    Planned (10h+)
                  </span>
                </div>

                <div style={{ backgroundColor: '#f9f5ee', borderRadius: '14px', padding: '10px 14px', fontSize: '11px', color: '#5d4037', display: 'flex', flexDirection: 'column', gap: '3px' }}>
                  <div>📅 <strong>Sat 12 Jul · 8:30 AM</strong> | 📍 Jayanagar (2.1 km)</div>
                  <div>👤 Requested: <strong>Pt. Vaidyanatha Iyer</strong> (94% match)</div>
                  <div>💰 <strong>Fare offered: ₹3,500</strong></div>
                </div>

                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    onClick={() => setPurohitSubScreen('request-swap')}
                    style={{ width: '100%', padding: '9px', borderRadius: '16px', border: '1.5px solid #36211a', backgroundColor: 'white', color: '#36211a', fontWeight: 'bold', fontSize: '11px', cursor: 'pointer' }}
                  >
                    Manage Swap Details →
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* SCREEN 12: SWAP · PLANNED / EMERGENCY */}
          {/* SCREEN: PEER ACCEPTS SWAP — incoming emergency broadcast from another Purohit */}
          {purohitSubScreen === 'incoming-swap' && activeIncomingSwap && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', paddingTop: '4px' }}>
              {/* Header */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <button onClick={() => setPurohitSubScreen('dashboard')} style={{ border: 'none', background: 'none', fontSize: '18px', cursor: 'pointer', color: '#2b1c12' }}>←</button>
                <h2 style={{ fontSize: '20px', fontFamily: 'Playfair Display, serif', fontWeight: 'bold', color: '#2b1c12', margin: 0 }}>
                  Emergency swap
                </h2>
              </div>

              {/* INCOMING EMERGENCY banner with countdown */}
              <div style={{ backgroundColor: '#7a1f1f', borderRadius: '20px', padding: '16px', color: 'white', boxShadow: '0 8px 20px rgba(122,31,31,0.25)' }}>
                <span style={{ fontSize: '9.5px', color: '#ffccbc', fontWeight: 'bold', letterSpacing: '0.8px', display: 'block', marginBottom: '4px' }}>
                  INCOMING EMERGENCY · {formatCountdown(incomingSwapSecondsLeft)}
                </span>
                <strong style={{ fontSize: '16px', display: 'block' }}>
                  Cover a {activeIncomingSwap.ritualCategory} · {activeIncomingSwap.devoteeAddress?.match(/([\d.]+)\s*km/) ? activeIncomingSwap.devoteeAddress : `${activeIncomingSwap.devoteeAddress}`}
                </strong>
              </div>

              {/* Detail Rows */}
              <div style={{ backgroundColor: 'white', border: '1px solid #e8dad0', borderRadius: '20px', padding: '4px 16px', boxShadow: '0 4px 12px rgba(54, 33, 26, 0.04)' }}>
                {[
                  { label: 'RITUAL', value: `${activeIncomingSwap.ritualCategory} · ${activeIncomingSwap.language || 'Kannada'}` },
                  { label: 'WHEN', value: `${activeIncomingSwap.date} · ${activeIncomingSwap.timeSlot}` },
                  { label: 'WHERE', value: activeIncomingSwap.devoteeAddress },
                  { label: 'FARE', value: `₹${activeIncomingSwap.paymentSplit?.purohitDakshina?.toLocaleString() || '—'} (as originally quoted)` },
                  { label: 'REQUESTED BY', value: `${purohits.find(p => p.id === activeIncomingSwap.purohitId)?.name || 'Peer Purohit'} — reason: ${activeIncomingSwap.swapRequest?.reasonCategory || 'Other'}` }
                ].map((row, idx, arr) => (
                  <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', padding: '11px 0', borderBottom: idx < arr.length - 1 ? '1px solid #f5ede5' : 'none' }}>
                    <span style={{ fontSize: '10px', fontWeight: 'bold', color: '#8c7e73', letterSpacing: '0.6px', flexShrink: 0 }}>{row.label}</span>
                    <strong style={{ fontSize: '12.5px', color: '#2b1c12', textAlign: 'right' }}>{row.value}</strong>
                  </div>
                ))}
              </div>

              {/* Devotee Card */}
              <div style={{ backgroundColor: 'white', border: '1px solid #e8dad0', borderRadius: '20px', padding: '14px 16px', boxShadow: '0 4px 12px rgba(54, 33, 26, 0.04)' }}>
                <span style={{ fontSize: '9.5px', fontWeight: 'bold', color: '#8c7e73', letterSpacing: '0.8px', display: 'block', marginBottom: '10px' }}>DEVOTEE</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#f2ebe1', flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <strong style={{ fontSize: '13.5px', color: '#2b1c12', display: 'block' }}>{activeIncomingSwap.devoteeName}</strong>
                    <span style={{ fontSize: '10.5px', color: '#8c7e73' }}>
                      {activeIncomingSwap.verifiedDevotee ? 'Verified' : 'Unverified'} · previously booked {activeIncomingSwap.previouslyBooked || 0} time{activeIncomingSwap.previouslyBooked === 1 ? '' : 's'}
                    </span>
                  </div>
                  {activeIncomingSwap.escrowPaid && (
                    <span style={{ fontSize: '10px', backgroundColor: '#e8f5e9', color: '#2e7d32', padding: '4px 10px', borderRadius: '10px', fontWeight: 'bold' }}>Paid</span>
                  )}
                </div>
              </div>

              {/* Decline / Accept */}
              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  onClick={() => { setDeclinedSwapIds(prev => [...prev, activeIncomingSwap.id]); setPurohitSubScreen('dashboard'); }}
                  style={{ flex: 1, padding: '14px', borderRadius: '24px', border: '1.5px solid #36211a', backgroundColor: 'white', color: '#36211a', fontWeight: 'bold', fontSize: '13px', cursor: 'pointer' }}
                >
                  Decline
                </button>
                <button
                  onClick={() => {
                    acceptEmergencySwap(activeIncomingSwap.id, myProfile.id);
                    alert(`Accepted! Calling ${activeIncomingSwap.devoteeName}...`);
                    setPurohitSubScreen('dashboard');
                  }}
                  style={{ flex: 1.4, padding: '14px', borderRadius: '24px', border: 'none', backgroundColor: '#2e7d32', color: 'white', fontWeight: 'bold', fontSize: '13px', cursor: 'pointer', boxShadow: '0 4px 12px rgba(46,125,50,0.3)' }}
                >
                  Accept & call devotee
                </button>
              </div>
              <span style={{ fontSize: '10px', color: '#8c7e73', textAlign: 'center' }}>
                On accept: your ID + contact auto-share with devotee.
              </span>
            </div>
          )}

          {purohitSubScreen === 'request-swap' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', paddingTop: '4px' }}>
              {/* Header */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <button onClick={() => setPurohitSubScreen('dashboard')} style={{ border: 'none', background: 'none', fontSize: '18px', cursor: 'pointer', color: '#2b1c12' }}>←</button>
                <h2 style={{ fontSize: '20px', fontFamily: 'Playfair Display, serif', fontWeight: 'bold', color: '#2b1c12', margin: 0 }}>
                  Request swap
                </h2>
              </div>

              {/* Segmented Mode Switcher */}
              <div style={{ backgroundColor: '#f5efe6', borderRadius: '24px', padding: '4px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px', boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.06)' }}>
                <button
                  onClick={() => setSwapType('planned')}
                  style={{
                    padding: '10px',
                    borderRadius: '20px',
                    border: 'none',
                    backgroundColor: swapType === 'planned' ? '#36211a' : 'transparent',
                    color: swapType === 'planned' ? 'white' : '#70665c',
                    fontWeight: 'bold',
                    fontSize: '11.5px',
                    cursor: 'pointer',
                    boxShadow: swapType === 'planned' ? '0 2px 6px rgba(54,33,26,0.2)' : 'none'
                  }}
                >
                  Planned (10hr+)
                </button>
                <button
                  onClick={() => setSwapType('emergency')}
                  style={{
                    padding: '10px',
                    borderRadius: '20px',
                    border: 'none',
                    backgroundColor: swapType === 'emergency' ? '#36211a' : 'transparent',
                    color: swapType === 'emergency' ? 'white' : '#70665c',
                    fontWeight: 'bold',
                    fontSize: '11.5px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '4px',
                    boxShadow: swapType === 'emergency' ? '0 2px 6px rgba(54,33,26,0.2)' : 'none'
                  }}
                >
                  🚨 Emergency
                </button>
              </div>

              {swapType === 'emergency' ? (
                <>
                  {/* EMERGENCY SWAP Banner */}
                  <div style={{ backgroundColor: '#7a1f1f', borderRadius: '20px', padding: '14px 16px', display: 'flex', gap: '12px', alignItems: 'center', boxShadow: '0 8px 20px rgba(122,31,31,0.25)' }}>
                    <span style={{ fontSize: '22px' }}>🚨</span>
                    <div>
                      <span style={{ fontSize: '9.5px', color: '#ffccbc', fontWeight: 'bold', letterSpacing: '0.8px', display: 'block' }}>EMERGENCY SWAP</span>
                      <strong style={{ fontSize: '14px', color: 'white', display: 'block', marginTop: '2px' }}>Broadcast to nearby purohits</strong>
                      <span style={{ fontSize: '10.5px', color: '#ffe0d6', display: 'block', marginTop: '2px' }}>
                        Slot in a few hours · direct swap window closed. Reason required.
                      </span>
                    </div>
                  </div>

                  {/* BOOKING TO REASSIGN */}
                  <div style={{ backgroundColor: 'white', border: '1px solid #e8dad0', borderRadius: '20px', padding: '14px 16px', boxShadow: '0 4px 12px rgba(54, 33, 26, 0.04)' }}>
                    <span style={{ fontSize: '9.5px', fontWeight: 'bold', color: '#8c7e73', letterSpacing: '0.8px', display: 'block', marginBottom: '4px' }}>
                      BOOKING TO REASSIGN
                    </span>
                    <strong style={{ fontSize: '13.5px', color: '#2b1c12', display: 'block' }}>{activeBooking?.ritualCategory || 'Ritual'} · {activeBooking?.devoteeAddress?.split(',')[0] || 'Nearby'}</strong>
                    <span style={{ fontSize: '11px', color: '#70665c' }}>{activeBooking?.date || 'Today'} · {activeBooking?.timeSlot || '—'} · ₹{activeBooking?.paymentSplit?.purohitDakshina || myProfile.basePrice}</span>
                  </div>

                  {/* REASON (shared with peers) — category pills + free text */}
                  <div style={{ backgroundColor: 'white', border: '1px solid #e8dad0', borderRadius: '20px', padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: '10px', boxShadow: '0 4px 12px rgba(54, 33, 26, 0.04)' }}>
                    <span style={{ fontSize: '9.5px', fontWeight: 'bold', color: '#8c7e73', letterSpacing: '0.8px' }}>
                      REASON (SHARED WITH PEERS)
                    </span>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                      {['Medical', 'Family emergency', 'Travel delay', 'Other ritual'].map(cat => (
                        <button
                          key={cat}
                          onClick={() => setEmergencyReasonCategory(cat)}
                          style={{
                            padding: '9px 10px',
                            borderRadius: '12px',
                            border: emergencyReasonCategory === cat ? '1.5px solid #c62828' : '1px solid #e8dad0',
                            backgroundColor: emergencyReasonCategory === cat ? '#fdecea' : 'white',
                            color: emergencyReasonCategory === cat ? '#c62828' : '#5d4037',
                            fontWeight: 'bold',
                            fontSize: '11.5px',
                            cursor: 'pointer'
                          }}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                    <textarea
                      rows={2}
                      value={emergencyReason}
                      onChange={e => setEmergencyReason(e.target.value)}
                      style={{ backgroundColor: '#f9f5ee', border: '1px solid #ebdcd0', borderRadius: '14px', padding: '10px 14px', fontSize: '11.5px', color: '#2b1c12', resize: 'none', outline: 'none', fontFamily: 'inherit' }}
                    />
                  </div>

                  {/* BROADCAST RADIUS */}
                  <div style={{ backgroundColor: 'white', border: '1px solid #e8dad0', borderRadius: '20px', padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: '8px', boxShadow: '0 4px 12px rgba(54, 33, 26, 0.04)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '9.5px', fontWeight: 'bold', color: '#8c7e73', letterSpacing: '0.8px' }}>BROADCAST RADIUS</span>
                      <strong style={{ fontSize: '12px', color: '#2b1c12' }}>8 km · 14 purohits</strong>
                    </div>
                    <div style={{ width: '100%', height: '6px', borderRadius: '3px', background: 'linear-gradient(90deg, #d4af37 0%, #c62828 60%, #e0e0e0 60%, #e0e0e0 100%)' }} />
                    <span style={{ fontSize: '10.5px', color: '#8c7e73' }}>Only rating ≥ 4.5 · same language · available now · fare within ±10%</span>
                  </div>

                  {/* Emergency days used warning */}
                  <div style={{ backgroundColor: '#faf1de', border: '1px solid #edd9ad', borderRadius: '16px', padding: '12px 14px', display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                    <span style={{ fontSize: '14px' }}>⚠️</span>
                    <p style={{ margin: 0, fontSize: '11px', color: '#5d4037', lineHeight: 1.5 }}>
                      Emergency days used this month: <strong>{myProfile.emergencyDaysUsed || 0} / 3</strong>. Misuse impacts your rating & discoverability.
                    </p>
                  </div>

                  {/* Action Button */}
                  <button
                    onClick={() => {
                      if ((myProfile.emergencyDaysUsed || 0) >= 3) {
                        alert('You have used all 3 emergency broadcasts allowed this month. Please contact Admin support for further assistance.');
                        return;
                      }
                      if (activeBooking) {
                        requestEmergencySwap(activeBooking.id, emergencyReason, myProfile.id, emergencyReasonCategory);
                      }
                      setSwapBroadcastSent(true);
                      setPurohitSubScreen('devotee-swap-notice');
                    }}
                    style={{
                      width: '100%',
                      padding: '14px 20px',
                      borderRadius: '24px',
                      backgroundColor: '#c62828',
                      color: 'white',
                      border: 'none',
                      fontWeight: 'bold',
                      fontSize: '13.5px',
                      cursor: 'pointer',
                      boxShadow: '0 4px 12px rgba(198, 40, 40, 0.3)',
                      marginBottom: '16px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '6px'
                    }}
                  >
                    🚨 Broadcast to 14 nearby purohits
                  </button>
                </>
              ) : (
                <>
                  {/* Booking Context Card */}
                  <div style={{ backgroundColor: 'white', border: '1px solid #e8dad0', borderRadius: '20px', padding: '14px 16px', boxShadow: '0 4px 12px rgba(54, 33, 26, 0.04)' }}>
                    <span style={{ fontSize: '9.5px', fontWeight: 'bold', color: '#8c7e73', letterSpacing: '0.8px', display: 'block', marginBottom: '2px' }}>
                      Booking
                    </span>
                    <strong style={{ fontSize: '13px', color: '#2b1c12' }}>{activeBooking?.ritualCategory || 'Ritual'} · {activeBooking?.date || 'Today'} {activeBooking?.timeSlot || ''}</strong>
                  </div>

                  {/* REASON Input Box */}
                  <div style={{ backgroundColor: 'white', border: '1px solid #e8dad0', borderRadius: '20px', padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: '8px', boxShadow: '0 4px 12px rgba(54, 33, 26, 0.04)' }}>
                    <span style={{ fontSize: '9.5px', fontWeight: 'bold', color: '#8c7e73', letterSpacing: '0.8px' }}>
                      REASON (VISIBLE TO DEVOTEE)
                    </span>
                    <textarea
                      rows={2}
                      value={emergencyReason}
                      onChange={e => setEmergencyReason(e.target.value)}
                      style={{ backgroundColor: '#f9f5ee', border: '1px solid #ebdcd0', borderRadius: '14px', padding: '10px 14px', fontSize: '11.5px', color: '#2b1c12', resize: 'none', outline: 'none', fontFamily: 'inherit' }}
                    />
                  </div>

                  {/* Dashed Callout Box */}
                  <div style={{ backgroundColor: '#f9f5ee', border: '1.5px dashed #d9ccb9', borderRadius: '20px', padding: '14px 16px' }}>
                    <p style={{ margin: 0, fontSize: '11px', color: '#5d4037', lineHeight: 1.45 }}>
                      The replacement will call the devotee directly. Final confirmed list & purohit ID are re-shared automatically.
                    </p>
                  </div>

                  {/* Action Button */}
                  <button
                    onClick={() => {
                      if (activeBooking) {
                        requestEmergencySwap(activeBooking.id, emergencyReason, myProfile.id, 'Planned handoff');
                      }
                      setSwapBroadcastSent(true);
                      setPurohitSubScreen('devotee-swap-notice');
                    }}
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
                      boxShadow: '0 4px 12px rgba(54, 33, 26, 0.25)',
                      marginBottom: '16px'
                    }}
                  >
                    View Devotee Swap Notice →
                  </button>
                </>
              )}
            </div>
          )}

          {/* SCREEN 13: DEVOTEE SWAP NOTICE */}
          {purohitSubScreen === 'devotee-swap-notice' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', paddingTop: '4px' }}>
              {/* Header */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <button onClick={() => setPurohitSubScreen('request-swap')} style={{ border: 'none', background: 'none', fontSize: '18px', cursor: 'pointer', color: '#2b1c12' }}>←</button>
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
                    fontSize: '13.3px',
                    cursor: 'pointer'
                  }}
                >
                  Reject swap
                </button>
                <button
                  onClick={() => { alert('Replacement accepted!'); setPurohitSubScreen('dashboard'); }}
                  style={{
                    flex: 1,
                    padding: '14px',
                    borderRadius: '24px',
                    backgroundColor: '#36211a',
                    color: 'white',
                    border: 'none',
                    fontWeight: 'bold',
                    fontSize: '13.3px',
                    cursor: 'pointer',
                    boxShadow: '0 4px 12px rgba(54, 33, 26, 0.25)'
                  }}
                >
                  Accept replacement
                </button>
              </div>
            </div>
          )}

          {/* SCREEN 22: ONBOARDING · 6 STEPS */}
          {purohitSubScreen === 'onboarding' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', paddingTop: '4px' }}>
              {/* Header */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <button onClick={() => setPurohitSubScreen('profile')} style={{ border: 'none', background: 'none', fontSize: '18px', cursor: 'pointer', color: '#2b1c12' }}>←</button>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '32px', height: '32px', borderRadius: '50%', border: '1px solid #d4af37', backgroundColor: '#5d4037', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ fontSize: '14px' }}>🕉️</span>
                  </div>
                  <div>
                    <span style={{ fontSize: '9.5px', color: '#b8894a', fontWeight: 'bold', letterSpacing: '0.8px', display: 'block' }}>BECOME A PUROHIT PARTNER</span>
                    <h2 style={{ fontSize: '18px', fontFamily: 'Playfair Display, serif', fontWeight: 'bold', color: '#2b1c12', margin: 0 }}>
                      6-step verification
                    </h2>
                  </div>
                </div>
              </div>

              {/* Progress Bar */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <div style={{ width: '100%', height: '6px', borderRadius: '3px', backgroundColor: '#ebdcd0', overflow: 'hidden' }}>
                  <div style={{ width: '50%', height: '100%', backgroundColor: '#b8894a', borderRadius: '3px' }} />
                </div>
                <span style={{ fontSize: '10.5px', color: '#70665c' }}>
                  3 of 6 complete · profile hidden until admin approval
                </span>
              </div>

              {/* 6 Step Cards */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {[
                  { title: 'Identity & KYC', sub: 'Aadhaar · PAN · selfie', done: true },
                  { title: 'Credentials', sub: 'Veda pathashala · guru lineage', done: true },
                  { title: 'Expertise', sub: 'Rituals · languages · region', done: true },
                  { title: 'Media', sub: 'Portrait · past pooja photos', done: false },
                  { title: 'Bank & UPI', sub: 'For payouts & dakshina', done: false },
                  { title: 'Availability', sub: 'Weekly calendar · travel radius', done: false }
                ].map((st, idx) => (
                  <div
                    key={idx}
                    onClick={() => alert(`Opening step: ${st.title}`)}
                    style={{
                      backgroundColor: 'white',
                      border: '1px solid #ebdcd0',
                      borderRadius: '22px',
                      padding: '14px 18px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      cursor: 'pointer',
                      boxShadow: '0 2px 8px rgba(54, 33, 26, 0.03)'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{
                        width: '28px', height: '28px', borderRadius: '50%',
                        backgroundColor: st.done ? '#0d5c3a' : 'transparent',
                        border: st.done ? 'none' : '1.5px solid #a09488',
                        color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '13px', fontWeight: 'bold'
                      }}>
                        {st.done ? '✓' : ''}
                      </div>
                      <div>
                        <strong style={{ fontSize: '13.5px', color: '#2b1c12', display: 'block' }}>{st.title}</strong>
                        <span style={{ fontSize: '10.5px', color: '#70665c' }}>{st.sub}</span>
                      </div>
                    </div>
                    <span style={{ fontSize: '14px', color: '#a09488' }}>›</span>
                  </div>
                ))}
              </div>

              {/* AUTO-GENERATED PUBLIC PROFILE Callout */}
              <div style={{ backgroundColor: '#3e2119', borderRadius: '24px', padding: '18px 20px', color: 'white', boxShadow: '0 6px 18px rgba(62,33,25,0.25)', marginBottom: '16px' }}>
                <span style={{ fontSize: '9.5px', color: '#ffd54f', fontWeight: 'bold', letterSpacing: '0.8px', display: 'block', marginBottom: '6px' }}>
                  AUTO-GENERATED PUBLIC PROFILE
                </span>
                <p style={{ margin: 0, fontSize: '11.5px', color: '#f3e6d8', lineHeight: 1.5 }}>
                  Once approved, your profile is published with bio, credentials, past poojas, ratings & calendar — LinkedIn-style, editable anytime.
                </p>
              </div>
            </div>
          )}

          {/* SCREEN 23: EARNINGS DASHBOARD */}
          {purohitSubScreen === 'earnings' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', paddingTop: '4px' }}>
              {/* Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2 style={{ fontSize: '22px', fontFamily: 'Playfair Display, serif', fontWeight: 'bold', color: '#2b1c12', margin: 0 }}>
                  Earnings Dashboard
                </h2>
                <button onClick={() => setPurohitSubScreen('dashboard')} style={{ border: 'none', background: 'none', fontSize: '18px', cursor: 'pointer', color: '#2b1c12' }}>←</button>
              </div>

              {/* Emerald Green Monthly Card */}
              <div style={{ background: 'linear-gradient(135deg, #0d5c3a 0%, #08472d 100%)', borderRadius: '24px', padding: '20px 22px', color: 'white', display: 'flex', flexDirection: 'column', gap: '4px', boxShadow: '0 8px 24px rgba(13,92,58,0.25)' }}>
                <span style={{ fontSize: '10px', color: '#a3e0c4', fontWeight: 'bold', letterSpacing: '1px' }}>THIS MONTH · DEC 2026</span>
                <h1 style={{ fontSize: '32px', fontFamily: 'Playfair Display, serif', margin: '2px 0', color: 'white', fontWeight: 'bold' }}>
                  ₹ 84,500
                </h1>
                <span style={{ fontSize: '11px', color: '#c2f0dc' }}>
                  ↑ 22% vs Nov · Next payout Fri (₹18,200)
                </span>
              </div>

              {/* 3 Metric Cards */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
                {[
                  { label: 'Poojas', val: '24' },
                  { label: 'Rating', val: '4.9' },
                  { label: 'Repeat', val: '38%' }
                ].map((st, i) => (
                  <div key={i} style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '20px', padding: '14px 8px', textAlign: 'center', boxShadow: '0 3px 10px rgba(54, 33, 26, 0.04)' }}>
                    <span style={{ fontSize: '10px', color: '#8c7e73', display: 'block', marginBottom: '2px' }}>{st.label}</span>
                    <strong style={{ fontSize: '20px', color: '#2b1c12', fontFamily: 'Playfair Display, serif' }}>{st.val}</strong>
                  </div>
                ))}
              </div>

              {/* EARNINGS TREND Chart */}
              <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '24px', padding: '16px', boxShadow: '0 4px 14px rgba(54, 33, 26, 0.04)' }}>
                <span style={{ fontSize: '9.5px', color: '#8c7e73', fontWeight: 'bold', letterSpacing: '0.8px', display: 'block', marginBottom: '14px' }}>
                  EARNINGS TREND
                </span>
                <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', height: '90px', padding: '0 6px' }}>
                  {[35, 45, 40, 50, 60, 52, 68, 62, 75, 82, 90, 85].map((h, idx) => (
                    <div
                      key={idx}
                      style={{
                        width: '6.5%',
                        height: `${h}%`,
                        background: 'linear-gradient(180deg, #b8894a 0%, #4a2d1e 100%)',
                        borderRadius: '4px 4px 0 0'
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* RECENT PAYOUTS Table */}
              <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '24px', padding: '16px', boxShadow: '0 4px 14px rgba(54, 33, 26, 0.04)', marginBottom: '16px' }}>
                <span style={{ fontSize: '9.5px', color: '#8c7e73', fontWeight: 'bold', letterSpacing: '0.8px', display: 'block', marginBottom: '10px' }}>
                  RECENT PAYOUTS
                </span>
                {[
                  { date: 'Fri 06 Dec', amount: '₹22,400', mode: 'UPI' },
                  { date: 'Fri 29 Nov', amount: '₹19,800', mode: 'UPI' },
                  { date: 'Fri 22 Nov', amount: '₹17,200', mode: 'Bank' }
                ].map((row, idx, arr) => (
                  <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: idx < arr.length - 1 ? '1px solid #f5ede5' : 'none' }}>
                    <span style={{ fontSize: '11.5px', color: '#70665c' }}>{row.date}</span>
                    <strong style={{ fontSize: '13px', color: '#2b1c12' }}>{row.amount}</strong>
                    <span style={{ fontSize: '9.5px', backgroundColor: '#f5efe6', color: '#70665c', padding: '3px 8px', borderRadius: '8px', fontWeight: 'bold' }}>
                      {row.mode}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SCREEN 11.9: PUROHIT "YOU" PROFILE & ACCOUNT MODULE */}
          {purohitSubScreen === 'profile' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', paddingTop: '4px' }}>
              {/* Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2 style={{ fontSize: '22px', fontFamily: 'Playfair Display, serif', fontWeight: 'bold', color: '#2b1c12', margin: 0 }}>
                  Pandit Profile
                </h2>
                <button onClick={() => setPurohitSubScreen('dashboard')} style={{ border: 'none', background: 'none', fontSize: '20px', cursor: 'pointer', color: '#2b1c12' }}>←</button>
              </div>

              {/* Profile Hero Card Matching Mockup Image */}
              <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '24px', padding: '20px 18px', display: 'flex', flexDirection: 'column', gap: '14px', boxShadow: '0 6px 18px rgba(54, 33, 26, 0.05)' }}>

                {/* Top Row: Golden Initials Avatar + Info + Badges */}
                <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                  {/* Golden Yellow Circle Avatar with Initials PA */}
                  <div style={{ width: '64px', height: '64px', borderRadius: '50%', backgroundColor: '#f5b000', border: '2px solid #2b1c12', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: '0 2px 8px rgba(245, 176, 0, 0.3)' }}>
                    <span style={{ fontSize: '22px', fontWeight: 'bold', color: '#2b1c12', fontFamily: 'Playfair Display, serif' }}>PA</span>
                  </div>

                  {/* Name, Title, Location */}
                  <div style={{ flex: 1 }}>
                    <h3 style={{ fontSize: '19px', fontFamily: 'Playfair Display, serif', fontWeight: 'bold', color: '#2b1c12', margin: '0 0 2px 0', lineHeight: 1.2 }}>
                      {profileData.name}
                    </h3>
                    <span style={{ fontSize: '11.5px', color: '#70665c', display: 'block' }}>
                      {profileData.title} · PUR-1092
                    </span>
                    <span style={{ fontSize: '11px', color: '#70665c', display: 'block', marginTop: '2px' }}>
                      📍 {profileData.location} · {profileData.expYears} yrs exp
                    </span>
                  </div>

                  {/* Right Badges: Stacked KYC pill + Edit Button */}
                  <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                    <div style={{ backgroundColor: '#e8f5e9', padding: '4px 10px', borderRadius: '14px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                      <span style={{ fontSize: '10px', fontWeight: 'bold', color: '#2e7d32', lineHeight: 1 }}>KYC</span>
                      <span style={{ fontSize: '10px', fontWeight: 'bold', color: '#2e7d32', lineHeight: 1 }}>✓</span>
                    </div>

                    <button
                      onClick={() => setEditProfileModalOpen(true)}
                      style={{
                        backgroundColor: 'white',
                        border: '1.5px solid #2b1c12',
                        borderRadius: '20px',
                        padding: '6px 12px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        cursor: 'pointer',
                        fontWeight: 'bold',
                        fontSize: '12px',
                        color: '#2b1c12'
                      }}
                    >
                      <span>✏️</span>
                      <span>Edit</span>
                    </button>
                  </div>
                </div>

                {/* Quote / Bio Container */}
                <div style={{ backgroundColor: '#f9f4ee', borderRadius: '18px', padding: '14px 16px' }}>
                  <p style={{ margin: 0, fontSize: '11.5px', color: '#5d4037', fontStyle: 'italic', lineHeight: 1.45 }}>
                    "{profileData.bio}"
                  </p>
                </div>

                {/* Divider & Language Badges */}
                <div style={{ borderTop: '1px solid #f2ebe1', paddingTop: '12px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {profileData.languages.split(',').map(lang => (
                    <span key={lang.trim()} style={{ fontSize: '11px', backgroundColor: '#f5efe6', color: '#2b1c12', padding: '6px 14px', borderRadius: '14px', fontWeight: 'bold' }}>
                      {lang.trim()}
                    </span>
                  ))}
                </div>
              </div>

              {/* 3 Metric Cards */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
                {[
                  { label: 'Poojas Done', val: '1,240', action: null },
                  { label: 'Rating', val: '4.9 ★', action: null },
                  { label: 'Earnings (Mo)', val: '₹84.5k', action: () => setPurohitSubScreen('earnings') }
                ].map((st, i) => (
                  <div key={i} onClick={st.action} style={{ background: 'linear-gradient(180deg, #ffffff 0%, #faf6f0 100%)', border: '1px solid #e8dad0', borderRadius: '18px', padding: '12px 6px', textAlign: 'center', boxShadow: '0 3px 10px rgba(54, 33, 26, 0.04)', cursor: st.action ? 'pointer' : 'default' }}>
                    <strong style={{ fontSize: '14px', color: '#2b1c12', display: 'block' }}>{st.val}</strong>
                    <span style={{ fontSize: '9.5px', color: '#8c7e73', marginTop: '2px', display: 'block' }}>{st.label}</span>
                  </div>
                ))}
              </div>

              {/* Account Settings List */}
              <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '24px', overflow: 'hidden', display: 'flex', flexDirection: 'column', boxShadow: '0 4px 14px rgba(54, 33, 26, 0.04)' }}>
                {[
                  { title: 'Edit Personal Details', desc: 'Name, bio, languages & location', icon: '👤', action: () => setEditProfileModalOpen(true) },
                  { title: 'Availability Status', desc: purohitActive ? 'Online & Available for bookings' : 'Offline', icon: '🟢', toggle: true },
                  { title: '6-Step KYC Verification', desc: 'Identity, credentials & expertise', icon: '🛡️', action: () => setPurohitSubScreen('onboarding') },
                  { title: 'Earnings & Settlements', desc: 'Monthly ₹84,500 · Next payout Fri', icon: '💰', action: () => setPurohitSubScreen('earnings') },
                  { title: 'Bank Account Payouts', desc: 'HDFC Bank ****4910', icon: '🏦', action: () => alert('Bank Account Payout Details Locked & Verified ✓') },
                  { title: 'Help & Admin Support', desc: 'Call 24/7 Gurupadakam helpline', icon: '📞', action: () => alert('Calling Gurupadakam Support: +91 80000 10808') }
                ].map((item, idx) => (
                  <div key={idx} onClick={item.action} style={{ padding: '14px 16px', borderBottom: idx < 5 ? '1px solid #f5efe6' : 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: item.action ? 'pointer' : 'default' }}>
                    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                      <span style={{ fontSize: '18px' }}>{item.icon}</span>
                      <div>
                        <strong style={{ fontSize: '13px', color: '#2b1c12', display: 'block' }}>{item.title}</strong>
                        <span style={{ fontSize: '10.5px', color: '#70665c' }}>{item.desc}</span>
                      </div>
                    </div>
                    {item.toggle ? (
                      <input type="checkbox" checked={purohitActive} onChange={() => setPurohitActive(!purohitActive)} style={{ width: '18px', height: '18px', cursor: 'pointer' }} />
                    ) : (
                      <span style={{ fontSize: '14px', color: '#a09488' }}>›</span>
                    )}
                  </div>
                ))}
              </div>

              {/* Logout Button */}
              <button
                onClick={logoutUser}
                style={{ width: '100%', padding: '14px', borderRadius: '24px', backgroundColor: 'white', color: '#36211a', border: '1.5px solid #36211a', fontWeight: 'bold', fontSize: '13px', cursor: 'pointer', marginBottom: '16px' }}
              >
                Logout 🚪
              </button>
            </div>
          )}
        </div>

        {/* Bottom Navigation matching mockup */}
        <div style={{ backgroundColor: 'white', borderTop: '1px solid #ebdcd0', padding: '8px 0 12px 0', display: 'flex', justifyContent: 'space-around', alignItems: 'center', position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 10 }}>
          {[
            { id: 'today', label: 'TODAY', icon: '🔴', sub: 'dashboard' },
            { id: 'bookings', label: 'BOOKINGS', icon: '⭕', sub: 'bookings' },
            { id: 'swap', label: 'SWAP', icon: '◆', sub: 'swap' },
            { id: 'golive', label: 'GO LIVE', icon: '🔴', action: 'live' },
            { id: 'you', label: 'YOU', icon: '⭕', sub: 'profile' }
          ].map(tab => {
            const isActive =
              tab.sub === 'dashboard' ? ['dashboard', 'incoming-swap'].includes(purohitSubScreen) :
                tab.sub === 'bookings' ? purohitSubScreen === 'bookings' :
                  tab.sub === 'swap' ? ['swap', 'request-swap', 'devotee-swap-notice'].includes(purohitSubScreen) :
                    tab.id === 'golive' ? (purohitSubScreen === 'golive' || videoLiveOpen) :
                      tab.sub === 'profile' ? purohitSubScreen === 'profile' : false;
            return (
              <div
                key={tab.id}
                onClick={() => {
                  if (tab.id === 'golive') { setVideoCallSeconds(0); setPurohitSubScreen('golive'); }
                  else if (tab.sub) setPurohitSubScreen(tab.sub);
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
      {/* Tablet reuses the full desktop layout (it's built responsively) instead of the
          separate bare-bones renderTablet() stub, which was missing sections and looked
          unfinished. Dispatching here (not as an early return) ensures the modals below
          — profile edit, swap, and notifications — still render on desktop/tablet too. */}
      {(isDesktop || isTablet) ? renderDesktop() : renderMobile()}

      {/* Go Live — full-viewport online pooja video-host room, shared by mobile & web */}
      {videoLiveOpen && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 3000,
          background: 'radial-gradient(circle at 50% 30%, #241209 0%, #0a0402 75%)',
          color: 'white', display: 'flex', flexDirection: 'column', overflow: 'hidden'
        }}>
          {/* Top bar: LIVE badge + running timer, HD/Encrypted */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '18px 24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(211,47,47,0.92)', padding: '5px 12px', borderRadius: '20px' }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'white' }} />
              <span style={{ fontSize: '11px', fontWeight: 'bold', letterSpacing: '0.4px' }}>YOU'RE LIVE · {formatCallTime(videoCallSeconds)}</span>
            </div>
            <span style={{ fontSize: '10.5px', color: 'rgba(255,255,255,0.65)', fontWeight: 600 }}>HD · Encrypted</span>
          </div>

          {/* Main video canvas */}
          <div style={{ flex: 1, position: 'relative', minWidth: 0, minHeight: 0 }}>
            {/* Self-view thumbnail (Purohit is host, so "You" shows Pandit) */}
            <div style={{ position: 'absolute', top: '10px', right: '24px', width: '76px', height: '100px', borderRadius: '14px', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: '6px' }}>
              <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.85)', fontWeight: 600, background: 'rgba(0,0,0,0.45)', padding: '2px 7px', borderRadius: '6px' }}>You (Host)</span>
            </div>

            {/* Devotee attendee count */}
            <div style={{ position: 'absolute', top: '10px', left: '24px', background: 'rgba(255,255,255,0.1)', padding: '6px 12px', borderRadius: '14px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ fontSize: '13px' }}>👥</span>
              <span style={{ fontSize: '11px', fontWeight: 'bold' }}>3 devotees watching</span>
            </div>

            {/* Sankalpam ticker */}
            <div style={{ position: 'absolute', left: '24px', right: '24px', bottom: '20px', maxWidth: '520px' }}>
              <span style={{ fontSize: '10px', color: '#ffb300', fontWeight: 'bold', letterSpacing: '0.6px', display: 'block', marginBottom: '5px' }}>
                SANKALPAM · NOW RECITING
              </span>
              <p style={{ margin: 0, fontSize: '14px', color: '#f3e6d8', fontStyle: 'italic', lineHeight: 1.5 }}>
                "Śrī govinda govinda... asmin vartamāne vyāvahārike..."
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '10px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '17px' }}>🪔</span>
                <span style={{ fontSize: '17px' }}>🌸</span>
                <span style={{ fontSize: '17px' }}>🪔</span>
                <strong style={{ fontSize: '11.5px', color: 'white' }}>{myProfile.name} · {activeBooking?.ritualCategory || 'Online Pooja'}</strong>
              </div>
            </div>
          </div>

          {/* Bottom control bar */}
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '14px', padding: '16px 16px 28px 16px' }}>
            <button onClick={() => setVideoMicMuted(m => !m)} style={{ width: '46px', height: '46px', borderRadius: '50%', border: 'none', background: videoMicMuted ? 'rgba(211,47,47,0.85)' : 'rgba(255,255,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
              <Mic size={18} color="white" />
            </button>
            <button onClick={() => alert('Sankalpam ticker updated for all devotees.')} style={{ width: '46px', height: '46px', borderRadius: '50%', border: 'none', background: 'rgba(255,255,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: '18px' }}>
              📜
            </button>
            <button onClick={() => alert('Opening devotee chat...')} style={{ width: '46px', height: '46px', borderRadius: '50%', border: 'none', background: 'rgba(255,255,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
              <MessageSquare size={18} color="white" />
            </button>
            <button onClick={() => alert('Screen share started for devotees.')} style={{ width: '46px', height: '46px', borderRadius: '50%', border: 'none', background: 'rgba(255,255,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: '18px' }}>
              🖥
            </button>
            <button onClick={() => { if (confirm('End the live session for all devotees?')) setVideoLiveOpen(false); }} style={{ width: '46px', height: '46px', borderRadius: '50%', border: 'none', background: '#d32f2f', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
              <X size={19} />
            </button>
          </div>
        </div>
      )}

      {/* Edit Pandit Profile Modal */}
      {editProfileModalOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.6)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
          <div style={{ backgroundColor: 'white', borderRadius: '24px', padding: '24px', width: '100%', maxWidth: '440px', border: '1px solid #ebdcd0', display: 'flex', flexDirection: 'column', gap: '14px', maxHeight: '90vh', overflowY: 'auto' }} className="custom-scroll">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #f5efe6', paddingBottom: '10px' }}>
              <h3 style={{ fontSize: '18px', fontFamily: 'Playfair Display, serif', fontWeight: 'bold', margin: 0, color: '#2b1c12' }}>Edit Pandit Profile</h3>
              <button onClick={() => setEditProfileModalOpen(false)} style={{ border: 'none', background: 'none', fontSize: '22px', fontWeight: 'bold', cursor: 'pointer', color: '#70665c' }}>×</button>
            </div>

            <div>
              <label style={{ fontSize: '10.5px', fontWeight: 'bold', color: '#70665c', letterSpacing: '0.5px' }}>FULL NAME</label>
              <input
                type="text"
                value={profileData.name}
                onChange={e => setProfileData({ ...profileData, name: e.target.value })}
                style={{ width: '100%', padding: '10px 12px', borderRadius: '12px', border: '1px solid #ebdcd0', fontSize: '12.5px', marginTop: '4px', boxSizing: 'border-box' }}
              />
            </div>

            <div>
              <label style={{ fontSize: '10.5px', fontWeight: 'bold', color: '#70665c', letterSpacing: '0.5px' }}>TITLE / DESIGNATION</label>
              <input
                type="text"
                value={profileData.title}
                onChange={e => setProfileData({ ...profileData, title: e.target.value })}
                style={{ width: '100%', padding: '10px 12px', borderRadius: '12px', border: '1px solid #ebdcd0', fontSize: '12.5px', marginTop: '4px', boxSizing: 'border-box' }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <div>
                <label style={{ fontSize: '10.5px', fontWeight: 'bold', color: '#70665c', letterSpacing: '0.5px' }}>EXPERIENCE (YRS)</label>
                <input
                  type="text"
                  value={profileData.expYears}
                  onChange={e => setProfileData({ ...profileData, expYears: e.target.value })}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '12px', border: '1px solid #ebdcd0', fontSize: '12.5px', marginTop: '4px', boxSizing: 'border-box' }}
                />
              </div>
              <div>
                <label style={{ fontSize: '10.5px', fontWeight: 'bold', color: '#70665c', letterSpacing: '0.5px' }}>LOCATION</label>
                <input
                  type="text"
                  value={profileData.location}
                  onChange={e => setProfileData({ ...profileData, location: e.target.value })}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '12px', border: '1px solid #ebdcd0', fontSize: '12.5px', marginTop: '4px', boxSizing: 'border-box' }}
                />
              </div>
            </div>

            <div>
              <label style={{ fontSize: '10.5px', fontWeight: 'bold', color: '#70665c', letterSpacing: '0.5px' }}>LANGUAGES SPOKEN (COMMA SEPARATED)</label>
              <input
                type="text"
                value={profileData.languages}
                onChange={e => setProfileData({ ...profileData, languages: e.target.value })}
                style={{ width: '100%', padding: '10px 12px', borderRadius: '12px', border: '1px solid #ebdcd0', fontSize: '12.5px', marginTop: '4px', boxSizing: 'border-box' }}
              />
            </div>

            <div>
              <label style={{ fontSize: '10.5px', fontWeight: 'bold', color: '#70665c', letterSpacing: '0.5px' }}>BIO / ABOUT</label>
              <textarea
                rows={3}
                value={profileData.bio}
                onChange={e => setProfileData({ ...profileData, bio: e.target.value })}
                style={{ width: '100%', padding: '10px 12px', borderRadius: '12px', border: '1px solid #ebdcd0', fontSize: '12px', marginTop: '4px', boxSizing: 'border-box', fontFamily: 'inherit' }}
              />
            </div>

            <div style={{ display: 'flex', gap: '10px', marginTop: '6px' }}>
              <button
                type="button"
                onClick={() => setEditProfileModalOpen(false)}
                style={{ flex: 1, padding: '12px', borderRadius: '20px', border: '1.5px solid #36211a', backgroundColor: 'white', color: '#36211a', fontWeight: 'bold', fontSize: '12.5px', cursor: 'pointer' }}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  alert('Profile details updated successfully!');
                  setEditProfileModalOpen(false);
                }}
                style={{ flex: 1, padding: '12px', borderRadius: '20px', border: 'none', backgroundColor: '#36211a', color: 'white', fontWeight: 'bold', fontSize: '12.5px', cursor: 'pointer', boxShadow: '0 4px 12px rgba(54, 33, 26, 0.25)' }}
              >
                Save Changes ✓
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Notifications Modal */}
      {notificationsModalOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }} onClick={() => setNotificationsModalOpen(false)}>
          <div className="animate-slide-up" onClick={e => e.stopPropagation()} style={{ backgroundColor: 'white', borderRadius: '20px', width: '100%', maxWidth: '400px', maxHeight: '70vh', border: '1px solid #ebdcd0', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 20px', borderBottom: '1px solid #ebdcd0' }}>
              <strong style={{ fontSize: '14px' }}>Notifications</strong>
              <button type="button" onClick={() => setNotificationsModalOpen(false)} style={{ border: 'none', background: 'none', fontSize: '20px', fontWeight: 'bold', cursor: 'pointer', color: '#70665c' }}>×</button>
            </div>
            <div style={{ overflowY: 'auto', padding: '10px' }}>
              {notifications.filter(n => n.targetRole === 'purohit').length === 0 ? (
                <div style={{ textAlign: 'center', color: '#9a8a7a', fontSize: '12px', padding: '30px 16px' }}>No notifications yet.</div>
              ) : (
                notifications.filter(n => n.targetRole === 'purohit').map(n => (
                  <div
                    key={n.id}
                    onClick={() => setNotifications(prev => prev.map(x => x.id === n.id ? { ...x, read: true } : x))}
                    style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', padding: '12px 10px', borderRadius: '10px', backgroundColor: n.read ? 'transparent' : '#fff8f0', cursor: 'pointer' }}
                  >
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: n.read ? '#ebdcd0' : '#ff6f00', marginTop: '5px', flexShrink: 0 }} />
                    <span style={{ fontSize: '12.5px', color: '#2b1c12', lineHeight: 1.5 }}>{n.message}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
