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
      </div>      {/* MAIN SCREEN DISPLAY */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '16px', paddingBottom: '76px' }}>
        
        {/* 7-STEP REGISTRATION WIZARD */}
        {myProfile.kycStatus === 'Unsubmitted' && (
          <div className="animate-slide-up" style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '20px', borderRadius: '24px', boxShadow: 'var(--shadow-sm)' }}>
            
            {/* Wizard Header / Progress Indicator */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontSize: '11px', fontWeight: 'bold', color: '#ff6f00', textTransform: 'uppercase', letterSpacing: '0.8px' }}>Pandit Registration</span>
              <span style={{ fontSize: '12px', fontWeight: 'bold', color: '#70665c' }}>Step {regStep} of 7</span>
            </div>
            
            {/* Visual Progress Bar */}
            <div style={{ width: '100%', height: '4px', backgroundColor: '#f2e8df', borderRadius: '2px', marginBottom: '24px', overflow: 'hidden' }}>
              <div style={{ width: `${(regStep / 7) * 100}%`, height: '100%', backgroundColor: '#ff6f00', transition: 'width 0.3s ease' }}></div>
            </div>

            {/* STEP 1: Personal Details */}
            {regStep === 1 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <h3 style={{ fontSize: '15px', color: '#2b2620', fontWeight: 'bold', margin: '0 0 4px 0', textAlign: 'left' }}>1. Personal Details</h3>
                <div style={{ textAlign: 'left' }}>
                  <label style={{ display: 'block', fontSize: '11px', fontWeight: 'bold', color: '#70665c', marginBottom: '4px' }}>FULL NAME</label>
                  <input type="text" className="search-input" style={{ width: '100%', border: '1px solid #ebdcd0', padding: '10px', borderRadius: '10px' }} value={regForm.fullName} onChange={e => setRegForm({...regForm, fullName: e.target.value})} />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', textAlign: 'left' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '11px', fontWeight: 'bold', color: '#70665c', marginBottom: '4px' }}>DATE OF BIRTH</label>
                    <input type="date" className="search-input" style={{ width: '100%', border: '1px solid #ebdcd0', padding: '10px', borderRadius: '10px' }} value={regForm.dob} onChange={e => setRegForm({...regForm, dob: e.target.value})} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '11px', fontWeight: 'bold', color: '#70665c', marginBottom: '4px' }}>GENDER</label>
                    <select className="search-input" style={{ width: '100%', border: '1px solid #ebdcd0', padding: '10px', borderRadius: '10px', height: '42px', backgroundColor: 'white' }} value={regForm.gender} onChange={e => setRegForm({...regForm, gender: e.target.value})}>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>
                <div style={{ textAlign: 'left' }}>
                  <label style={{ display: 'block', fontSize: '11px', fontWeight: 'bold', color: '#70665c', marginBottom: '4px' }}>MOBILE NUMBER</label>
                  <input type="text" className="search-input" style={{ width: '100%', border: '1px solid #ebdcd0', padding: '10px', borderRadius: '10px' }} value={regForm.mobile} onChange={e => setRegForm({...regForm, mobile: e.target.value})} />
                </div>
                <div style={{ textAlign: 'left' }}>
                  <label style={{ display: 'block', fontSize: '11px', fontWeight: 'bold', color: '#70665c', marginBottom: '4px' }}>EMAIL ADDRESS</label>
                  <input type="email" className="search-input" style={{ width: '100%', border: '1px solid #ebdcd0', padding: '10px', borderRadius: '10px' }} value={regForm.email} onChange={e => setRegForm({...regForm, email: e.target.value})} />
                </div>
                <div style={{ textAlign: 'left' }}>
                  <label style={{ display: 'block', fontSize: '11px', fontWeight: 'bold', color: '#70665c', marginBottom: '4px' }}>RESIDENTIAL ADDRESS</label>
                  <input type="text" className="search-input" style={{ width: '100%', border: '1px solid #ebdcd0', padding: '10px', borderRadius: '10px' }} value={regForm.address} onChange={e => setRegForm({...regForm, address: e.target.value})} />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', textAlign: 'left' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '11px', fontWeight: 'bold', color: '#70665c', marginBottom: '4px' }}>NATIVE PLACE</label>
                    <input type="text" className="search-input" style={{ width: '100%', border: '1px solid #ebdcd0', padding: '10px', borderRadius: '10px' }} value={regForm.nativePlace} onChange={e => setRegForm({...regForm, nativePlace: e.target.value})} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '11px', fontWeight: 'bold', color: '#70665c', marginBottom: '4px' }}>CURRENT CITY</label>
                    <input type="text" className="search-input" style={{ width: '100%', border: '1px solid #ebdcd0', padding: '10px', borderRadius: '10px' }} value={regForm.currentCity} onChange={e => setRegForm({...regForm, currentCity: e.target.value})} />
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
                  <input type="text" className="search-input" style={{ width: '100%', border: '1px solid #ebdcd0', padding: '10px', borderRadius: '10px' }} value={regForm.education} onChange={e => setRegForm({...regForm, education: e.target.value})} placeholder="e.g. Sama Veda Gurukulam, Gokarna" />
                </div>
                <div style={{ textAlign: 'left' }}>
                  <label style={{ display: 'block', fontSize: '11px', fontWeight: 'bold', color: '#70665c', marginBottom: '4px' }}>GURU PARAMPARA / TRADITION</label>
                  <input type="text" className="search-input" style={{ width: '100%', border: '1px solid #ebdcd0', padding: '10px', borderRadius: '10px' }} value={regForm.guruParampara} onChange={e => setRegForm({...regForm, guruParampara: e.target.value})} placeholder="e.g. Sringeri Peetham Shishya" />
                </div>
                <div style={{ textAlign: 'left' }}>
                  <label style={{ display: 'block', fontSize: '11px', fontWeight: 'bold', color: '#70665c', marginBottom: '4px' }}>TEMPLE ASSOCIATION (OPTIONAL)</label>
                  <input type="text" className="search-input" style={{ width: '100%', border: '1px solid #ebdcd0', padding: '10px', borderRadius: '10px' }} value={regForm.templeAssociation} onChange={e => setRegForm({...regForm, templeAssociation: e.target.value})} placeholder="e.g. Gavi Gangadhareshwara Temple" />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '10px', textAlign: 'left' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '11px', fontWeight: 'bold', color: '#70665c', marginBottom: '4px' }}>LANGUAGES KNOWN (COMMA SEP)</label>
                    <input type="text" className="search-input" style={{ width: '100%', border: '1px solid #ebdcd0', padding: '10px', borderRadius: '10px' }} value={regForm.languages.join(', ')} onChange={e => setRegForm({...regForm, languages: e.target.value.split(',').map(s => s.trim())})} />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '11px', fontWeight: 'bold', color: '#70665c', marginBottom: '4px' }}>EXPERIENCE (YEARS)</label>
                    <input type="number" className="search-input" style={{ width: '100%', border: '1px solid #ebdcd0', padding: '10px', borderRadius: '10px' }} value={regForm.experience} onChange={e => setRegForm({...regForm, experience: parseInt(e.target.value) || 0})} />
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
                      <label key={item} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '12px', border: '1px solid #ebdcd0', borderRadius: '10px', backgroundColor: isChecked ? '#fff3e0' : 'white', cursor: 'pointer', fontSize: '13px' }}>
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
                  <input type="text" className="search-input" style={{ width: '100%', border: '1px solid #ebdcd0', padding: '10px', borderRadius: '10px' }} value={regForm.aadhaar} onChange={e => setRegForm({...regForm, aadhaar: e.target.value})} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '11px', fontWeight: 'bold', color: '#70665c', marginBottom: '4px' }}>PAN CARD NUMBER</label>
                  <input type="text" className="search-input" style={{ width: '100%', border: '1px solid #ebdcd0', padding: '10px', borderRadius: '10px' }} value={regForm.pan} onChange={e => setRegForm({...regForm, pan: e.target.value})} />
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
                  <input type="text" className="search-input" style={{ width: '100%', border: '1px solid #ebdcd0', padding: '10px', borderRadius: '10px' }} value={regForm.acNum} onChange={e => setRegForm({...regForm, acNum: e.target.value})} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '11px', fontWeight: 'bold', color: '#70665c', marginBottom: '4px' }}>IFSC CODE</label>
                  <input type="text" className="search-input" style={{ width: '100%', border: '1px solid #ebdcd0', padding: '10px', borderRadius: '10px' }} value={regForm.ifsc} onChange={e => setRegForm({...regForm, ifsc: e.target.value})} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '11px', fontWeight: 'bold', color: '#70665c', marginBottom: '4px' }}>UPI ID FOR INSTANT TRANSFERS</label>
                  <input type="text" className="search-input" style={{ width: '100%', border: '1px solid #ebdcd0', padding: '10px', borderRadius: '10px' }} value={regForm.upi} onChange={e => setRegForm({...regForm, upi: e.target.value})} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '11px', fontWeight: 'bold', color: '#70665c', marginBottom: '4px' }}>EMERGENCY CONTACT NUMBER</label>
                  <input type="text" className="search-input" style={{ width: '100%', border: '1px solid #ebdcd0', padding: '10px', borderRadius: '10px' }} value={regForm.emergencyContact} onChange={e => setRegForm({...regForm, emergencyContact: e.target.value})} placeholder="In case of emergency handoffs" />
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
