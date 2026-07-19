import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Calendar as CalendarIcon, Clock, MapPin, Star, User, BookOpen, 
  Phone, ShieldCheck, CreditCard, Sparkles, ListChecks, CheckCircle, 
  ArrowRight, ShieldAlert, Award, Compass, Heart, AlertTriangle, Video,
  MessageSquare, FileText, Send, Check, X, Layout, HelpCircle
} from 'lucide-react';

export default function PurohitApp() {
  const {
    activeRole, setActiveRole, bookings, notifications, setNotifications, isDesktop, isTablet, isMobile, deviceType,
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
  const [emergencyReason, setEmergencyReason] = useState('Feeling unwell, need replacement.');
  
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

  const myProfile = purohits.find(p => p.id === 'pur-1') || purohits[0];
  const myBookings = bookings.filter(b => b.purohitId === myProfile.id);
  const pendingConsultations = myBookings.filter(b => b.status === 'Requested' || b.status === 'Under review');
  const activeRituals = myBookings.filter(b => b.status === 'Confirmed' || b.status === 'In progress');
  
  const activeBooking = bookings.find(b => b.id === selectedBookingId) || myBookings[0] || bookings[0];
  const activeTicket = tickets.find(t => t.id === selectedTicketId) || tickets[0];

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
  const renderDesktop = () => {
    return (
      <div style={{ display: 'flex', minHeight: '85vh', backgroundColor: '#faf6f0', color: '#2b2620', fontFamily: 'var(--font-body)' }}>
        
        {/* Left Navigation Sidebar */}
        <div style={{ width: '260px', backgroundColor: '#1e140f', color: 'white', padding: '24px 16px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
            <span style={{ fontSize: '28px' }}>🔱</span>
            <div>
              <h2 style={{ fontSize: '16px', color: '#ffd54f' }}>Pandit Console</h2>
              <span style={{ fontSize: '9px', color: '#ebdcd0', opacity: 0.7 }}>GuruPadukam Live Console</span>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', flex: 1 }}>
            {[
              { id: 'home', label: '🏠 Dashboard Overview' },
              { id: 'requests', label: '📥 Booking Requests' },
              { id: 'calendar', label: '📅 Schedule & Calendar' },
              { id: 'earnings', label: '💰 Earnings & Settlements' },
              { id: 'support', label: '❓ Support Desk' }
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

          {/* Profile details */}
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              <img src={myProfile.avatar} alt="" style={{ width: '36px', height: '36px', borderRadius: '50%', border: '2px solid #ffb300' }} />
              <div>
                <strong style={{ fontSize: '13px', display: 'block' }}>{myProfile.name}</strong>
                <span style={{ fontSize: '10px', color: '#ffb300', fontWeight: 'bold' }}>★ {myProfile.rating}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Pane */}
        <div style={{ flex: 1, padding: '24px', overflowY: 'auto' }}>
          
          {activeTab === 'home' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {/* Dashboard Stats */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
                <div style={{ backgroundColor: 'white', borderRadius: '16px', border: '1px solid #ebdcd0', padding: '16px' }}>
                  <span style={{ fontSize: '11px', color: '#70665c', fontWeight: 'bold', textTransform: 'uppercase' }}>Current Rating</span>
                  <div style={{ fontSize: '24px', fontWeight: '800', color: '#ff6f00', display: 'flex', alignItems: 'center', gap: '6px', marginTop: '4px' }}>
                    ★ {myProfile.rating}
                  </div>
                </div>
                
                <div style={{ backgroundColor: 'white', borderRadius: '16px', border: '1px solid #ebdcd0', padding: '16px' }}>
                  <span style={{ fontSize: '11px', color: '#70665c', fontWeight: 'bold', textTransform: 'uppercase' }}>Payout Balance</span>
                  <div style={{ fontSize: '24px', fontWeight: '800', color: '#ff6f00', marginTop: '4px' }}>
                    ₹7,000
                  </div>
                </div>

                <div style={{ backgroundColor: 'white', borderRadius: '16px', border: '1px solid #ebdcd0', padding: '16px' }}>
                  <span style={{ fontSize: '11px', color: '#70665c', fontWeight: 'bold', textTransform: 'uppercase' }}>Active Rituals</span>
                  <div style={{ fontSize: '24px', fontWeight: '800', color: '#ff6f00', marginTop: '4px' }}>
                    {activeRituals.length}
                  </div>
                </div>

                <div style={{ backgroundColor: 'white', borderRadius: '16px', border: '1px solid #ebdcd0', padding: '16px' }}>
                  <span style={{ fontSize: '11px', color: '#70665c', fontWeight: 'bold', textTransform: 'uppercase' }}>KYC Onboarding</span>
                  <div style={{ fontSize: '24px', fontWeight: '800', color: '#2e7d32', display: 'flex', alignItems: 'center', gap: '6px', marginTop: '4px' }}>
                    Approved ✓
                  </div>
                </div>
              </div>

              {/* Active Rituals List */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '24px' }}>
                <div style={{ backgroundColor: 'white', borderRadius: '16px', border: '1px solid #ebdcd0', padding: '20px' }}>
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
                              <strong style={{ fontSize: '12px', color: '#b75b00', display: 'block', marginBottom: '4px' }}>⚠️ Request Emergency Swap Replacement</strong>
                              <input 
                                type="text" 
                                value={emergencyReason} 
                                onChange={e => setEmergencyReason(e.target.value)}
                                style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #ffd54f', fontSize: '12px', marginBottom: '8px', outline: 'none' }}
                              />
                              <button 
                                onClick={() => requestEmergencySwap(b.id, emergencyReason, myProfile.id)}
                                style={{ padding: '8px 16px', backgroundColor: '#e65100', color: 'white', border: 'none', borderRadius: '6px', fontSize: '11px', fontWeight: 'bold', cursor: 'pointer' }}
                              >
                                Broadcast Swap Request
                              </button>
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
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div style={{ backgroundColor: 'white', borderRadius: '16px', border: '1px solid #ebdcd0', padding: '16px' }}>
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
            <div style={{ display: 'grid', gridTemplateColumns: '450px 1fr', gap: '24px' }}>
              {/* Left Column: Inbox */}
              <div style={{ backgroundColor: 'white', borderRadius: '16px', border: '1px solid #ebdcd0', padding: '16px' }}>
                <h2 style={{ fontSize: '16px', marginBottom: '12px', fontWeight: 'bold' }}>Puja Requests Inbox</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {pendingConsultations.length === 0 ? (
                    <p style={{ fontSize: '12px', color: '#70665c', textAlign: 'center', padding: '20px' }}>No new booking requests.</p>
                  ) : (
                    pendingConsultations.map(b => (
                      <div 
                        key={b.id} 
                        onClick={() => startEditingConsultation(b)}
                        style={{
                          padding: '12px',
                          borderRadius: '12px',
                          border: editingBookingId === b.id ? '2px solid #ff6f00' : '1px solid #ebdcd0',
                          backgroundColor: editingBookingId === b.id ? '#fff3e0' : '#fcfcfc',
                          cursor: 'pointer'
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontSize: '10px', color: '#9e9e9e' }}>{b.id}</span>
                          <span className={`pill ${b.status === 'Requested' ? 'pill-warning' : 'pill-primary'}`} style={{ fontSize: '9px' }}>{b.status}</span>
                        </div>
                        <strong style={{ fontSize: '13px', display: 'block', margin: '4px 0 2px 0' }}>{b.ritualCategory}</strong>
                        <span style={{ fontSize: '11px', color: '#70665c' }}>Yajamana: {b.devoteeName} • Date: {b.date}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Right Column: price confirmation */}
              <div style={{ backgroundColor: 'white', borderRadius: '16px', border: '1px solid #ebdcd0', padding: '20px' }}>
                {editingBookingId ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div style={{ borderBottom: '1px solid #ebdcd0', paddingBottom: '10px', marginBottom: '10px' }}>
                      <span style={{ fontSize: '11px', color: '#70665c' }}>REQUEST DETAIL</span>
                      <h2 style={{ fontSize: '18px' }}>{activeBooking.ritualCategory}</h2>
                      <span style={{ fontSize: '12px' }}>Devotee: <strong>{activeBooking.devoteeName}</strong> ({activeBooking.devoteePhone})</span>
                    </div>

                    <div>
                      <h4 style={{ fontSize: '12px', fontWeight: 'bold', color: '#ff6f00', marginBottom: '8px' }}>1. Edit Ritual Checklist & Muhurtham</h4>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px', marginBottom: '10px' }}>
                        <input type="text" placeholder="Tithi" style={{ padding: '8px', border: '1px solid #ebdcd0', borderRadius: '6px', fontSize: '12px' }} value={editPanchang.tithi} onChange={e => setEditPanchang({...editPanchang, tithi: e.target.value})} />
                        <input type="text" placeholder="Nakshatra" style={{ padding: '8px', border: '1px solid #ebdcd0', borderRadius: '6px', fontSize: '12px' }} value={editPanchang.nakshatra} onChange={e => setEditPanchang({...editPanchang, nakshatra: e.target.value})} />
                        <input type="text" placeholder="Muhurtham Slot" style={{ padding: '8px', border: '1px solid #ebdcd0', borderRadius: '6px', fontSize: '12px' }} value={editPanchang.auspiciousTime} onChange={e => setEditPanchang({...editPanchang, auspiciousTime: e.target.value})} />
                      </div>
                      
                      <div style={{ display: 'flex', gap: '6px', marginBottom: '8px' }}>
                        <input type="text" placeholder="Add material item..." style={{ flex: 1, padding: '8px', border: '1px solid #ebdcd0', borderRadius: '6px', fontSize: '12px' }} value={newChecklistItem} onChange={e => setNewChecklistItem(e.target.value)} />
                        <button type="button" onClick={addChecklistItem} style={{ padding: '8px 12px', border: 'none', backgroundColor: '#ffd54f', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer', fontSize: '12px' }}>Add</button>
                      </div>

                      <div style={{ border: '1px solid #ebdcd0', borderRadius: '8px', padding: '10px', maxHeight: '120px', overflowY: 'auto' }}>
                        {editChecklist.map((item, idx) => (
                          <div key={idx} style={{ display: 'flex', justify: 'space-between', fontSize: '11px', borderBottom: '1px solid #eee', padding: '4px 0' }}>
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
                ) : (
                  <p style={{ color: '#70665c', textAlign: 'center', padding: '40px' }}>Select a puja request from the inbox to manage details.</p>
                )}
              </div>
            </div>
          )}

          {activeTab === 'calendar' && (
            <div style={{ backgroundColor: 'white', borderRadius: '16px', border: '1px solid #ebdcd0', padding: '20px' }}>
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
            <div style={{ backgroundColor: 'white', borderRadius: '16px', border: '1px solid #ebdcd0', padding: '20px' }}>
              <h2 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '16px' }}>Earnings & Settlements Ledger</h2>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid #ebdcd0', textAlign: 'left' }}>
                    <th style={{ padding: '10px' }}>Booking ID</th>
                    <th style={{ padding: '10px' }}>Ritual Category</th>
                    <th style={{ padding: '10px' }}>Devotee Name</th>
                    <th style={{ padding: '10px' }}>Agreed Dakshina</th>
                    <th style={{ padding: '10px' }}>Settlement Status</th>
                  </tr>
                </thead>
                <tbody>
                  {myBookings.map(b => (
                    <tr key={b.id} style={{ borderBottom: '1px solid #eee' }}>
                      <td style={{ padding: '10px', fontWeight: 'bold' }}>{b.id}</td>
                      <td style={{ padding: '10px' }}>{b.ritualCategory}</td>
                      <td style={{ padding: '10px' }}>{b.devoteeName}</td>
                      <td style={{ padding: '10px', color: '#ff6f00', fontWeight: 'bold' }}>₹{b.paymentSplit.purohitDakshina}</td>
                      <td style={{ padding: '10px' }}>
                        <span className="pill pill-success" style={{ fontSize: '9px' }}>Settled to Bank</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'support' && (
            <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: '24px' }}>
              <div style={{ backgroundColor: 'white', borderRadius: '16px', border: '1px solid #ebdcd0', padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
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

              <div style={{ backgroundColor: 'white', borderRadius: '16px', border: '1px solid #ebdcd0', padding: '20px', minHeight: '350px' }}>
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
              <div style={{ background: 'linear-gradient(135deg, #36211a 0%, #523126 100%)', borderRadius: '24px', padding: '18px 20px', color: 'white', boxShadow: '0 8px 22px rgba(54, 33, 26, 0.25)' }}>
                <span style={{ fontSize: '9.5px', color: '#ffd54f', fontWeight: 'bold', letterSpacing: '0.8px', display: 'block' }}>REPLACEMENT NETWORK</span>
                <strong style={{ fontSize: '15px', color: 'white', display: 'block', margin: '4px 0 6px 0' }}>
                  Need a replacement for an upcoming pooja?
                </strong>
                <p style={{ margin: '0 0 12px 0', fontSize: '11px', color: '#d4c4b5', lineHeight: 1.4 }}>
                  Broadcast to nearby verified Purohits 10h+ in advance or send an instant Emergency Broadcast.
                </p>
                <button 
                  onClick={() => setPurohitSubScreen('request-swap')}
                  style={{ backgroundColor: '#ffd54f', color: '#36211a', border: 'none', borderRadius: '18px', padding: '10px 18px', fontSize: '11.5px', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 3px 8px rgba(0,0,0,0.2)' }}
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
          {purohitSubScreen === 'request-swap' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', paddingTop: '4px' }}>
              {/* Header */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <button onClick={() => setPurohitSubScreen('dashboard')} style={{ border: 'none', background: 'none', fontSize: '18px', cursor: 'pointer', color: '#2b1c12' }}>←</button>
                <h2 style={{ fontSize: '20px', fontFamily: 'Playfair Display, serif', fontWeight: 'bold', color: '#2b1c12', margin: 0 }}>
                  Request swap
                </h2>
              </div>

              {/* Booking Context Card */}
              <div style={{ backgroundColor: 'white', border: '1px solid #e8dad0', borderRadius: '20px', padding: '14px 16px', boxShadow: '0 4px 12px rgba(54, 33, 26, 0.04)' }}>
                <span style={{ fontSize: '9.5px', fontWeight: 'bold', color: '#8c7e73', letterSpacing: '0.8px', display: 'block', marginBottom: '2px' }}>
                  Booking
                </span>
                <strong style={{ fontSize: '13px', color: '#2b1c12' }}>Griha Pravesh · Meera R. · Today 12:00 PM</strong>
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

              {/* REASON Input Box */}
              <div style={{ backgroundColor: 'white', border: '1px solid #e8dad0', borderRadius: '20px', padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: '8px', boxShadow: '0 4px 12px rgba(54, 33, 26, 0.04)' }}>
                <span style={{ fontSize: '9.5px', fontWeight: 'bold', color: '#8c7e73', letterSpacing: '0.8px' }}>
                  REASON (VISIBLE TO DEVOTEE)
                </span>
                <div style={{ backgroundColor: '#f9f5ee', border: '1px solid #ebdcd0', borderRadius: '14px', padding: '10px 14px', fontSize: '11.5px', color: '#2b1c12' }}>
                  Family emergency — travelling out of station.
                </div>
              </div>

              {/* FARE OFFERED TO REPLACEMENT */}
              <div style={{ backgroundColor: 'white', border: '1px solid #e8dad0', borderRadius: '20px', padding: '14px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 4px 12px rgba(54, 33, 26, 0.04)' }}>
                <div>
                  <span style={{ fontSize: '9.5px', fontWeight: 'bold', color: '#8c7e73', letterSpacing: '0.8px', display: 'block' }}>
                    FARE OFFERED TO REPLACEMENT
                  </span>
                  <strong style={{ fontSize: '20px', color: '#2b1c12', marginTop: '2px', display: 'block' }}>₹3,500</strong>
                </div>
                <span style={{ fontSize: '10.5px', backgroundColor: '#f5efe6', color: '#70665c', padding: '4px 10px', borderRadius: '12px', fontWeight: 'bold' }}>
                  Original ₹3,500
                </span>
              </div>

              {/* BROADCAST TO NEARBY PUROHITS List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <span style={{ fontSize: '9.5px', fontWeight: 'bold', color: '#8c7e73', letterSpacing: '0.8px' }}>
                  BROADCAST TO NEARBY PUROHITS
                </span>
                {[
                  { name: 'Pt. Vaidyanatha Iyer', dist: '1.8 km · 4.8★', status: 'accepted', isAccepted: true },
                  { name: 'Pt. Krishnamurthy', dist: '3.4 km · 4.7★', status: 'notified', isAccepted: false },
                  { name: 'Pt. Ravi Bhat', dist: '4.1 km · 4.6★', status: 'notified', isAccepted: false }
                ].map((p, idx) => (
                  <div key={idx} style={{ backgroundColor: 'white', border: '1px solid #e8dad0', borderRadius: '18px', padding: '12px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 3px 8px rgba(54, 33, 26, 0.03)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: '#f2ebe1' }}></div>
                      <div>
                        <strong style={{ fontSize: '12.5px', color: '#2b1c12', display: 'block' }}>{p.name}</strong>
                        <span style={{ fontSize: '10px', color: '#8c7e73' }}>{p.dist}</span>
                      </div>
                    </div>
                    <span style={{ fontSize: '10px', backgroundColor: p.isAccepted ? '#e8f5e9' : '#f5efe6', color: p.isAccepted ? '#2e7d32' : '#8c7e73', padding: '3px 10px', borderRadius: '10px', fontWeight: 'bold' }}>
                      {p.status}
                    </span>
                  </div>
                ))}
              </div>

              {/* Dashed Callout Box */}
              <div style={{ backgroundColor: '#f9f5ee', border: '1.5px dashed #d9ccb9', borderRadius: '20px', padding: '14px 16px' }}>
                <p style={{ margin: 0, fontSize: '11px', color: '#5d4037', lineHeight: 1.45 }}>
                  The replacement will call the devotee directly. Final confirmed list & purohit ID are re-shared automatically.
                </p>
              </div>

              {/* Action Button */}
              <button 
                onClick={() => setPurohitSubScreen('devotee-swap-notice')}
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
        </div>

        {/* Bottom Navigation matching mockup */}
        <div style={{ backgroundColor: 'white', borderTop: '1px solid #ebdcd0', padding: '8px 0 12px 0', display: 'flex', justifyContent: 'space-around', alignItems: 'center', position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 10 }}>
          {[
            { id: 'today', label: 'TODAY', icon: '🔴', sub: 'dashboard' },
            { id: 'bookings', label: 'BOOKINGS', icon: '⭕', sub: 'bookings' },
            { id: 'swap', label: 'SWAP', icon: '◆', sub: 'swap' },
            { id: 'golive', label: 'GO LIVE', icon: '🔴', action: 'live' },
            { id: 'you', label: 'YOU', icon: '⭕', action: 'profile' }
          ].map(tab => {
            const isActive = 
              tab.sub === 'dashboard' ? purohitSubScreen === 'dashboard' :
              tab.sub === 'bookings' ? purohitSubScreen === 'bookings' :
              tab.sub === 'swap' ? ['swap', 'request-swap', 'devotee-swap-notice'].includes(purohitSubScreen) : false;
            return (
              <div 
                key={tab.id} 
                onClick={() => {
                  if (tab.sub) setPurohitSubScreen(tab.sub);
                  else if (tab.action === 'live') alert('Launching Live Video Consultation...');
                  else if (tab.action === 'profile') setProfileModalOpen(true);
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

  if (isDesktop) return renderDesktop();
  if (isTablet) return renderTablet();
  return renderMobile();
}
