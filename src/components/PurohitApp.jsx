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

  // MOBILE LAYOUT
  const renderMobile = () => {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%', position: 'relative' }}>
        {/* Header */}
        <div style={{ backgroundColor: 'white', padding: '12px 16px 8px 16px', borderBottom: '1px solid #ebdcd0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '20px' }}>🔱</span>
            <span style={{ fontSize: '13px', fontWeight: 'bold', color: '#ff6f00' }}>Pandit App</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '10px', color: purohitActive ? '#2e7d32' : '#70665c', fontWeight: 'bold' }}>{purohitActive ? 'ACTIVE' : 'INACTIVE'}</span>
            <button 
              onClick={() => setPurohitActive(!purohitActive)}
              style={{
                width: '34px',
                height: '20px',
                borderRadius: '10px',
                border: 'none',
                backgroundColor: purohitActive ? '#4caf50' : '#bdbdbd',
                position: 'relative',
                cursor: 'pointer',
                padding: 0
              }}
            >
              <div style={{
                width: '14px',
                height: '14px',
                borderRadius: '50%',
                backgroundColor: 'white',
                position: 'absolute',
                top: '3px',
                left: purohitActive ? '17px' : '3px',
                transition: 'left 0.2s'
              }}></div>
            </button>
          </div>
        </div>

        {/* Content with Horizontal Slide Transition */}
        <div style={{ flex: 1, overflow: 'hidden', position: 'relative', display: 'flex', flexDirection: 'column' }}>
          <div style={{
            display: 'flex',
            width: '200%',
            transform: `translateX(-${activeTab === 'home' ? 0 : 50}%)`,
            transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
            height: 'calc(100% - 10px)'
          }}>
            {/* Slide 0: Home */}
            <div style={{ width: '50%', height: '100%', overflowY: 'auto', padding: '12px', boxSizing: 'border-box' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {/* Profile Card */}
                <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '12px', padding: '12px' }}>
                  <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <img src={myProfile.avatar} alt="" style={{ width: '44px', height: '44px', borderRadius: '50%' }} />
                    <div>
                      <h3 style={{ fontSize: '13px', margin: 0 }}>{myProfile.name}</h3>
                      <span style={{ fontSize: '10px', color: '#70665c' }}>rating: ★{myProfile.rating} • Rig Veda · 22 yrs exp</span>
                    </div>
                  </div>
                </div>

                {/* Earnings Card */}
                <div style={{ background: '#241811', color: '#F3E6D8', borderRadius: '12px', padding: '12px' }}>
                  <span style={{ fontSize: '8px', color: '#D8A657', fontWeight: 'bold' }}>EARNINGS LOG</span>
                  <div style={{ display: 'flex', justify: 'space-between', marginTop: '4px' }}>
                    <span style={{ fontSize: '16px', fontWeight: 'bold' }}>₹18,500</span>
                    <span style={{ fontSize: '10px', color: '#81c784' }}>Settled to Bank</span>
                  </div>
                  <div style={{ fontSize: '9px', color: '#B79A81', marginTop: '4px' }}>Commission: 10% Platform split (₹1,850)</div>
                </div>

                {/* Active Rituals with Swap */}
                <div>
                  <h4 style={{ fontSize: '11px', fontWeight: 'bold', color: '#ff6f00', textTransform: 'uppercase', marginBottom: '6px' }}>Active Rituals</h4>
                  {activeRituals.length === 0 ? (
                    <div style={{ color: '#70665c', fontSize: '11px', padding: '10px', textAlign: 'center' }}>No active bookings.</div>
                  ) : (
                    activeRituals.map(b => (
                      <div key={b.id} style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '12px', borderRadius: '12px', marginBottom: '8px' }}>
                        <div style={{ display: 'flex', justify: 'space-between', alignItems: 'center' }}>
                          <strong style={{ fontSize: '12px' }}>{b.devoteeName}</strong>
                          <span style={{ fontSize: '9px', background: '#e8f5e9', color: '#2e7d32', padding: '2px 6px', borderRadius: '8px' }}>{b.status}</span>
                        </div>
                        <span style={{ fontSize: '11px', display: 'block', marginTop: '2px' }}>{b.ritualCategory} ({b.date})</span>
                        
                        <div style={{ display: 'flex', gap: '6px', marginTop: '10px', borderTop: '1px solid #eee', paddingTop: '8px' }}>
                          <button onClick={() => alert(`Opening navigation to devotee address: ${b.location}...`)} className="btn-secondary" style={{ padding: '6px', fontSize: '10px', flex: 1 }}>Navigate 📍</button>
                          <button 
                            onClick={() => { setSelectedSwapBookingId(b.id); setSwapModalOpen(true); }}
                            className="btn-primary" 
                            style={{ padding: '6px', fontSize: '10px', flex: 1, background: 'linear-gradient(135deg,#e65100,#bf360c)' }}
                          >
                            Initiate Swap 🔄
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>

            {/* Slide 1: Requests Inbox */}
            <div style={{ width: '50%', height: '100%', overflowY: 'auto', padding: '12px', boxSizing: 'border-box' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <h3 style={{ fontSize: '13px', fontWeight: 'bold' }}>Booking Requests</h3>
                {pendingConsultations.map(b => (
                  <div key={b.id} style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '12px', borderRadius: '12px' }}>
                    <strong style={{ fontSize: '12px' }}>{b.devoteeName}</strong>
                    <span style={{ display: 'block', fontSize: '11px', margin: '4px 0' }}>{b.ritualCategory}</span>
                    
                    {editingBookingId === b.id ? (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', borderTop: '1px solid #eee', paddingTop: '8px' }}>
                        <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                          <span>Dakshina:</span>
                          <input 
                            type="number" 
                            value={agreedPriceInput}
                            onChange={e => setAgreedPriceInput(e.target.value)}
                            style={{ width: '80px', padding: '4px', border: '1px solid #ebdcd0', borderRadius: '4px' }}
                          />
                        </div>
                        <button 
                          onClick={() => { handleConfirmPrice(b.id); setEditingBookingId(null); }}
                          className="btn-primary"
                          style={{ padding: '6px', fontSize: '11px' }}
                        >
                          Confirm Price & Accept
                        </button>
                      </div>
                    ) : (
                      <div style={{ display: 'flex', gap: '6px', marginTop: '6px' }}>
                        <button onClick={() => alert(`Calling devotee ${b.devoteePhone}...`)} className="btn-secondary" style={{ padding: '6px', fontSize: '10px', flex: 1 }}>Call</button>
                        <button onClick={() => { setEditingBookingId(b.id); markBookingUnderReview(b.id); }} className="btn-primary" style={{ padding: '6px', fontSize: '10px', flex: 1 }}>Accept & Price</button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Swap Modal */}
        {swapModalOpen && selectedSwapBookingId && (
          <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.6)', zIndex: 3000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
            <div style={{ backgroundColor: 'white', borderRadius: '16px', padding: '20px', width: '100%', maxWidth: '380px', border: '1px solid #ebdcd0' }}>
              <h3 style={{ fontSize: '14px', fontWeight: 'bold', margin: '0 0 12px 0' }}>Request Pandit Swap</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <label style={{ fontSize: '11px', fontWeight: 'bold', color: '#70665c' }}>Swap Type</label>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <button onClick={() => setSwapType('planned')} style={{ flex: 1, padding: '8px', border: '1px solid #ebdcd0', borderRadius: '8px', backgroundColor: swapType === 'planned' ? '#ff6f00' : 'white', color: swapType === 'planned' ? 'white' : '#1e140f', fontSize: '11px', fontWeight: 'bold' }}>Planned Swap</button>
                  <button onClick={() => setSwapType('emergency')} style={{ flex: 1, padding: '8px', border: '1px solid #ebdcd0', borderRadius: '8px', backgroundColor: swapType === 'emergency' ? '#ff6f00' : 'white', color: swapType === 'emergency' ? 'white' : '#1e140f', fontSize: '11px', fontWeight: 'bold' }}>Emergency Broadcast</button>
                </div>
                {swapType === 'planned' ? (
                  <div>
                    <label style={{ fontSize: '11px', fontWeight: 'bold', color: '#70665c' }}>Select Target Pandit</label>
                    <select value={swapTargetPurohitId} onChange={e => setSwapTargetPurohitId(e.target.value)} style={{ width: '100%', padding: '8px', borderRadius: '8px', border: '1px solid #ebdcd0', fontSize: '12px', marginTop: '4px' }}>
                      <option value="pur-2">Pt. Vaidyanatha Iyer (94% match)</option>
                      <option value="pur-3">Pt. Krishnamurthy (89% match)</option>
                    </select>
                  </div>
                ) : (
                  <div>
                    <label style={{ fontSize: '11px', fontWeight: 'bold', color: '#70665c' }}>Broadcast Reason</label>
                    <input type="text" value={emergencyReason} onChange={e => setEmergencyReason(e.target.value)} style={{ width: '100%', padding: '8px', borderRadius: '8px', border: '1px solid #ebdcd0', fontSize: '12px', marginTop: '4px' }} />
                  </div>
                )}
                <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
                  <button onClick={() => setSwapModalOpen(false)} style={{ flex: 1, padding: '10px', background: '#eee', border: 'none', borderRadius: '8px', fontSize: '11px' }}>Cancel</button>
                  <button onClick={() => {
                    if (swapType === 'planned') {
                      alert('Planned swap request sent to Pt. Vaidyanatha Iyer. Awaiting Devotee approval.');
                    } else {
                      requestEmergencySwap(selectedSwapBookingId, emergencyReason);
                      alert('Emergency broadcast sent to all nearby verified purohits.');
                    }
                    setSwapModalOpen(false);
                  }} className="btn-primary" style={{ flex: 1, padding: '10px', fontSize: '11px' }}>Send Request</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Bottom Navigation */}
        <div className="bottom-nav">
          {[
            { id: 'home', label: 'Home', icon: '🏡' },
            { id: 'requests', label: 'Inbox', icon: '📥' }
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

  if (isDesktop) return renderDesktop();
  if (isTablet) return renderTablet();
  return renderMobile();
}
