import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  TrendingUp, Users, FileText, DollarSign, Check, X, Megaphone,
  Bell, MapPin, ScrollText, LayoutDashboard, Store, ShieldCheck,
  FileEdit, LogOut, AlertTriangle, Clock, ChevronRight, RefreshCw,
  Shield, Search, Plus, Edit2, Trash2, Send, Download, Eye,
  ToggleLeft, UserPlus, Activity, BarChart2, ShieldAlert,
  BookOpen, Wallet, Scale, CalendarCheck, Menu
} from 'lucide-react';

const MOCK_DEVOTEES = [
  { id: 'd1', name: 'Priya Sharma', phone: '9876543210', city: 'Hyderabad', status: 'Active', joined: '2024-01-10' },
  { id: 'd2', name: 'Ravi Verma', phone: '9876500001', city: 'Chennai', status: 'Active', joined: '2024-02-14' },
  { id: 'd3', name: 'Ananya Rao', phone: '9876500002', city: 'Bengaluru', status: 'Suspended', joined: '2024-03-05' },
];
const MOCK_AREA_ADMINS_INIT = [
  { id: 'aa1', name: 'Suresh Nair', email: 'suresh@gurupadukam.com', region: 'Kerala', status: 'Active', lastLogin: '2026-07-14' },
  { id: 'aa2', name: 'Meena Iyer', email: 'meena@gurupadukam.com', region: 'Tamil Nadu', status: 'Active', lastLogin: '2026-07-13' },
  { id: 'aa3', name: 'Kiran Reddy', email: 'kiran@gurupadukam.com', region: 'Telangana', status: 'Inactive', lastLogin: '2026-06-30' },
];
const MOCK_BANNERS = [
  { id: 'b1', title: 'Shravan Maas Special', target: 'All Users', status: 'Live', expires: '2026-08-31' },
  { id: 'b2', title: 'Navaratri Pandit Booking', target: 'Devotees', status: 'Draft', expires: '2026-10-02' },
];
const MOCK_RITUALS = [
  { id: 'r1', category: 'Homam', sub: 'Ganapathi Homam', pandits: 12, active: true },
  { id: 'r2', category: 'Vratham', sub: 'Satyanarayana Vratham', pandits: 18, active: true },
  { id: 'r3', category: 'Abhishekam', sub: 'Rudrabhishekam', pandits: 9, active: true },
  { id: 'r4', category: 'Gruhapravesham', sub: 'Vaasthu Pooja', pandits: 6, active: false },
];
const MOCK_AUDIT = [
  { id: 'al1', admin: 'Super Admin', action: 'KYC Approved', target: 'Pt. Anantha Sharma', time: '2026-07-15 10:32', type: 'kyc' },
  { id: 'al2', admin: 'Meena Iyer', action: 'Store Rejected', target: 'Shri Flowers Co.', time: '2026-07-15 09:11', type: 'kyc' },
  { id: 'al3', admin: 'Super Admin', action: 'Escrow Released', target: 'Booking #BK-2024-001', time: '2026-07-14 18:45', type: 'finance' },
  { id: 'al4', admin: 'Suresh Nair', action: 'Banner Published', target: 'Shravan Maas Special', time: '2026-07-14 14:00', type: 'content' },
  { id: 'al5', admin: 'Super Admin', action: 'Area Admin Invited', target: 'kiran@gurupadukam.com', time: '2026-07-13 11:22', type: 'admin' },
  { id: 'al6', admin: 'Super Admin', action: 'Commission Updated', target: 'Homam Category to 12%', time: '2026-07-12 09:05', type: 'finance' },
];
const MOCK_ALERTS_INIT = [
  { id: 'n1', type: 'fraud', msg: 'Fraud flag: Unusual payout request from Store ID #ST-009 (Rs.38,000 in 2 hrs)', time: '10 min ago', read: false },
  { id: 'n2', type: 'kyc', msg: 'KYC backlog: 5 Pandit applications pending for >48 hrs', time: '2 hrs ago', read: false },
  { id: 'n3', type: 'escrow', msg: 'Escrow anomaly: Booking #BK-2024-003 not settled after ritual completion +72 hrs', time: '5 hrs ago', read: true },
];
const MOCK_DISPUTES = [
  { id: 'ds1', type: 'Devotee', issue: 'Pandit did not arrive on time', booking: '#BK-2024-002', status: 'Open', date: '2026-07-14' },
  { id: 'ds2', type: 'Store', issue: 'Wrong items delivered for Homam', booking: '#BK-2024-001', status: 'Under Review', date: '2026-07-13' },
];
const PANCHANG = [
  { field: 'Tithi', value: 'Saptami' },
  { field: 'Nakshatra', value: 'Rohini' },
  { field: 'Yoga', value: 'Siddha' },
  { field: 'Karana', value: 'Balava' },
  { field: 'Rahu Kalam', value: '07:30 - 09:00' },
  { field: 'Auspicious Timing', value: '10:00 - 12:00 (Abhijit Muhurtam)' },
];

