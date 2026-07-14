import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  ShieldAlert, Landmark, Sparkles, AlertTriangle, CheckCircle, 
  Clock, MapPin, User, ListPlus, Phone, RefreshCw, Send, Check
} from 'lucide-react';

export default function PurohitApp() {
  const {
    purohits, setPurohits, bookings, updateBookingStatus, 
    updateConsultationDetails, verifyBankPennyDrop, requestEmergencySwap, acceptEmergencySwap
  } = useApp();

  // Find Pt. Anantha (our default logged-in Purohit)
  const myProfile = purohits.find(p => p.id === 'pur-1') || purohits[0];
  const [activeTab, setActiveTab] = useState('bookings'); // bookings, profile, swap
  
  // States for consultation editing
  const [editingBookingId, setEditingBookingId] = useState(null);
  const [editNotes, setEditNotes] = useState('');
  const [editPanchang, setEditPanchang] = useState({ tithi: 'Krishna Amavasya', nakshatra: 'Ardra', auspiciousTime: '09:12 AM - 10:48 AM' });
  const [newChecklistItem, setNewChecklistItem] = useState('');
  const [editChecklist, setEditChecklist] = useState([]);
  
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

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Profile Header */}
      <div style={{ backgroundColor: 'white', padding: '16px', borderBottom: '1px solid #ebdcd0', display: 'flex', gap: '12px', alignItems: 'center' }}>
        <img src={myProfile.avatar} alt={myProfile.name} style={{ width: '48px', height: '48px', borderRadius: '50%', objectFit: 'cover' }} />
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <h2 style={{ fontSize: '16px', margin: 0 }}>{myProfile.name}</h2>
            <span style={{ fontSize: '9px', backgroundColor: '#fff3e0', color: '#ff6f00', padding: '2px 6px', borderRadius: '4px', fontWeight: 'bold' }}>PANDIT MODE</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', marginTop: '2px' }}>
            <span style={{ padding: '2px 6px', backgroundColor: '#e8f5e9', color: '#2e7d32', borderRadius: '4px', fontWeight: 'bold' }}>
              {myProfile.kycStatus === 'Verified' ? 'Verified KYC' : 'Pending Verification'}
            </span>
            <span>•</span>
            <span style={{ color: '#70665c' }}>Rig Veda</span>
          </div>
        </div>
      </div>

      {/* MAIN SCREEN DISPLAY */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '16px', paddingBottom: '76px' }}>
        
        {/* KYC SUBMISSION / PENDING VIEW */}
        {myProfile.kycStatus !== 'Verified' && (
          <div className="animate-slide-up" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ backgroundColor: '#ffe0b2', border: '1px solid #ffe082', padding: '14px', borderRadius: '16px', display: 'flex', gap: '10px', color: '#e65100' }}>
              <AlertTriangle size={20} style={{ flexShrink: 0 }} />
              <div>
                <div style={{ fontSize: '13px', fontWeight: 'bold' }}>Action Required: Complete Registration</div>
                <div style={{ fontSize: '11px', marginTop: '2px' }}>Your profile will remain hidden from devotees until KYC documentation is verified.</div>
              </div>
            </div>

            <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '16px', borderRadius: '16px' }}>
              <h3 style={{ fontSize: '14px', marginBottom: '12px', color: '#ff6f00', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Landmark size={18} /> KYC Onboarding Verification
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '4px', color: '#70665c' }}>AADHAAR CARD</label>
                  <input type="text" className="search-input" style={{ width: '100%', border: '1px solid #ebdcd0', padding: '8px', borderRadius: '8px' }} value={kycForm.aadhaar} onChange={e => setKycForm({...kycForm, aadhaar: e.target.value})} />
                </div>
                <div>
                  <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '4px', color: '#70665c' }}>PAN CARD</label>
                  <input type="text" className="search-input" style={{ width: '100%', border: '1px solid #ebdcd0', padding: '8px', borderRadius: '8px' }} value={kycForm.pan} onChange={e => setKycForm({...kycForm, pan: e.target.value})} />
                </div>
                <div>
                  <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '4px', color: '#70665c' }}>BANK ACCOUNT NUMBER</label>
                  <input type="text" className="search-input" style={{ width: '100%', border: '1px solid #ebdcd0', padding: '8px', borderRadius: '8px' }} value={kycForm.acNum} onChange={e => setKycForm({...kycForm, acNum: e.target.value})} />
                </div>
                <div>
                  <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '4px', color: '#70665c' }}>IFSC CODE</label>
                  <input type="text" className="search-input" style={{ width: '100%', border: '1px solid #ebdcd0', padding: '8px', borderRadius: '8px' }} value={kycForm.ifsc} onChange={e => setKycForm({...kycForm, ifsc: e.target.value})} />
                </div>

                {/* PENNY DROP BUTTON */}
                <div style={{ borderTop: '1px solid #ebdcd0', paddingTop: '12px', marginTop: '8px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                    <div>
                      <span style={{ fontWeight: 'bold', display: 'block' }}>₹1 Verification Penny Drop</span>
                      <span style={{ fontSize: '10px', color: '#70665c' }}>Validate bank details instantly.</span>
                    </div>
                    {myProfile.bankVerified || pennyDropSuccess ? (
                      <span style={{ fontSize: '11px', color: '#2e7d32', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '2px' }}>
                        <CheckCircle size={14} /> Verified
                      </span>
                    ) : (
                      <button 
                        type="button"
                        onClick={handlePennyDrop}
                        disabled={isPennyDropping}
                        className="btn-secondary"
                        style={{ padding: '6px 12px', fontSize: '11px' }}
                      >
                        {isPennyDropping ? 'Processing...' : 'Run Test'}
                      </button>
                    )}
                  </div>
                </div>

                <button 
                  type="button" 
                  onClick={() => {
                    setPurohits(prev => prev.map(p => p.id === myProfile.id ? { ...p, kycStatus: 'Verified' } : p));
                    alert('Documents uploaded. In a real environment, this goes to Admin Review queue. (Simulated Approval)');
                  }} 
                  className="btn-primary" 
                  style={{ width: '100%', marginTop: '12px' }}
                >
                  Submit for Admin Approval
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ACTIVE MAIN VIEWS (If KYC Approved) */}
        {myProfile.kycStatus === 'Verified' && (
          <div className="animate-slide-up">
            
            {/* Tab navigation */}
            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.9fr 0.9fr', gap: '6px', marginBottom: '16px' }}>
              <button 
                onClick={() => setActiveTab('bookings')} 
                style={{ padding: '8px 4px', borderRadius: '8px', border: activeTab === 'bookings' ? '2px solid #ff6f00' : '1px solid #ebdcd0', backgroundColor: activeTab === 'bookings' ? '#fff3e0' : 'white', color: activeTab === 'bookings' ? '#ff6f00' : '#70665c', fontWeight: 'bold', fontSize: '11px', cursor: 'pointer', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}
              >
                Rituals ({pendingConsultations.length + activeRituals.length})
              </button>
              <button 
                onClick={() => setActiveTab('profile')} 
                style={{ padding: '8px 4px', borderRadius: '8px', border: activeTab === 'profile' ? '2px solid #ff6f00' : '1px solid #ebdcd0', backgroundColor: activeTab === 'profile' ? '#fff3e0' : 'white', color: activeTab === 'profile' ? '#ff6f00' : '#70665c', fontWeight: 'bold', fontSize: '11px', cursor: 'pointer', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}
              >
                Status
              </button>
              <button 
                onClick={() => setActiveTab('swap')} 
                style={{ padding: '8px 4px', borderRadius: '8px', border: activeTab === 'swap' ? '2px solid #ff6f00' : '1px solid #ebdcd0', backgroundColor: activeTab === 'swap' ? '#fff3e0' : 'white', color: activeTab === 'swap' ? '#ff6f00' : '#70665c', fontWeight: 'bold', fontSize: '11px', cursor: 'pointer', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}
              >
                Swap Board
              </button>
            </div>

            {/* PROFILE TAB */}
            {activeTab === 'profile' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '16px', borderRadius: '16px' }}>
                  <h3 style={{ fontSize: '14px', marginBottom: '8px' }}>Set Your Availability</h3>
                  <p style={{ fontSize: '11px', color: '#70665c', marginBottom: '14px' }}>Devotees can see your current status in real-time before booking.</p>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {['Available', 'Busy', 'On Ritual', 'Emergency Mode', 'Offline'].map(status => (
                      <button
                        key={status}
                        onClick={() => {
                          setPurohits(prev => prev.map(p => p.id === myProfile.id ? { ...p, availability: status } : p));
                        }}
                        style={{
                          padding: '10px 14px',
                          borderRadius: '8px',
                          border: myProfile.availability === status ? '2px solid #ff6f00' : '1px solid #ebdcd0',
                          backgroundColor: myProfile.availability === status ? '#fff3e0' : 'white',
                          color: myProfile.availability === status ? '#ff6f00' : '#2b2620',
                          fontWeight: 'bold',
                          textAlign: 'left',
                          fontSize: '13px',
                          cursor: 'pointer',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center'
                        }}
                      >
                        {status}
                        {myProfile.availability === status && <span>●</span>}
                      </button>
                    ))}
                  </div>
                </div>

                <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '16px', borderRadius: '16px' }}>
                  <h3 style={{ fontSize: '14px', marginBottom: '10px' }}>Financial Ledger</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', textAlign: 'center' }}>
                    <div style={{ borderRight: '1px solid #ebdcd0' }}>
                      <div style={{ fontSize: '10px', color: '#70665c', fontWeight: 'bold' }}>TODAY'S EARNINGS</div>
                      <div style={{ fontSize: '20px', fontWeight: '800', color: '#2e7d32' }}>₹3,500</div>
                    </div>
                    <div>
                      <div style={{ fontSize: '10px', color: '#70665c', fontWeight: 'bold' }}>ESCROW HELD</div>
                      <div style={{ fontSize: '20px', fontWeight: '800', color: '#ff8f00' }}>
                        ₹{bookings.filter(b => b.purohitId === myProfile.id && b.status === 'Advance Paid').reduce((acc, curr) => acc + curr.paymentSplit.purohitDakshina, 0)}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* RITUALS TAB */}
            {activeTab === 'bookings' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                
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
                              <p style={{ margin: '4px 0 8px 0' }}>You can request a verified replacement pandit to swap this booking instantly.</p>
                              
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
                                Broadcast Swap Request
                              </button>
                            </div>
                          )}

                          {b.swapRequest && b.swapRequest.status === 'pending' && (
                            <div style={{ backgroundColor: '#fff8e1', border: '1px dashed #ffe082', padding: '8px', borderRadius: '8px', fontSize: '10px', color: '#ff8f00', marginBottom: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                              <span>🔄 Swap Request Broadcasted...</span>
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

            {/* EMERGENCY BOARD TAB */}
            {activeTab === 'swap' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <h3 style={{ fontSize: '13px', color: '#ff6f00', textTransform: 'uppercase' }}>Active Replacement Requests</h3>
                
                {bookingsWithSwapRequest.length === 0 ? (
                  <div style={{ textAlign: 'center', padding: '30px', backgroundColor: 'white', borderRadius: '16px', border: '1px solid #ebdcd0', color: '#70665c', fontSize: '12px' }}>
                    No pending emergency replacement requests on the platform right now.
                  </div>
                ) : (
                  bookingsWithSwapRequest.map(b => (
                    <div key={b.id} style={{ backgroundColor: '#fffde7', border: '1px solid #fff59d', padding: '14px', borderRadius: '16px', boxShadow: 'var(--shadow-sm)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                        <span style={{ fontSize: '11px', fontWeight: 'bold', color: '#d32f2f', backgroundColor: '#ffebee', padding: '2px 8px', borderRadius: '4px' }}>EMERGENCY REPLACE</span>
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
                          alert('Swap request accepted. Pt. Vaidyanatha Iyer will take over the booking.');
                        }}
                        className="btn-primary" 
                        style={{ width: '100%', padding: '10px', fontSize: '12px', backgroundColor: '#2e7d32' }}
                      >
                        Accept Swap & Take Over
                      </button>
                    </div>
                  ))
                )}
              </div>
            )}

          </div>
        )}

      </div>
    </div>
  );
}
