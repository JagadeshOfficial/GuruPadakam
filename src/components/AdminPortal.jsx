import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  TrendingUp, Users, ShieldAlert, FileText, Settings, 
  DollarSign, Check, X, Megaphone, HelpCircle
} from 'lucide-react';

export default function AdminPortal() {
  const { 
    purohits, bookings, highlights, updateBookingStatus, 
    approveKYCOverride, addCampaignHighlight 
  } = useApp();

  const [activeTab, setActiveTab] = useState('analytics'); // analytics, kyc, bookings, campaigns
  
  // Campaign Creator State
  const [campTitle, setCampTitle] = useState('Lakshmi Pooja Diwali Special');
  const [campDesc, setCampDesc] = useState('Book Pt. Vaidyanatha Iyer for a complete home Diwali deeparadhana + premium silver lamps and flowers.');
  const [campPrice, setCampPrice] = useState('5500');

  // Counts
  const pendingKYC = purohits.filter(p => p.kycStatus === 'Pending');
  const activeEscrows = bookings.filter(b => b.status === 'Advance Paid');
  const completedRituals = bookings.filter(b => b.status === 'Ritual Completed');

  const handleCreateCampaign = (e) => {
    e.preventDefault();
    if (campTitle && campDesc) {
      addCampaignHighlight(campTitle, campDesc, campPrice);
      setCampTitle('');
      setCampDesc('');
      setCampPrice('2999');
      alert('Campaign published successfully! Switch to Devotee view to see it on the home screen.');
    }
  };

  return (
    <div className="admin-view animate-slide-up">
      <h2 style={{ fontSize: '20px', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid #ebdcd0', paddingBottom: '12px' }}>
        <Settings size={22} color="#ff6f00" />
        GuruPadukam Super Admin Command Center
      </h2>

      <div className="admin-grid">
        {/* Sidebar */}
        <div className="admin-sidebar">
          <div className="admin-nav-item heading" style={{ pointerEvents: 'none', fontSize: '11px', color: '#888', textTransform: 'uppercase', letterSpacing: '1px' }}>Dashboard Modules</div>
          
          <div className={`admin-nav-item ${activeTab === 'analytics' ? 'active' : ''}`} onClick={() => setActiveTab('analytics')}>
            <TrendingUp size={16} /> Reports & Analytics
          </div>

          <div className={`admin-nav-item ${activeTab === 'kyc' ? 'active' : ''}`} onClick={() => setActiveTab('kyc')}>
            <Users size={16} /> 
            KYC Approvals 
            {pendingKYC.length > 0 && <span style={{ marginLeft: 'auto', backgroundColor: '#d32f2f', color: 'white', fontSize: '10px', padding: '1px 6px', borderRadius: '10px' }}>{pendingKYC.length}</span>}
          </div>

          <div className={`admin-nav-item ${activeTab === 'bookings' ? 'active' : ''}`} onClick={() => setActiveTab('bookings')}>
            <FileText size={16} /> 
            Escrow & Bookings
            {completedRituals.length > 0 && <span style={{ marginLeft: 'auto', backgroundColor: '#ff6f00', color: 'white', fontSize: '10px', padding: '1px 6px', borderRadius: '10px' }}>{completedRituals.length}</span>}
          </div>

          <div className={`admin-nav-item ${activeTab === 'campaigns' ? 'active' : ''}`} onClick={() => setActiveTab('campaigns')}>
            <Megaphone size={16} /> Campaign Launcher
          </div>
        </div>

        {/* Content Panel */}
        <div className="admin-content" style={{ overflowY: 'auto', maxHeight: '550px', paddingRight: '4px' }}>
          
          {/* ANALYTICS TAB */}
          {activeTab === 'analytics' && (
            <div>
              <h3 style={{ fontSize: '16px', marginBottom: '14px' }}>Platform Reports & Metrics</h3>
              
              <div className="stat-grid">
                <div className="stat-card">
                  <div className="stat-lbl">DAILY ACTIVE USERS (DAU)</div>
                  <div className="stat-val">1,240 <span style={{ fontSize: '12px', color: '#2e7d32' }}>+12%</span></div>
                </div>
                <div className="stat-card">
                  <div className="stat-lbl">TOTAL REVENUE ( dakshina + commission )</div>
                  <div className="stat-val">₹1,48,200</div>
                </div>
                <div className="stat-card">
                  <div className="stat-lbl">ACTIVE ESCROWS HOLDINGS</div>
                  <div className="stat-val">
                    ₹{bookings.filter(b => b.status === 'Advance Paid').reduce((acc, curr) => acc + curr.paymentSplit.total, 0)}
                  </div>
                </div>
              </div>

              <div style={{ backgroundColor: 'white', padding: '16px', borderRadius: '12px', border: '1px solid #ebdcd0', marginBottom: '16px' }}>
                <h4 style={{ fontSize: '13px', color: '#ff6f00', marginBottom: '10px' }}>Popular Ritual Demand Share</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {[
                    { name: 'Satyanarayana Swamy Vratham', pct: 45, color: '#ff6f00' },
                    { name: 'Gruhapravesham & Homams', pct: 35, color: '#d4af37' },
                    { name: 'Daily Pooja & Abhishekams', pct: 20, color: '#8d6e63' }
                  ].map(r => (
                    <div key={r.name} style={{ fontSize: '12px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '3px' }}>
                        <span>{r.name}</span>
                        <strong>{r.pct}%</strong>
                      </div>
                      <div style={{ width: '100%', height: '8px', backgroundColor: '#f0f0f0', borderRadius: '4px', overflow: 'hidden' }}>
                        <div style={{ width: `${r.pct}%`, height: '100%', backgroundColor: r.color }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* KYC QUEUE TAB */}
          {activeTab === 'kyc' && (
            <div>
              <h3 style={{ fontSize: '16px', marginBottom: '12px' }}>Purohit & Vendor KYC Verification Queue</h3>
              {pendingKYC.length === 0 ? (
                <div style={{ padding: '24px', backgroundColor: 'white', borderRadius: '12px', border: '1px solid #ebdcd0', textAlign: 'center', color: '#70665c' }}>
                  ✓ Verification queue is empty. All active providers have been verified.
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {pendingKYC.map(p => (
                    <div key={p.id} style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '16px', borderRadius: '12px' }}>
                      <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '12px' }}>
                        <img src={p.avatar} alt={p.name} style={{ width: '44px', height: '44px', borderRadius: '50%', objectFit: 'cover' }} />
                        <div>
                          <strong style={{ fontSize: '14px' }}>{p.name}</strong>
                          <div style={{ fontSize: '11px', color: '#70665c' }}>Role: Purohit • Experience: {p.experience} yrs</div>
                        </div>
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '11px', backgroundColor: '#fffcf9', padding: '8px', borderRadius: '8px', marginBottom: '12px' }}>
                        <div><strong>Aadhaar Card:</strong> Submitted</div>
                        <div><strong>PAN Card:</strong> BGPKA8821K</div>
                        <div><strong>Bank Verified:</strong> {p.bankVerified ? 'Yes (₹1 Penny Drop Pass)' : 'No'}</div>
                        <div><strong>Guru Parampara:</strong> {p.guruParampara}</div>
                      </div>

                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button 
                          onClick={() => {
                            alert('KYC documents rejected. Purohit has been notified.');
                          }} 
                          style={{ padding: '6px 12px', backgroundColor: '#ffebee', color: '#c62828', border: 'none', borderRadius: '6px', fontWeight: 'bold', fontSize: '11px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}
                        >
                          <X size={12} /> Reject Docs
                        </button>
                        <button 
                          onClick={() => {
                            approveKYCOverride(p.id, 'purohit');
                            alert('Purohit approved! They are now live on the devotee search directory.');
                          }} 
                          style={{ padding: '6px 12px', backgroundColor: '#e8f5e9', color: '#2e7d32', border: 'none', borderRadius: '6px', fontWeight: 'bold', fontSize: '11px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', marginLeft: 'auto' }}
                        >
                          <Check size={12} /> Approve & Activate
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* BOOKINGS & ESCROWS TAB */}
          {activeTab === 'bookings' && (
            <div>
              <h3 style={{ fontSize: '16px', marginBottom: '12px' }}>Escrow Holding Audit & Releases</h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {bookings.map(b => (
                  <div key={b.id} style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '16px', borderRadius: '12px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                      <strong>ID: {b.id}</strong>
                      <span className={`pill ${b.status === 'Advance Paid' ? 'pill-success' : 'pill-primary'}`}>{b.status}</span>
                    </div>

                    <div style={{ fontSize: '12px', marginBottom: '8px' }}>
                      Category: <strong>{b.ritualCategory}</strong> • Devotee: <strong>{b.devoteeName}</strong>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', fontSize: '11px', backgroundColor: '#fcfcfc', padding: '8px', borderRadius: '8px', marginBottom: '12px' }}>
                      <div>Purohit Fee: ₹{b.paymentSplit.purohitDakshina}</div>
                      <div>Materials Cost: ₹{b.paymentSplit.storeMaterials}</div>
                      <div>Platform Commission: ₹{b.paymentSplit.platformFee}</div>
                      <div style={{ fontWeight: 'bold' }}>Grand Total Held: ₹{b.paymentSplit.total}</div>
                    </div>

                    {b.status === 'Ritual Completed' && (
                      <button 
                        onClick={() => {
                          updateBookingStatus(b.id, 'Settlement Released');
                          alert('Escrow manually released! Dakshina settled to Pt. Anantha, materials payment settled to Shri Krishna Samagri.');
                        }}
                        style={{ width: '100%', padding: '8px', backgroundColor: '#ff6f00', color: 'white', border: 'none', borderRadius: '6px', fontSize: '11px', fontWeight: 'bold', cursor: 'pointer' }}
                      >
                        Release Escrow Settlement (Manual Override)
                      </button>
                    )}

                    {b.status === 'Settlement Released' && (
                      <div style={{ color: '#2e7d32', fontSize: '11px', fontWeight: 'bold', textAlign: 'center' }}>
                        ✓ Funds successfully released to Purohit & Vendor bank accounts.
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CAMPAIGNS TAB */}
          {activeTab === 'campaigns' && (
            <div>
              <h3 style={{ fontSize: '16px', marginBottom: '14px' }}>Launch Festival Campaign Highlight</h3>
              
              <form onSubmit={handleCreateCampaign} style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '16px', borderRadius: '12px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '11px', fontWeight: 'bold', color: '#70665c', marginBottom: '4px' }}>CAMPAIGN TITLE</label>
                  <input 
                    type="text" 
                    className="search-input" 
                    style={{ width: '100%', border: '1px solid #ebdcd0', padding: '8px', borderRadius: '8px' }} 
                    value={campTitle}
                    onChange={e => setCampTitle(e.target.value)}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '11px', fontWeight: 'bold', color: '#70665c', marginBottom: '4px' }}>DESCRIPTION</label>
                  <textarea 
                    rows="3" 
                    style={{ width: '100%', border: '1px solid #ebdcd0', padding: '8px', borderRadius: '8px', fontSize: '13px', outline: 'none', resize: 'none' }} 
                    value={campDesc}
                    onChange={e => setCampDesc(e.target.value)}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '11px', fontWeight: 'bold', color: '#70665c', marginBottom: '4px' }}>COMBO ALL-INCLUSIVE PRICE (₹)</label>
                  <input 
                    type="number" 
                    className="search-input" 
                    style={{ width: '100%', border: '1px solid #ebdcd0', padding: '8px', borderRadius: '8px' }} 
                    value={campPrice}
                    onChange={e => setCampPrice(e.target.value)}
                  />
                </div>

                <button type="submit" className="btn-primary" style={{ width: '100%', padding: '10px' }}>
                  Publish Festival Combo Campaign
                </button>
              </form>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