const S = {
  container: { minHeight: '100vh', background: 'radial-gradient(circle at center, #1a0f05 0%, #0a0402 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' },
  loginCard: { width: '100%', maxWidth: '420px', background: 'rgba(30,15,5,0.85)', backdropFilter: 'blur(20px)', border: '1px solid rgba(181,101,29,0.3)', borderRadius: '20px', padding: '40px 36px', boxShadow: '0 20px 60px rgba(0,0,0,0.6)' },
  loginTitle: { fontSize: '22px', fontWeight: 800, color: '#f5e6c8', textAlign: 'center', marginBottom: '6px' },
  loginSub: { fontSize: '12px', color: '#9a7c5c', textAlign: 'center', marginBottom: '28px' },
  inputWrap: { marginBottom: '16px' },
  label: { display: 'block', fontSize: '11px', fontWeight: 700, color: '#b5651d', letterSpacing: '0.8px', textTransform: 'uppercase', marginBottom: '6px' },
  input: { width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(181,101,29,0.3)', borderRadius: '10px', padding: '11px 14px', color: '#f5e6c8', fontSize: '13px', outline: 'none', boxSizing: 'border-box' },
  btnPrimary: { width: '100%', padding: '12px', background: 'linear-gradient(135deg,#b5651d,#8b4513)', color: 'white', border: 'none', borderRadius: '10px', fontWeight: 700, fontSize: '14px', cursor: 'pointer', marginTop: '4px' },
  hint: { fontSize: '11px', color: '#6b5a4a', textAlign: 'center', marginTop: '20px', lineHeight: 1.6 },
  badge: (c, bg, border) => ({ fontSize: '10px', padding: '3px 9px', borderRadius: '20px', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '3px', color: c, background: bg, border: border || 'none' }),
  pill: (color, bg) => ({ fontSize: '10px', padding: '2px 8px', borderRadius: '10px', fontWeight: 600, color, background: bg, whiteSpace: 'nowrap' }),
  card: { background: 'white', border: '1px solid #ebdcd0', borderRadius: '12px', padding: '16px', boxShadow: '0 1px 4px rgba(0,0,0,0.05)' },
  sectionTitle: { fontSize: '15px', fontWeight: 700, color: '#2c1a0e', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' },
  subTabBar: { display: 'flex', gap: '6px', marginBottom: '16px', flexWrap: 'wrap' },
  subTab: (active) => ({ padding: '5px 13px', borderRadius: '20px', fontSize: '11px', fontWeight: 600, cursor: 'pointer', border: active ? 'none' : '1px solid #ebdcd0', background: active ? '#ff6f00' : 'white', color: active ? 'white' : '#555' }),
  table: { width: '100%', borderCollapse: 'collapse', fontSize: '12px' },
  th: { padding: '8px 10px', background: '#fff8f3', color: '#8b4513', fontWeight: 700, fontSize: '10px', textAlign: 'left', textTransform: 'uppercase', letterSpacing: '0.5px', borderBottom: '1px solid #ebdcd0' },
  td: { padding: '8px 10px', borderBottom: '1px solid #f5ede5', color: '#3d2b1f', verticalAlign: 'middle' },
  iconBtn: (color, bg) => ({ padding: '4px 10px', borderRadius: '6px', fontSize: '10px', fontWeight: 600, cursor: 'pointer', border: 'none', background: bg, color, display: 'inline-flex', alignItems: 'center', gap: '3px' }),
  snapshotCard: { background: 'linear-gradient(135deg, rgba(255,111,0,0.12), rgba(181,101,29,0.06))', border: '1px solid rgba(181,101,29,0.2)', borderRadius: '12px', padding: '14px 16px', flex: 1 },
};

export default function AdminPortal() {
  const { 
    purohits, stores, setStores, bookings, highlights, updateBookingStatus, approveKYCOverride, addCampaignHighlight,
    tickets, respondToTicket, closeTicket, isDesktop, isTablet, isMobile
  } = useApp();

  const [adminLoggedIn, setAdminLoggedIn] = useState(false);
  const [loginStep, setLoginStep] = useState('creds');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginOtp, setLoginOtp] = useState('');
  const [loginError, setLoginError] = useState('');
  const [activeTab, setActiveTab] = useState('home');
  const [activeSubTab, setActiveSubTab] = useState('');
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [campTitle, setCampTitle] = useState('Lakshmi Pooja Diwali Special');
  const [campDesc, setCampDesc] = useState('Book Pt. Vaidyanatha Iyer for a complete home Diwali deeparadhana.');
  const [campPrice, setCampPrice] = useState('5500');
  const [inviteName, setInviteName] = useState('');
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRegion, setInviteRegion] = useState('Telangana');
  const [auditFilter, setAuditFilter] = useState('');
  const [broadcastSegment, setBroadcastSegment] = useState('All Pandits');
  const [broadcastMsg, setBroadcastMsg] = useState('');
  const [commissions, setCommissions] = useState({ homam: 12, pooja: 10, vratham: 8, gruhapravesham: 15 });
  const [areaAdmins, setAreaAdmins] = useState(MOCK_AREA_ADMINS_INIT);
  const [localAlerts, setLocalAlerts] = useState(MOCK_ALERTS_INIT);

  const pendingKYC = purohits.filter(p => p.kycStatus === 'Pending');
  const pendingStores = stores ? stores.filter(s => s.kycStatus === 'Pending' || s.kycStatus === 'Pending KYC') : [];
  const totalPendingCount = pendingKYC.length + pendingStores.length;
  const activeEscrows = bookings.filter(b => b.status === 'Advance Paid');
  const completedRituals = bookings.filter(b => b.status === 'Ritual Completed');
  const unreadAlerts = localAlerts.filter(a => !a.read).length;

  const handleCredSubmit = () => {
    if (loginEmail === 'admin@gurupadukam.com' && loginPassword === 'Admin@123') {
      setLoginStep('otp'); setLoginError('');
    } else {
      setLoginError('Invalid email or password. Try the demo credentials below.');
    }
  };
  const handleOtpSubmit = () => {
    if (loginOtp.length === 6) {
      setAdminLoggedIn(true); setLoginError('');
    } else {
      setLoginError('Enter any valid 6-digit code.');
    }
  };
  const handleLogout = () => {
    setAdminLoggedIn(false); setLoginStep('creds'); setLoginEmail(''); setLoginPassword(''); setLoginOtp(''); setActiveTab('home');
  };
  const setTab = (tab) => { setActiveTab(tab); setActiveSubTab(''); };

  if (!adminLoggedIn) {
    return (
      <div style={S.container}>
        <div style={S.loginCard}>
          <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <div style={{ fontSize: '36px', marginBottom: '6px' }}>🛡️</div>
            <div style={S.loginTitle}>GuruPadukam Admin Portal</div>
            <div style={S.loginSub}>Secure access — authorised personnel only</div>
          </div>
          {loginStep === 'creds' ? (
            <div>
              <div style={S.inputWrap}>
                <label style={S.label}>Admin Email</label>
                <input style={S.input} type="email" placeholder="you@gurupadukam.com" value={loginEmail} onChange={e => setLoginEmail(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleCredSubmit()} />
              </div>
              <div style={S.inputWrap}>
                <label style={S.label}>Password</label>
                <input style={S.input} type="password" placeholder="••••••••" value={loginPassword} onChange={e => setLoginPassword(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleCredSubmit()} />
              </div>
              {loginError && <div style={{ color: '#e53935', fontSize: '12px', marginBottom: '10px', padding: '8px 12px', background: '#ffebee', borderRadius: '8px' }}>{loginError}</div>}
              <button style={S.btnPrimary} onClick={handleCredSubmit}>Continue to 2FA</button>
              <div style={{ textAlign: 'center', marginTop: '14px' }}>
                <span style={{ fontSize: '11px', color: '#b5651d', cursor: 'pointer', textDecoration: 'underline' }} onClick={() => alert('A secure password reset email will be sent. 2FA re-verification required on next login.')}>Forgot password?</span>
              </div>
            </div>
          ) : (
            <div>
              <div style={{ textAlign: 'center', marginBottom: '18px', padding: '12px', background: 'rgba(181,101,29,0.1)', borderRadius: '10px' }}>
                <div style={{ fontSize: '28px', marginBottom: '4px' }}>📱</div>
                <div style={{ fontSize: '12px', color: '#c8a87a' }}>Enter the 6-digit code from your authenticator app</div>
              </div>
              <div style={S.inputWrap}>
                <label style={S.label}>2FA Verification Code</label>
                <input style={{ ...S.input, fontSize: '22px', letterSpacing: '10px', textAlign: 'center' }} type="text" maxLength={6} placeholder="------" value={loginOtp} onChange={e => setLoginOtp(e.target.value.replace(/\D/g, ''))} onKeyDown={e => e.key === 'Enter' && handleOtpSubmit()} />
              </div>
              {loginError && <div style={{ color: '#e53935', fontSize: '12px', marginBottom: '10px', padding: '8px 12px', background: '#ffebee', borderRadius: '8px' }}>{loginError}</div>}
              <button style={S.btnPrimary} onClick={handleOtpSubmit}>Verify & Enter</button>
              <div style={{ textAlign: 'center', marginTop: '12px' }}>
                <span style={{ fontSize: '11px', color: '#9a7c5c', cursor: 'pointer' }} onClick={() => setLoginStep('creds')}>Back</span>
              </div>
            </div>
          )}
          <div style={S.hint}>
            <strong style={{ color: '#c8a87a' }}>Demo credentials</strong><br />
            admin@gurupadukam.com / Admin@123<br />
            2FA: any 6-digit code
          </div>
        </div>
      </div>
    );
  }

  const openTickets = tickets ? tickets.filter(t => t.status === 'Open' || t.status === 'In progress') : [];

  const navItems = [
    { key: 'home',        icon: <LayoutDashboard size={14} />, label: 'Home' },
    { key: 'kyc',         icon: <ShieldCheck size={14} />,     label: 'KYC Approvals',    badge: totalPendingCount },
    { key: 'users',       icon: <Users size={14} />,           label: 'User Directory' },
    { key: 'content',     icon: <FileEdit size={14} />,        label: 'Content' },
    { key: 'marketplace', icon: <Store size={14} />,           label: 'Marketplace' },
    { key: 'bookings',    icon: <CalendarCheck size={14} />,   label: 'Bookings',         badge: completedRituals.length },
    { key: 'tickets',     icon: <MessageSquare size={14} />,   label: 'Support Tickets',  badge: openTickets.length },
    { key: 'finance',     icon: <DollarSign size={14} />,      label: 'Finance' },
    { key: 'reports',     icon: <BarChart2 size={14} />,       label: 'Reports' },
    { key: 'areaadmins',  icon: <MapPin size={14} />,          label: 'Area Admins' },
    { key: 'auditlogs',   icon: <ScrollText size={14} />,      label: 'Audit Logs' },
    { key: 'notifications',icon: <Bell size={14} />,           label: 'Notifications',    badge: unreadAlerts },
  ];

  /* ── Tab Panels Content Definition (DRY) ── */
  const tabContent = (
    <>
      {activeTab === 'home' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {/* Snapshot cards */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            {[
              { label: 'pending KYC', value: totalPendingCount, Icon: ShieldCheck, color: '#e65100', bg: '#fff3e0', tab: 'kyc' },
              { label: 'open disputes', value: MOCK_DISPUTES.filter(d => d.status === 'Open').length, Icon: Scale, color: '#c62828', bg: '#ffebee', tab: 'bookings' },
              { label: 'bookings today', value: bookings.length, Icon: CalendarCheck, color: '#1565c0', bg: '#e3f2fd', tab: 'bookings' },
              { label: 'escrow held', value: '₹' + activeEscrows.reduce((a, b) => a + b.paymentSplit.total, 0).toLocaleString(), Icon: Wallet, color: '#2e7d32', bg: '#e8f5e9', tab: 'finance' },
            ].map(s => (
              <div key={s.label} onClick={() => setTab(s.tab)} style={{ ...S.snapshotCard, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', background: '#FFFFFF', border: '1px solid #EDE2CF' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '8px', background: s.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <s.Icon size={18} color={s.color} />
                </div>
                <div>
                  <div style={{ fontSize: '17px', fontWeight: 700, color: '#2A2119', lineHeight: 1 }}>{s.value}</div>
                  <div style={{ fontSize: '10px', color: '#8A7A63', marginTop: '4px' }}>{s.label}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Revenue banner */}
          <div style={{ background: '#241811', borderRadius: '14px', padding: '14px 16px', color: '#F3E6D8', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: '10.5px', color: '#D8A657', fontWeight: 700, letterSpacing: '.3px' }}>PLATFORM REVENUE — JULY</div>
              <div style={{ fontSize: '20px', fontWeight: 700, marginTop: '4px' }}>₹1,48,200</div>
              <div style={{ fontSize: '10.5px', color: '#B79A81', marginTop: '2px' }}>commission earned ₹18,240</div>
            </div>
            <button onClick={() => setTab('reports')} style={{ padding: '7px 12px', background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.25)', borderRadius: '8px', color: 'white', fontSize: '11px', fontWeight: 600, cursor: 'pointer' }}>View Reports</button>
          </div>

          {/* Needs Attention — actionable shortcuts */}
          <div>
            <div style={{ fontWeight: 700, fontSize: '13px', color: '#2A2119', marginBottom: '8px' }}>Needs attention</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {[
                { Icon: ShieldCheck, label: `${totalPendingCount} KYC submission waiting`, count: totalPendingCount, tab: 'kyc', urgent: totalPendingCount > 0 },
                { Icon: Scale, label: `${MOCK_DISPUTES.filter(d=>d.status==='Open').length} dispute needs review`, count: MOCK_DISPUTES.filter(d=>d.status==='Open').length, tab: 'bookings', urgent: true },
              ].map((item, i) => (
                <div key={i} onClick={() => setTab(item.tab)} style={{ background: '#FFFFFF', border: '1px solid #EDE2CF', borderRadius: '10px', padding: '11px 13px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}>
                  <span style={{ fontSize: '12.5px', color: '#2A2119' }}>{item.label}</span>
                  <ChevronRight size={14} color="#8A7A63" />
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div>
            <div style={{ fontWeight: 700, fontSize: '13px', color: '#2A2119', marginBottom: '8px' }}>Recent activity</div>
            {MOCK_AUDIT.slice(0, 3).map(a => (
              <div key={a.id} style={{ background: '#FFFFFF', border: '1px solid #EDE2CF', borderRadius: '10px', padding: '10px 12px', marginBottom: '8px' }}>
                <div style={{ fontSize: '12px', color: '#2A2119' }}>
                  <strong>{a.admin === 'Super Admin' ? 'Super admin' : a.admin}</strong> — {a.action}: <span style={{ color: '#8b4513' }}>{a.target}</span>
                </div>
                <div style={{ fontSize: '10.5px', color: '#8A7A63', marginTop: '3px' }}>{a.time.split(' ')[1]}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'kyc' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
              <div style={{ width: '3px', height: '18px', background: 'linear-gradient(to bottom,#b5651d,#8b4513)', borderRadius: '2px' }} />
              <h3 style={{ fontSize: '14px', fontWeight: 700, color: '#3d2b1f', margin: 0 }}>Pandit KYC Applications</h3>
              <span style={{ marginLeft: 'auto', background: pendingKYC.length > 0 ? '#d32f2f' : '#81c784', color: 'white', fontSize: '10px', padding: '2px 8px', borderRadius: '10px' }}>{pendingKYC.length} Pending</span>
            </div>
            {pendingKYC.length === 0 ? (
              <div style={{ padding: '16px', backgroundColor: '#f9fbe7', borderRadius: '10px', border: '1px solid #dce775', textAlign: 'center', color: '#558b2f', fontSize: '12px' }}>No pending Pandit applications.</div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {pendingKYC.map(p => (
                  <div key={p.id} style={S.card}>
                    <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '12px' }}>
                      <img src={p.avatar} alt={p.name} style={{ width: '44px', height: '44px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #ebdcd0' }} />
                      <div>
                        <strong style={{ fontSize: '14px', color: '#2c1a0e' }}>{p.name}</strong>
                        <div style={{ fontSize: '11px', color: '#70665c', marginTop: '2px' }}>Pandit · {p.experience} yrs experience</div>
                      </div>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', fontSize: '11px', backgroundColor: '#fffcf9', padding: '10px', borderRadius: '8px', marginBottom: '12px', border: '1px solid #f0e0d0' }}>
                      <div><strong>Aadhaar:</strong> Submitted</div>
                      <div><strong>PAN:</strong> BGPKA8821K</div>
                      <div><strong>Bank Verified:</strong> {p.bankVerified ? 'Penny Drop Pass' : 'Not Verified'}</div>
                      <div><strong>Parampara:</strong> {p.guruParampara}</div>
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button onClick={() => alert('KYC rejected. Pandit notified.')} style={S.iconBtn('#c62828', '#ffebee')}><X size={11} /> Reject</button>
                      <button onClick={() => { approveKYCOverride(p.id, 'purohit'); alert('Pandit approved and now live!'); }} style={{ ...S.iconBtn('#2e7d32', '#e8f5e9'), marginLeft: 'auto' }}><Check size={11} /> Approve & Activate</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
              <div style={{ width: '3px', height: '18px', background: 'linear-gradient(to bottom,#e65100,#bf360c)', borderRadius: '2px' }} />
              <h3 style={{ fontSize: '14px', fontWeight: 700, color: '#3d2b1f', margin: 0 }}>Store Partner KYC Applications</h3>
              <span style={{ marginLeft: 'auto', background: pendingStores.length > 0 ? '#d32f2f' : '#81c784', color: 'white', fontSize: '10px', padding: '2px 8px', borderRadius: '10px' }}>{pendingStores.length} Pending</span>
            </div>
            {pendingStores.length === 0 ? (
              <div style={{ padding: '16px', backgroundColor: '#f9fbe7', borderRadius: '10px', border: '1px solid #dce775', textAlign: 'center', color: '#558b2f', fontSize: '12px' }}>No pending Store Partner applications.</div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {pendingStores.map(store => (
                  <div key={store.id} style={{ ...S.card, border: '1px solid #ffe0cc' }}>
                    <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '12px' }}>
                      <div style={{ width: '44px', height: '44px', borderRadius: '10px', flexShrink: 0, background: 'linear-gradient(135deg,#ff6f00,#e65100)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px' }}>🏪</div>
                      <div style={{ flex: 1 }}>
                        <strong style={{ fontSize: '14px', color: '#2c1a0e' }}>{store.storeName || store.name || 'Store Partner'}</strong>
                        <div style={{ fontSize: '11px', color: '#70665c', marginTop: '2px' }}>Owner: {store.ownerName || store.owner} · {store.phone || store.mobile}</div>
                      </div>
                      <span style={S.pill('#e65100', '#fff3e0')}>{store.businessType || 'Pooja Samagri'}</span>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', fontSize: '11px', backgroundColor: '#fff8f5', padding: '10px', borderRadius: '8px', marginBottom: '12px', border: '1px solid #ffe0cc' }}>
                      <div><strong>PAN:</strong> {store.pan || store.panNumber || 'Submitted'}</div>
                      <div><strong>Aadhaar:</strong> {store.aadhaar || 'Submitted'}</div>
                      <div><strong>GSTIN:</strong> {store.gstin || 'N/A'}</div>
                      <div><strong>Bank A/C:</strong> {store.bankAccount || 'Submitted'}</div>
                      <div style={{ gridColumn: '1/-1' }}><strong>Address:</strong> {store.address || store.city || 'On file'}</div>
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button onClick={() => { if (setStores) setStores(prev => prev.map(s => s.id === store.id ? { ...s, kycStatus: 'Rejected' } : s)); alert('Store application rejected.'); }} style={S.iconBtn('#c62828', '#ffebee')}><X size={11} /> Reject</button>
                      <button onClick={() => { approveKYCOverride(store.id, 'store'); alert('Store approved! Dashboard is now active.'); }} style={{ ...S.iconBtn('white', '#2e7d32'), marginLeft: 'auto', background: 'linear-gradient(135deg,#2e7d32,#1b5e20)' }}><Check size={11} /> Approve Store</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'users' && (
        <div>
          <div style={S.sectionTitle}><Users size={15} color="#ff6f00" /> User Directory</div>
          <div style={S.subTabBar}>
            {['Devotees', 'Pandits', 'Store Partners', 'Area Admins'].map(t => (
              <button key={t} style={S.subTab(activeSubTab === t || (!activeSubTab && t === 'Devotees'))} onClick={() => setActiveSubTab(t)}>{t}</button>
            ))}
          </div>
          <div style={{ position: 'relative', marginBottom: '12px' }}>
            <Search size={13} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: '#aaa' }} />
            <input style={{ width: '100%', padding: '8px 10px 8px 30px', border: '1px solid #ebdcd0', borderRadius: '8px', fontSize: '12px', outline: 'none', boxSizing: 'border-box' }} placeholder="Search by name, phone, city..." />
          </div>
          {(!activeSubTab || activeSubTab === 'Devotees') && (
            <div style={S.card}>
              <table style={S.table}>
                <thead><tr><th style={S.th}>Name</th><th style={S.th}>Phone</th><th style={S.th}>City</th><th style={S.th}>Status</th><th style={S.th}>Actions</th></tr></thead>
                <tbody>
                  {MOCK_DEVOTEES.map(d => (
                    <tr key={d.id}>
                      <td style={S.td}><strong>{d.name}</strong></td>
                      <td style={S.td}>{d.phone}</td>
                      <td style={S.td}>{d.city}</td>
                      <td style={S.td}><span style={S.pill(d.status === 'Active' ? '#2e7d32' : '#c62828', d.status === 'Active' ? '#e8f5e9' : '#ffebee')}>{d.status}</span></td>
                      <td style={S.td}>
                        <button style={S.iconBtn('#1565c0', '#e3f2fd')} onClick={() => alert('Viewing ' + d.name)}><Eye size={10} /> View</button>
                        {' '}
                        <button style={S.iconBtn('#c62828', '#ffebee')} onClick={() => alert(d.name + ' suspended')}><ToggleLeft size={10} /> Suspend</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {activeSubTab === 'Pandits' && (
            <div style={S.card}>
              <table style={S.table}>
                <thead><tr><th style={S.th}>Name</th><th style={S.th}>Experience</th><th style={S.th}>KYC</th><th style={S.th}>Rating</th><th style={S.th}>Actions</th></tr></thead>
                <tbody>
                  {purohits.map(p => (
                    <tr key={p.id}>
                      <td style={S.td}><strong>{p.name}</strong></td>
                      <td style={S.td}>{p.experience} yrs</td>
                      <td style={S.td}><span style={S.pill(p.kycStatus === 'Verified' ? '#2e7d32' : '#e65100', p.kycStatus === 'Verified' ? '#e8f5e9' : '#fff3e0')}>{p.kycStatus}</span></td>
                      <td style={S.td}>{p.rating}</td>
                      <td style={S.td}><button style={S.iconBtn('#1565c0', '#e3f2fd')} onClick={() => alert('Viewing ' + p.name)}><Eye size={10} /> View</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {activeSubTab === 'Store Partners' && (
            <div style={S.card}>
              <table style={S.table}>
                <thead><tr><th style={S.th}>Store</th><th style={S.th}>Owner</th><th style={S.th}>Type</th><th style={S.th}>KYC</th><th style={S.th}>Actions</th></tr></thead>
                <tbody>
                  {(stores || []).map(s => (
                    <tr key={s.id}>
                      <td style={S.td}><strong>{s.storeName || s.name}</strong></td>
                      <td style={S.td}>{s.ownerName || s.owner || 'N/A'}</td>
                      <td style={S.td}>{s.businessType || 'Pooja Samagri'}</td>
                      <td style={S.td}><span style={S.pill(s.kycStatus === 'Verified' ? '#2e7d32' : '#e65100', s.kycStatus === 'Verified' ? '#e8f5e9' : '#fff3e0')}>{s.kycStatus}</span></td>
                      <td style={S.td}><button style={S.iconBtn('#1565c0', '#e3f2fd')} onClick={() => alert('Viewing ' + (s.storeName || s.name))}><Eye size={10} /> View</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {activeSubTab === 'Area Admins' && (
            <div style={S.card}>
              <table style={S.table}>
                <thead><tr><th style={S.th}>Name</th><th style={S.th}>Email</th><th style={S.th}>Region</th><th style={S.th}>Status</th><th style={S.th}>Actions</th></tr></thead>
                <tbody>
                  {areaAdmins.map(a => (
                    <tr key={a.id}>
                      <td style={S.td}><strong>{a.name}</strong></td>
                      <td style={S.td}>{a.email}</td>
                      <td style={S.td}>{a.region}</td>
                      <td style={S.td}><span style={S.pill(a.status === 'Active' ? '#2e7d32' : '#c62828', a.status === 'Active' ? '#e8f5e9' : '#ffebee')}>{a.status}</span></td>
                      <td style={S.td}><button style={S.iconBtn('#c62828', '#ffebee')} onClick={() => { setAreaAdmins(prev => prev.map(ad => ad.id === a.id ? { ...ad, status: 'Inactive' } : ad)); alert(a.name + ' deactivated.'); }}>Deactivate</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {activeTab === 'content' && (
        <div>
          <div style={S.sectionTitle}><FileEdit size={15} color="#ff6f00" /> Content Management</div>
          <div style={S.subTabBar}>
            {['Home Banners', 'Ritual Categories', 'Festival Campaigns', 'Panchang', 'Blog & Notifications'].map(t => (
              <button key={t} style={S.subTab(activeSubTab === t || (!activeSubTab && t === 'Home Banners'))} onClick={() => setActiveSubTab(t)}>{t}</button>
            ))}
          </div>
          {(!activeSubTab || activeSubTab === 'Home Banners') && (
            <div style={S.card}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <strong style={{ fontSize: '13px' }}>Homepage Banners</strong>
                <button style={{ ...S.iconBtn('white', '#ff6f00'), padding: '5px 12px' }} onClick={() => alert('Banner creator opens here')}><Plus size={11} /> Add Banner</button>
              </div>
              <table style={S.table}>
                <thead><tr><th style={S.th}>Title</th><th style={S.th}>Target</th><th style={S.th}>Status</th><th style={S.th}>Expires</th><th style={S.th}>Actions</th></tr></thead>
                <tbody>
                  {MOCK_BANNERS.map(b => (
                    <tr key={b.id}>
                      <td style={S.td}><strong>{b.title}</strong></td>
                      <td style={S.td}>{b.target}</td>
                      <td style={S.td}><span style={S.pill(b.status === 'Live' ? '#2e7d32' : '#1565c0', b.status === 'Live' ? '#e8f5e9' : '#e3f2fd')}>{b.status}</span></td>
                      <td style={S.td}>{b.expires}</td>
                      <td style={S.td}>
                        <button style={S.iconBtn('#555', '#f5f5f5')}><Edit2 size={10} /></button>
                        {' '}
                        <button style={S.iconBtn('#c62828', '#ffebee')}><Trash2 size={10} /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {activeSubTab === 'Ritual Categories' && (
            <div style={S.card}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <strong style={{ fontSize: '13px' }}>Master Ritual Categories</strong>
                <button style={{ ...S.iconBtn('white', '#ff6f00'), padding: '5px 12px' }}><Plus size={11} /> Add Category</button>
              </div>
              <table style={S.table}>
                <thead><tr><th style={S.th}>Category</th><th style={S.th}>Sub-Ritual</th><th style={S.th}>Pandits</th><th style={S.th}>Active</th><th style={S.th}>Actions</th></tr></thead>
                <tbody>
                  {MOCK_RITUALS.map(r => (
                    <tr key={r.id}>
                      <td style={S.td}>{r.category}</td>
                      <td style={S.td}><strong>{r.sub}</strong></td>
                      <td style={S.td}>{r.pandits}</td>
                      <td style={S.td}><span style={S.pill(r.active ? '#2e7d32' : '#c62828', r.active ? '#e8f5e9' : '#ffebee')}>{r.active ? 'Active' : 'Hidden'}</span></td>
                      <td style={S.td}><button style={S.iconBtn('#555', '#f5f5f5')}><Edit2 size={10} /> Edit</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {activeSubTab === 'Festival Campaigns' && (
            <div style={S.card}>
              <strong style={{ display: 'block', marginBottom: '12px', fontSize: '13px' }}>Festival Campaign Creator</strong>
              <form onSubmit={e => { e.preventDefault(); if (campTitle && campDesc) { addCampaignHighlight(campTitle, campDesc, campPrice); alert('Campaign published! View on Devotee home.'); } }} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div>
                  <label style={S.label}>Campaign Title</label>
                  <input style={{ width: '100%', padding: '8px', border: '1px solid #ebdcd0', borderRadius: '8px', fontSize: '12px', outline: 'none', boxSizing: 'border-box' }} value={campTitle} onChange={e => setCampTitle(e.target.value)} />
                </div>
                <div>
                  <label style={S.label}>Combo Price (Rs.)</label>
                  <input type="number" style={{ width: '100%', padding: '8px', border: '1px solid #ebdcd0', borderRadius: '8px', fontSize: '12px', outline: 'none', boxSizing: 'border-box' }} value={campPrice} onChange={e => setCampPrice(e.target.value)} />
                </div>
                <div>
                  <label style={S.label}>Description</label>
                  <textarea rows={3} style={{ width: '100%', padding: '8px', border: '1px solid #ebdcd0', borderRadius: '8px', fontSize: '12px', outline: 'none', resize: 'none', boxSizing: 'border-box' }} value={campDesc} onChange={e => setCampDesc(e.target.value)} />
                </div>
                <button type="submit" style={{ padding: '10px', background: 'linear-gradient(135deg,#b5651d,#8b4513)', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 700, cursor: 'pointer', fontSize: '13px' }}>Publish Campaign</button>
              </form>
            </div>
          )}
          {activeSubTab === 'Panchang' && (
            <div style={S.card}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                <strong style={{ fontSize: '13px' }}>Today Panchang — 15 July 2026</strong>
                <button style={S.iconBtn('#1565c0', '#e3f2fd')}><Edit2 size={10} /> Edit</button>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                {PANCHANG.map(p => (
                  <div key={p.field} style={{ background: '#fffcf9', border: '1px solid #f0e0d0', borderRadius: '8px', padding: '10px' }}>
                    <div style={{ fontSize: '10px', color: '#b5651d', fontWeight: 700, textTransform: 'uppercase', marginBottom: '3px' }}>{p.field}</div>
                    <div style={{ fontSize: '13px', fontWeight: 600, color: '#2c1a0e' }}>{p.value}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {activeSubTab === 'Blog & Notifications' && (
            <div style={S.card}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <strong style={{ fontSize: '13px' }}>Blog Posts</strong>
                <button style={{ ...S.iconBtn('white', '#ff6f00'), padding: '5px 12px' }}><Plus size={11} /> New Post</button>
              </div>
              {['Significance of Satyanarayana Puja on Full Moon', 'How to Prepare for Gruhapravesham', 'Top 5 Festival Puja Combos This Season'].map((post, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #f5ede5', fontSize: '12px' }}>
                  <span>{post}</span>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button style={S.iconBtn('#555', '#f5f5f5')}><Edit2 size={10} /></button>
                    <button style={S.iconBtn('#c62828', '#ffebee')}><Trash2 size={10} /></button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'marketplace' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={S.sectionTitle}><Store size={15} color="#ff6f00" /> Marketplace Management</div>
          <div style={S.card}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
              <strong style={{ fontSize: '13px' }}>Product Categories and Vendor Directory</strong>
              <button style={{ ...S.iconBtn('white', '#ff6f00'), padding: '5px 12px' }}><Plus size={11} /> Add Category</button>
            </div>
            <table style={S.table}>
              <thead><tr><th style={S.th}>Category</th><th style={S.th}>Vendors</th><th style={S.th}>Products</th><th style={S.th}>Status</th><th style={S.th}>Actions</th></tr></thead>
              <tbody>
                {[{ cat: 'Flowers and Garlands', vendors: 8, products: 42 }, { cat: 'Brass Idols and Lamps', vendors: 5, products: 28 }, { cat: 'Rice, Pulses and Grains', vendors: 12, products: 60 }, { cat: 'Camphor and Incense', vendors: 6, products: 34 }].map(r => (
                  <tr key={r.cat}>
                    <td style={S.td}><strong>{r.cat}</strong></td>
                    <td style={S.td}>{r.vendors}</td>
                    <td style={S.td}>{r.products}</td>
                    <td style={S.td}><span style={S.pill('#2e7d32', '#e8f5e9')}>Active</span></td>
                    <td style={S.td}><button style={S.iconBtn('#555', '#f5f5f5')}><Edit2 size={10} /> Edit</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={S.card}>
            <strong style={{ fontSize: '13px', display: 'block', marginBottom: '12px' }}>Coupons and Promotions</strong>
            {[{ code: 'FIRST10', discount: '10% off', type: 'First Order', valid: '2026-12-31', used: 128 }, { code: 'SHRAVAN25', discount: '25% off', type: 'Festival', valid: '2026-08-31', used: 44 }].map(c => (
              <div key={c.code} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px', background: '#fffcf9', borderRadius: '8px', border: '1px solid #f0e0d0', marginBottom: '8px', fontSize: '12px' }}>
                <div style={{ fontWeight: 800, color: '#b5651d', fontSize: '14px', fontFamily: 'monospace', minWidth: '80px' }}>{c.code}</div>
                <div style={{ flex: 1 }}>{c.discount} - {c.type} - Valid till {c.valid} - Used {c.used}x</div>
                <button style={S.iconBtn('#555', '#f5f5f5')}><Edit2 size={10} /></button>
                <button style={S.iconBtn('#c62828', '#ffebee')}><Trash2 size={10} /></button>
              </div>
            ))}
            <button style={{ width: '100%', padding: '8px', border: '1px dashed #ebdcd0', borderRadius: '8px', background: 'white', color: '#b5651d', cursor: 'pointer', fontSize: '12px', fontWeight: 600 }} onClick={() => alert('Coupon creator')}>+ Create New Coupon</button>
          </div>
        </div>
      )}

      {activeTab === 'bookings' && (
        <div>
          <div style={S.sectionTitle}><FileText size={15} color="#ff6f00" /> Bookings and Disputes</div>
          <div style={S.subTabBar}>
            {['All Bookings', 'Disputes', 'Emergency Handoffs', 'Escrow Monitor'].map(t => (
              <button key={t} style={S.subTab(activeSubTab === t || (!activeSubTab && t === 'All Bookings'))} onClick={() => setActiveSubTab(t)}>{t}</button>
            ))}
          </div>
          {(!activeSubTab || activeSubTab === 'All Bookings') && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {bookings.map(b => (
                <div key={b.id} style={S.card}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <strong>ID: {b.id}</strong>
                    <span style={S.pill(b.status === 'Settlement Released' ? '#2e7d32' : b.status === 'Advance Paid' ? '#1565c0' : '#e65100', b.status === 'Settlement Released' ? '#e8f5e9' : b.status === 'Advance Paid' ? '#e3f2fd' : '#fff3e0')}>{b.status}</span>
                  </div>
                  <div style={{ fontSize: '12px', color: '#70665c', marginBottom: '6px' }}>{b.ritualCategory} - Devotee: {b.devoteeName}</div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px', fontSize: '11px', background: '#fffcf9', padding: '8px', borderRadius: '8px' }}>
                    <div>Pandit Fee: Rs.{b.paymentSplit.purohitDakshina}</div>
                    <div>Materials: Rs.{b.paymentSplit.storeMaterials}</div>
                    <div>Commission: Rs.{b.paymentSplit.platformFee}</div>
                    <div><strong>Total: Rs.{b.paymentSplit.total}</strong></div>
                  </div>
                </div>
              ))}
            </div>
          )}
          {activeSubTab === 'Disputes' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {MOCK_DISPUTES.map(d => (
                <div key={d.id} style={{ ...S.card, border: '1px solid #ffe0cc' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <strong>Booking {d.booking}</strong>
                    <span style={S.pill(d.status === 'Open' ? '#c62828' : '#e65100', d.status === 'Open' ? '#ffebee' : '#fff3e0')}>{d.status}</span>
                  </div>
                  <div style={{ fontSize: '12px', color: '#70665c', marginBottom: '10px' }}>{d.type} Complaint - {d.issue} - Filed: {d.date}</div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button style={S.iconBtn('#2e7d32', '#e8f5e9')} onClick={() => alert('Dispute resolved')}><Check size={10} /> Resolve</button>
                    <button style={S.iconBtn('#555', '#f5f5f5')} onClick={() => alert('Escalated')}><ChevronRight size={10} /> Escalate</button>
                  </div>
                </div>
              ))}
            </div>
          )}
          {activeSubTab === 'Emergency Handoffs' && (
            <div style={S.card}>
              <strong style={{ display: 'block', marginBottom: '12px', fontSize: '13px' }}>Emergency Handoff Audit Log</strong>
              <div style={{ padding: '12px', background: '#fff8f5', borderRadius: '8px', border: '1px solid #f0e0d0', fontSize: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                  <strong>EH-001</strong>
                  <span style={S.pill('#2e7d32', '#e8f5e9')}>Within Limit</span>
                </div>
                <div style={{ color: '#70665c', lineHeight: 1.7 }}>From: Pt. Anantha Sharma to Pt. Ramesh Iyer - Booking #BK-2024-001 - Reason: Health emergency - Date: 2026-07-10</div>
              </div>
            </div>
          )}
          {activeSubTab === 'Escrow Monitor' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ display: 'flex', gap: '10px' }}>
                <div style={{ ...S.snapshotCard, textAlign: 'center' }}><div style={{ fontSize: '11px', color: '#8b4513', marginBottom: '4px' }}>TOTAL HELD</div><div style={{ fontSize: '22px', fontWeight: 800, color: '#1565c0' }}>Rs.{activeEscrows.reduce((a, b) => a + b.paymentSplit.total, 0).toLocaleString()}</div></div>
                <div style={{ ...S.snapshotCard, textAlign: 'center' }}><div style={{ fontSize: '11px', color: '#8b4513', marginBottom: '4px' }}>PENDING RELEASE</div><div style={{ fontSize: '22px', fontWeight: 800, color: '#e65100' }}>{completedRituals.length}</div></div>
              </div>
              {bookings.map(b => (
                <div key={b.id} style={S.card}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <strong>Booking {b.id}</strong>
                    <span style={S.pill(b.status === 'Settlement Released' ? '#2e7d32' : '#e65100', b.status === 'Settlement Released' ? '#e8f5e9' : '#fff3e0')}>Rs.{b.paymentSplit.total} - {b.status}</span>
                  </div>
                  {b.status === 'Ritual Completed' && (
                    <button onClick={() => { updateBookingStatus(b.id, 'Settlement Released'); alert('Escrow released. Dakshina settled to Pandit, materials settled to Store.'); }} style={{ width: '100%', padding: '8px', background: '#ff6f00', color: 'white', border: 'none', borderRadius: '8px', fontSize: '12px', fontWeight: 700, cursor: 'pointer' }}>Release Escrow (Manual Override)</button>
                  )}
                  {b.status === 'Settlement Released' && <div style={{ color: '#2e7d32', fontSize: '11px', fontWeight: 700, textAlign: 'center' }}>Funds released to Pandit and Store bank accounts.</div>}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'finance' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={S.sectionTitle}><DollarSign size={15} color="#ff6f00" /> Financial Management</div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {[{ label: 'Total Transactions', val: 'Rs.1,48,200', icon: '💳', color: '#1565c0' }, { label: 'Refunds Pending', val: 'Rs.3,400', icon: '🔄', color: '#c62828' }, { label: 'Settled to Pandits', val: 'Rs.92,000', icon: '🕉', color: '#2e7d32' }, { label: 'Commission Earned', val: 'Rs.18,240', icon: '📈', color: '#b5651d' }].map(s => (
              <div key={s.label} style={{ ...S.snapshotCard, textAlign: 'center', minWidth: '100px' }}>
                <div style={{ fontSize: '22px', marginBottom: '4px' }}>{s.icon}</div>
                <div style={{ fontSize: '16px', fontWeight: 800, color: s.color }}>{s.val}</div>
                <div style={{ fontSize: '10px', color: '#8b4513', marginTop: '2px' }}>{s.label}</div>
              </div>
            ))}
          </div>
          <div style={S.card}>
            <strong style={{ display: 'block', marginBottom: '12px', fontSize: '13px' }}>Refunds Queue</strong>
            {[{ id: 'RF-001', devotee: 'Priya Sharma', amount: 'Rs.2,000', reason: 'Pandit cancellation', date: '2026-07-14' }, { id: 'RF-002', devotee: 'Ravi Verma', amount: 'Rs.1,400', reason: 'Wrong items delivered', date: '2026-07-13' }].map(r => (
              <div key={r.id} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 0', borderBottom: '1px solid #f5ede5', fontSize: '12px' }}>
                <div style={{ flex: 1 }}><strong>{r.id}</strong> - {r.devotee} - {r.reason} <span style={{ color: '#aaa', fontSize: '11px' }}>({r.date})</span></div>
                <span style={{ fontWeight: 700, color: '#c62828' }}>{r.amount}</span>
                <button style={S.iconBtn('white', '#2e7d32')} onClick={() => alert('Refund ' + r.id + ' approved and processed.')}><Check size={10} /> Approve</button>
              </div>
            ))}
          </div>
          <div style={S.card}>
            <strong style={{ display: 'block', marginBottom: '12px', fontSize: '13px' }}>Settlement Runs</strong>
            <div style={{ display: 'flex', gap: '8px' }}>
              {['Daily', 'Weekly', 'Monthly'].map(r => (
                <button key={r} style={{ flex: 1, padding: '10px', background: 'linear-gradient(135deg,#3e1f00,#6b2d00)', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 700, fontSize: '12px', cursor: 'pointer' }} onClick={() => alert(r + ' settlement run triggered.')}>
                  <RefreshCw size={12} style={{ display: 'inline', marginRight: '4px' }} />{r} Run
                </button>
              ))}
            </div>
          </div>
          <div style={S.card}>
            <strong style={{ display: 'block', marginBottom: '12px', fontSize: '13px' }}>Commission Configuration</strong>
            {Object.entries(commissions).map(([cat, pct]) => (
              <div key={cat} style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '12px', marginBottom: '12px' }}>
                <div style={{ width: '120px', textTransform: 'capitalize', fontWeight: 600 }}>{cat}</div>
                <input type="range" min={5} max={25} value={pct} onChange={e => setCommissions(prev => ({ ...prev, [cat]: Number(e.target.value) }))} style={{ flex: 1, accentColor: '#ff6f00' }} />
                <div style={{ width: '36px', fontWeight: 800, color: '#b5651d', textAlign: 'right' }}>{pct}%</div>
                <button style={S.iconBtn('#2e7d32', '#e8f5e9')} onClick={() => alert('Commission for ' + cat + ' set to ' + pct + '%')}><Check size={10} /> Save</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'reports' && (
        <div>
          <div style={S.sectionTitle}><BarChart2 size={15} color="#ff6f00" /> Reports and Analytics</div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '16px' }}>
            {[{ label: 'DAU', val: '1,240', delta: '+12%', up: true }, { label: 'Revenue Jul', val: 'Rs.1,48,200', delta: '+14%', up: true }, { label: 'New Registrations', val: '84', delta: '+5%', up: true }, { label: 'Retention Rate', val: '68%', delta: '-2%', up: false }].map(s => (
              <div key={s.label} style={S.snapshotCard}>
                <div style={{ fontSize: '11px', color: '#8b4513', marginBottom: '4px' }}>{s.label}</div>
                <div style={{ fontSize: '20px', fontWeight: 800, color: '#2c1a0e' }}>{s.val}</div>
                <div style={{ fontSize: '11px', color: s.up ? '#2e7d32' : '#c62828', marginTop: '2px' }}>{s.delta} vs last month</div>
              </div>
            ))}
          </div>
          <div style={S.card}>
            <strong style={{ fontSize: '13px', color: '#ff6f00', display: 'block', marginBottom: '12px' }}>Popular Ritual Demand</strong>
            {[{ name: 'Satyanarayana Swamy Vratham', pct: 45, color: '#ff6f00' }, { name: 'Gruhapravesham and Homams', pct: 35, color: '#d4af37' }, { name: 'Daily Pooja and Abhishekams', pct: 20, color: '#8d6e63' }].map(r => (
              <div key={r.name} style={{ fontSize: '12px', marginBottom: '10px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}><span>{r.name}</span><strong>{r.pct}%</strong></div>
                <div style={{ width: '100%', height: '8px', background: '#f0f0f0', borderRadius: '4px', overflow: 'hidden' }}><div style={{ width: r.pct + '%', height: '100%', background: r.color, borderRadius: '4px' }} /></div>
              </div>
            ))}
          </div>
          <div style={{ ...S.card, marginTop: '12px' }}>
            <strong style={{ fontSize: '13px', display: 'block', marginBottom: '12px' }}>Top Pandits by Bookings</strong>
            <table style={S.table}>
              <thead><tr><th style={S.th}>Rank</th><th style={S.th}>Pandit</th><th style={S.th}>Bookings</th><th style={S.th}>Rating</th><th style={S.th}>Revenue</th></tr></thead>
              <tbody>
                {purohits.slice(0, 4).map((p, i) => (
                  <tr key={p.id}>
                    <td style={S.td}><strong style={{ color: '#b5651d' }}>#{i + 1}</strong></td>
                    <td style={S.td}>{p.name}</td>
                    <td style={S.td}>{12 - i * 2}</td>
                    <td style={S.td}>{p.rating}</td>
                    <td style={S.td}>Rs.{(18000 - i * 3000).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'areaadmins' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={S.sectionTitle}><MapPin size={15} color="#ff6f00" /> Area Admin Management</div>
          <div style={S.card}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <strong style={{ fontSize: '13px' }}>Active Area Admins</strong>
              <span style={S.pill('#2e7d32', '#e8f5e9')}>{areaAdmins.filter(a => a.status === 'Active').length} Active</span>
            </div>
            <table style={S.table}>
              <thead><tr><th style={S.th}>Name</th><th style={S.th}>Email</th><th style={S.th}>Region</th><th style={S.th}>Last Login</th><th style={S.th}>Status</th><th style={S.th}>Actions</th></tr></thead>
              <tbody>
                {areaAdmins.map(a => (
                  <tr key={a.id}>
                    <td style={S.td}><strong>{a.name}</strong></td>
                    <td style={S.td}>{a.email}</td>
                    <td style={S.td}>{a.region}</td>
                    <td style={S.td}>{a.lastLogin}</td>
                    <td style={S.td}><span style={S.pill(a.status === 'Active' ? '#2e7d32' : '#c62828', a.status === 'Active' ? '#e8f5e9' : '#ffebee')}>{a.status}</span></td>
                    <td style={S.td}><button style={S.iconBtn('#c62828', '#ffebee')} onClick={() => { setAreaAdmins(prev => prev.map(ad => ad.id === a.id ? { ...ad, status: 'Inactive' } : ad)); alert(a.name + ' session invalidated and deactivated.'); }}>Deactivate</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div style={S.card}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '14px' }}>
              <UserPlus size={14} color="#ff6f00" />
              <strong style={{ fontSize: '13px' }}>Invite New Area Admin</strong>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {[{ label: 'Full Name', val: inviteName, set: setInviteName, ph: 'e.g. Arjun Patel' }, { label: 'Email Address', val: inviteEmail, set: setInviteEmail, ph: 'arjun@gurupadukam.com' }].map(f => (
                <div key={f.label}>
                  <label style={S.label}>{f.label}</label>
                  <input style={{ width: '100%', padding: '8px', border: '1px solid #ebdcd0', borderRadius: '8px', fontSize: '12px', outline: 'none', boxSizing: 'border-box' }} placeholder={f.ph} value={f.val} onChange={e => f.set(e.target.value)} />
                </div>
              ))}
              <div>
                <label style={S.label}>Assign Region</label>
                <select style={{ width: '100%', padding: '8px', border: '1px solid #ebdcd0', borderRadius: '8px', fontSize: '12px', outline: 'none' }} value={inviteRegion} onChange={e => setInviteRegion(e.target.value)}>
                  {['Andhra Pradesh', 'Karnataka', 'Kerala', 'Maharashtra', 'Rajasthan', 'Tamil Nadu', 'Telangana', 'Uttar Pradesh'].map(r => <option key={r}>{r}</option>)}
                </select>
              </div>
              <button onClick={() => { if (inviteName && inviteEmail) { setAreaAdmins(prev => [...prev, { id: 'aa' + Date.now(), name: inviteName, email: inviteEmail, region: inviteRegion, status: 'Invite Sent', lastLogin: 'Never' }]); alert('Invite sent to ' + inviteEmail + '. They will receive a secure setup link.'); setInviteName(''); setInviteEmail(''); } else alert('Please fill in name and email.'); }} style={{ padding: '10px', background: 'linear-gradient(135deg,#b5651d,#8b4513)', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 700, cursor: 'pointer', fontSize: '13px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                <Send size={13} /> Send Invite
              </button>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'auditlogs' && (
        <div>
          <div style={S.sectionTitle}><ScrollText size={15} color="#ff6f00" /> Audit Logs</div>
          <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
            <div style={{ position: 'relative', flex: 1 }}>
              <Search size={13} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: '#aaa' }} />
              <input style={{ width: '100%', padding: '8px 10px 8px 30px', border: '1px solid #ebdcd0', borderRadius: '8px', fontSize: '12px', outline: 'none', boxSizing: 'border-box' }} placeholder="Filter by admin, action, target..." value={auditFilter} onChange={e => setAuditFilter(e.target.value)} />
            </div>
            <select style={{ padding: '8px', border: '1px solid #ebdcd0', borderRadius: '8px', fontSize: '12px', outline: 'none' }}>
              <option>All Types</option><option>KYC</option><option>Finance</option><option>Content</option><option>Admin</option>
            </select>
            <button style={S.iconBtn('#555', '#f5f5f5')}><Download size={12} /> Export</button>
          </div>
          <div style={S.card}>
            <table style={S.table}>
              <thead><tr><th style={S.th}>Admin</th><th style={S.th}>Action</th><th style={S.th}>Target</th><th style={S.th}>Time</th><th style={S.th}>Type</th></tr></thead>
              <tbody>
                {MOCK_AUDIT.filter(a => !auditFilter || [a.admin, a.action, a.target].join(' ').toLowerCase().includes(auditFilter.toLowerCase())).map(a => (
                  <tr key={a.id}>
                    <td style={S.td}><strong>{a.admin}</strong></td>
                    <td style={S.td}>{a.action}</td>
                    <td style={{ ...S.td, color: '#8b4513' }}>{a.target}</td>
                    <td style={S.td}>{a.time}</td>
                    <td style={S.td}><span style={S.pill(a.type === 'kyc' ? '#1565c0' : a.type === 'finance' ? '#2e7d32' : a.type === 'content' ? '#6a1b9a' : '#e65100', a.type === 'kyc' ? '#e3f2fd' : a.type === 'finance' ? '#e8f5e9' : a.type === 'content' ? '#f3e5f5' : '#fff3e0')}>{a.type}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'notifications' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={S.sectionTitle}><Bell size={15} color="#ff6f00" /> Notifications</div>
          <div style={S.card}>
            <strong style={{ display: 'block', marginBottom: '12px', fontSize: '13px' }}>System Alerts</strong>
            {localAlerts.map(a => (
              <div key={a.id} style={{ display: 'flex', gap: '10px', padding: '10px', background: a.read ? '#fafafa' : (a.type === 'fraud' ? '#fff8f5' : '#fffde7'), border: '1px solid ' + (a.read ? '#eee' : a.type === 'fraud' ? '#ffcdd2' : '#fff9c4'), borderRadius: '8px', marginBottom: '8px' }}>
                <div style={{ flex: 1, fontSize: '12px', color: a.read ? '#888' : '#2c1a0e', lineHeight: 1.6 }}>
                  {a.msg}
                  <div style={{ fontSize: '10px', color: '#aaa', marginTop: '3px' }}>{a.time}</div>
                </div>
                {!a.read && <button style={S.iconBtn('#2e7d32', '#e8f5e9')} onClick={() => setLocalAlerts(prev => prev.map(al => al.id === a.id ? { ...al, read: true } : al))}>Mark Read</button>}
              </div>
            ))}
          </div>
          <div style={S.card}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '14px' }}>
              <Megaphone size={14} color="#ff6f00" />
              <strong style={{ display: 'block', marginBottom: '12px', fontSize: '13px' }}>Broadcast Message</strong>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div>
                <label style={S.label}>Target Segment</label>
                <select style={{ width: '100%', padding: '8px', border: '1px solid #ebdcd0', borderRadius: '8px', fontSize: '12px', outline: 'none' }} value={broadcastSegment} onChange={e => setBroadcastSegment(e.target.value)}>
                  {['All Users', 'All Pandits', 'All Devotees', 'All Store Partners', 'Pandits in Telangana', 'Pandits in Tamil Nadu', 'Devotees in Hyderabad'].map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label style={S.label}>Message</label>
                <textarea rows={3} style={{ width: '100%', padding: '8px', border: '1px solid #ebdcd0', borderRadius: '8px', fontSize: '12px', outline: 'none', resize: 'none', boxSizing: 'border-box' }} placeholder="Enter your broadcast message..." value={broadcastMsg} onChange={e => setBroadcastMsg(e.target.value)} />
              </div>
              <button onClick={() => { if (broadcastMsg.trim()) { alert('Broadcast sent to ' + broadcastSegment + ': ' + broadcastMsg); setBroadcastMsg(''); } else alert('Please enter a message.'); }} style={{ padding: '10px', background: 'linear-gradient(135deg,#b5651d,#8b4513)', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 700, cursor: 'pointer', fontSize: '13px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                <Send size={13} /> Send Broadcast
              </button>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'tickets' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={S.sectionTitle}><MessageSquare size={15} color="#ff6f00" /> Active Support Tickets</div>
          <div style={S.card}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid #ebdcd0', textAlign: 'left', fontWeight: 'bold' }}>
                  <th style={{ padding: '10px' }}>Ticket ID</th>
                  <th style={{ padding: '10px' }}>Raised By</th>
                  <th style={{ padding: '10px' }}>Category</th>
                  <th style={{ padding: '10px' }}>Priority</th>
                  <th style={{ padding: '10px' }}>SLA Due</th>
                  <th style={{ padding: '10px' }}>Assigned Admin</th>
                  <th style={{ padding: '10px' }}>Status</th>
                  <th style={{ padding: '10px' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {tickets?.map(t => (
                  <tr key={t.id} style={{ borderBottom: '1px solid #eee' }}>
                    <td style={{ padding: '10px', fontWeight: 'bold' }}>{t.id}</td>
                    <td style={{ padding: '10px' }}>{t.messages[0]?.sender || 'User'}</td>
                    <td style={{ padding: '10px' }}>{t.category}</td>
                    <td style={{ padding: '10px' }}>
                      <span style={{ 
                        color: t.priority === 'High' ? '#c62828' : '#2b2620', 
                        fontWeight: 'bold',
                        backgroundColor: t.priority === 'High' ? '#ffebee' : 'transparent',
                        padding: '2px 6px',
                        borderRadius: '4px'
                      }}>
                        {t.priority}
                      </span>
                    </td>
                    <td style={{ padding: '10px' }}>{t.sla_due_at}</td>
                    <td style={{ padding: '10px' }}>{t.assigned_admin || 'Unassigned'}</td>
                    <td style={{ padding: '10px' }}>
                      <span className={`pill ${t.status === 'Open' ? 'pill-warning' : t.status === 'In progress' ? 'pill-primary' : 'pill-success'}`} style={{ fontSize: '9px' }}>
                        {t.status}
                      </span>
                    </td>
                    <td style={{ padding: '10px', display: 'flex', gap: '6px' }}>
                      {t.status !== 'Closed' ? (
                        <>
                          <button 
                            onClick={() => {
                              const reply = prompt(`Reply to ${t.id} (Yajamana / Pandit / Store):`);
                              if (reply) {
                                respondToTicket(t.id, 'Admin Preethi', reply);
                                alert('Reply sent!');
                              }
                            }}
                            style={{ padding: '6px 10px', backgroundColor: '#b5651d', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}
                          >
                            Respond
                          </button>
                          <button 
                            onClick={() => {
                              closeTicket(t.id, 'Admin Preethi');
                              alert('Ticket closed!');
                            }}
                            style={{ padding: '6px 10px', backgroundColor: '#c62828', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}
                          >
                            Close
                          </button>
                        </>
                      ) : (
                        <span style={{ color: '#9e9e9e' }}>Resolved</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </>
  );

  const renderDesktop = () => {
    return (
      <div className="admin-desktop-layout" style={{ padding: '24px', display: 'block' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', borderBottom: '1px solid #ebdcd0', paddingBottom: '12px', marginBottom: '16px' }}>
          <div style={{ width: '34px', height: '34px', borderRadius: '8px', background: 'linear-gradient(135deg,#b5651d,#8b4513)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Shield size={16} color="white" />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: '15px', fontWeight: 800, color: '#2c1a0e' }}>Command Center</div>
            <div style={{ fontSize: '10px', color: '#b5651d', marginTop: '1px', fontWeight: 600 }}>SUPER ADMIN</div>
          </div>
          <button onClick={handleLogout} style={{ padding: '7px 12px', background: 'white', color: '#c62828', border: '1.5px solid #ffcdd2', borderRadius: '8px', fontSize: '11px', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px', flexShrink: 0 }}>
            <LogOut size={13} /> Log out
          </button>
        </div>

        <div className="admin-grid">
          <div className="admin-sidebar">
            <div className="admin-nav-item heading" style={{ pointerEvents: 'none', fontSize: '10px', color: '#aaa', textTransform: 'uppercase', letterSpacing: '1px' }}>Modules</div>
            {navItems.map(item => (
              <div key={item.key} className={`admin-nav-item ${activeTab === item.key ? 'active' : ''}`} onClick={() => setTab(item.key)} style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                {item.icon}
                <span style={{ flex: 1, fontSize: '12px' }}>{item.label}</span>
                {item.badge > 0 && <span style={{ backgroundColor: '#d32f2f', color: 'white', fontSize: '9px', padding: '1px 5px', borderRadius: '10px', minWidth: '16px', textAlign: 'center' }}>{item.badge}</span>}
              </div>
            ))}
          </div>

          <div className="admin-content" style={{ overflowY: 'auto', maxHeight: '580px', paddingRight: '4px' }}>
            {tabContent}
          </div>
        </div>
      </div>
    );
  };

  const renderMobile = () => {
    return (
      <div className="admin-mobile-layout" style={{
        fontFamily: "'Inter', sans-serif",
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        background: '#FAF3E9',
        color: '#2A2119',
        position: 'relative'
      }}>
        {/* Mobile Header */}
        <div style={{
          background: '#FFFFFF',
          padding: '14px 16px',
          borderBottom: '1px solid #EDE2CF',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          position: 'sticky',
          top: 0,
          zIndex: 100
        }}>
          <button 
            onClick={() => setMobileDrawerOpen(true)}
            style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', display: 'flex', alignItems: 'center' }}
          >
            <Menu size={20} color="#2A2119" />
          </button>
          <span style={{ flex: 1, fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 700, fontSize: '16px', color: '#2A2119', textTransform: 'capitalize' }}>
            {activeTab === 'home' ? 'Command center' : activeTab}
          </span>
          <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#E8C077', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: 700, color: '#5C3A0D' }}>K</div>
        </div>

        {/* Mobile Content Area */}
        <div style={{ flex: 1, padding: '14px 16px', overflowY: 'auto', paddingBottom: '80px' }}>
          {tabContent}
        </div>

        {/* Mobile Bottom Tab Bar */}
        <div style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          display: 'flex',
          borderTop: '1px solid #EDE2CF',
          background: '#FFFFFF',
          padding: '10px 0 14px',
          zIndex: 100,
          boxShadow: '0 -2px 10px rgba(0,0,0,0.05)'
        }}>
          {[
            { key: 'home', icon: <LayoutDashboard size={18} />, label: 'home' },
            { key: 'kyc', icon: <ShieldCheck size={18} />, label: 'kyc', badge: totalPendingCount },
            { key: 'bookings', icon: <CalendarCheck size={18} />, label: 'bookings', badge: completedRituals.length },
            { key: 'finance', icon: <DollarSign size={18} />, label: 'finance' }
          ].map(t => (
            <div 
              key={t.key} 
              onClick={() => setTab(t.key)}
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '3px',
                fontSize: '9.5px',
                color: activeTab === t.key ? '#C9682B' : '#8A7A63',
                cursor: 'pointer',
                position: 'relative'
              }}
            >
              {t.icon}
              <span style={{ fontSize: '9.5px' }}>{t.label}</span>
              {t.badge > 0 && (
                <span style={{
                  position: 'absolute',
                  top: '-4px',
                  right: '24%',
                  background: '#d32f2f',
                  color: 'white',
                  fontSize: '8px',
                  padding: '1px 4px',
                  borderRadius: '10px',
                  fontWeight: 'bold',
                  minWidth: '12px',
                  textAlign: 'center'
                }}>{t.badge}</span>
              )}
            </div>
          ))}
        </div>

        {/* Mobile Menu Drawer Overlay */}
        {mobileDrawerOpen && (
          <>
            <div 
              onClick={() => setMobileDrawerOpen(false)}
              style={{
                position: 'fixed',
                top: 0,
                bottom: 0,
                left: 0,
                right: 0,
                background: 'rgba(0,0,0,0.4)',
                zIndex: 200
              }}
            />
            <div style={{
              position: 'fixed',
              top: 0,
              bottom: 0,
              left: 0,
              width: '260px',
              background: '#FFFFFF',
              boxShadow: '4px 0 20px rgba(0,0,0,0.15)',
              zIndex: 210,
              display: 'flex',
              flexDirection: 'column',
              padding: '20px 16px',
              boxSizing: 'border-box'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifycontent: 'space-between', marginBottom: '20px', borderBottom: '1px solid #ebdcd0', paddingBottom: '12px' }}>
                <span style={{ fontWeight: 800, color: '#2c1a0e', fontSize: '15px' }}>Navigation Menu</span>
                <button 
                  onClick={() => setMobileDrawerOpen(false)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer' }}
                >
                  <X size={18} color="#aaa" />
                </button>
              </div>

              <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {navItems.map(item => (
                  <div 
                    key={item.key}
                    onClick={() => {
                      setTab(item.key);
                      setMobileDrawerOpen(false);
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '10px 12px',
                      borderRadius: '8px',
                      cursor: 'pointer',
                      background: activeTab === item.key ? 'linear-gradient(135deg, #b5651d, #8b4513)' : 'transparent',
                      color: activeTab === item.key ? 'white' : '#555',
                      fontWeight: 600,
                      fontSize: '13px'
                    }}
                  >
                    {item.icon}
                    <span style={{ flex: 1 }}>{item.label}</span>
                    {item.badge > 0 && (
                      <span style={{
                        backgroundColor: activeTab === item.key ? 'white' : '#d32f2f',
                        color: activeTab === item.key ? '#b5651d' : 'white',
                        fontSize: '9px',
                        padding: '1px 5px',
                        borderRadius: '10px',
                        fontWeight: 'bold'
                      }}>{item.badge}</span>
                    )}
                  </div>
                ))}
              </div>

              <div style={{ borderTop: '1px solid #ebdcd0', paddingTop: '12px', marginTop: '12px' }}>
                <button 
                  onClick={() => {
                    handleLogout();
                    setMobileDrawerOpen(false);
                  }}
                  style={{
                    width: '100%',
                    padding: '10px',
                    background: '#ffebee',
                    color: '#c62828',
                    border: 'none',
                    borderRadius: '8px',
                    fontSize: '12px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px'
                  }}
                >
                  <LogOut size={13} /> Log out
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    );
  };

  return (
    <div className="admin-view animate-slide-up" style={{ padding: 0 }}>
      {isMobile ? renderMobile() : renderDesktop()}
    </div>
  );
}
