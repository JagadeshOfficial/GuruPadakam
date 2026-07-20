import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import {
  TrendingUp, Users, FileText, DollarSign, Check, X, Megaphone,
  Bell, MapPin, ScrollText, LayoutDashboard, Store, ShieldCheck,
  FileEdit, LogOut, AlertTriangle, Clock, ChevronRight, RefreshCw,
  Shield, Search, Plus, Edit2, Trash2, Send, Download, Eye,
  ToggleLeft, UserPlus, Activity, BarChart2, ShieldAlert,
  BookOpen, Wallet, Scale, CalendarCheck, Menu, MessageSquare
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
  card: { background: 'white', border: '1px solid #ebdcd0', borderRadius: '12px', padding: '16px', boxShadow: '0 1px 4px rgba(0,0,0,0.05)', boxSizing: 'border-box' },
  sectionTitle: { fontSize: '15px', fontWeight: 700, color: '#2c1a0e', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' },
  subTabBar: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(128px, 1fr))', gap: '8px', marginBottom: '16px' },
  subTab: (active) => ({ padding: '9px 10px', borderRadius: '10px', fontSize: '11.5px', fontWeight: 600, cursor: 'pointer', border: active ? 'none' : '1px solid #ebdcd0', background: active ? 'linear-gradient(135deg,#ff6f00,#e65100)' : 'white', color: active ? 'white' : '#555', textAlign: 'center', lineHeight: 1.3, boxShadow: active ? '0 2px 8px rgba(255,111,0,0.25)' : 'none', transition: 'all .15s ease' }),
  table: { width: '100%', minWidth: '540px', borderCollapse: 'collapse', fontSize: '12px' },
  th: { padding: '8px 10px', background: '#fff8f3', color: '#8b4513', fontWeight: 700, fontSize: '10px', textAlign: 'left', textTransform: 'uppercase', letterSpacing: '0.5px', borderBottom: '1px solid #ebdcd0', whiteSpace: 'nowrap' },
  td: { padding: '8px 10px', borderBottom: '1px solid #f5ede5', color: '#3d2b1f', verticalAlign: 'middle', whiteSpace: 'nowrap' },
  iconBtn: (color, bg) => ({ padding: '4px 10px', borderRadius: '6px', fontSize: '10px', fontWeight: 600, cursor: 'pointer', border: 'none', background: bg, color, display: 'inline-flex', alignItems: 'center', gap: '3px' }),
  snapshotCard: { background: 'linear-gradient(135deg, rgba(255,111,0,0.12), rgba(181,101,29,0.06))', border: '1px solid rgba(181,101,29,0.2)', borderRadius: '12px', padding: '14px 16px', flex: 1 },
};

export default function AdminPortal() {
  const { 
    purohits, stores, setStores, bookings, highlights, updateBookingStatus, approveKYCOverride, addCampaignHighlight,
    tickets, respondToTicket, closeTicket, isDesktop, isTablet, isMobile
  } = useApp();

  const [adminLoggedIn, setAdminLoggedIn] = useState(true);
  const [loginStep, setLoginStep] = useState('creds');
  const [loginEmail, setLoginEmail] = useState('admin@gurupadukam.com');
  const [loginPassword, setLoginPassword] = useState('Admin@123');
  const [loginOtp, setLoginOtp] = useState('482109');
  const [loginError, setLoginError] = useState('');
  const [activeTab, setActiveTab] = useState('home');
  const [activeSubTab, setActiveSubTab] = useState('');
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  // Handle Browser Back & Mobile Swipe-Back Navigation
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handlePopState = () => {
      if (mobileDrawerOpen) {
        setMobileDrawerOpen(false);
      } else if (activeTab !== 'home') {
        setActiveTab('home');
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [activeTab, mobileDrawerOpen]);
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
  // Responsive data table: a normal <table> on desktop/tablet, and a stacked
  // label/value card list on mobile — no horizontal scrolling required.
  const DataTable = ({ columns, rows, rowKey, emptyText }) => {
    if (isMobile) {
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {rows.length === 0 && (
            <div style={{ textAlign: 'center', color: '#9a8a7a', fontSize: '12px', padding: '16px' }}>{emptyText || 'No records found.'}</div>
          )}
          {rows.map((row, i) => (
            <div key={rowKey(row, i)} style={{ background: '#fffcf9', border: '1px solid #f0e0d0', borderRadius: '10px', padding: '4px 14px' }}>
              {columns.map(col => (
                <div key={col.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', padding: '8px 0', borderBottom: '1px solid #f5ede5' }}>
                  <span style={{ color: '#8b4513', fontWeight: 700, fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.4px', flexShrink: 0, paddingTop: '2px' }}>{col.label}</span>
                  <span style={{ color: '#3d2b1f', fontSize: '12.5px', textAlign: 'right' }}>{col.render(row, i)}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      );
    }
    return (
      <table style={S.table}>
        <thead><tr>{columns.map(c => <th key={c.label} style={S.th}>{c.label}</th>)}</tr></thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={rowKey(row, i)}>
              {columns.map(c => <td key={c.label} style={S.td}>{c.render(row, i)}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    );
  };

  const tabContent = (
    <>
      {activeTab === 'home' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', backgroundColor: '#faf6f0', borderRadius: '24px', padding: '20px 18px', color: '#2b1c12', border: '1px solid #ebdcd0', boxShadow: '0 4px 20px rgba(54, 33, 26, 0.06)' }}>
          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #ebdcd0', paddingBottom: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: '38px', height: '38px', borderRadius: '50%', border: '1px solid #d4af37', backgroundColor: '#5d4037', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffd54f', fontSize: '18px', boxShadow: '0 2px 6px rgba(0,0,0,0.1)' }}>
                🛡️
              </div>
              <div>
                <span style={{ fontSize: '9.5px', color: '#b88646', fontWeight: 'bold', letterSpacing: '1px', display: 'block' }}>SUPER ADMIN</span>
                <h2 style={{ fontSize: '17px', fontFamily: 'Playfair Display, serif', fontWeight: 'bold', color: '#2b1c12', margin: 0 }}>
                  Trust & Safety console
                </h2>
              </div>
            </div>
            <span style={{ fontSize: '11px', color: '#70665c', fontWeight: '500' }}>admin@gurupadakam.com</span>
          </div>

          {/* 4 Stat Metric Boxes Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }}>
            {[
              { label: 'PUROHIT KYC', val: '24', sub: 'pending', color: '#e53935' },
              { label: 'STORES', val: '11', sub: 'review', color: '#e65100' },
              { label: 'BOOSTS', val: '₹42k', sub: 'MTD', color: '#2e7d32' },
              { label: 'DISPUTES', val: '3', sub: 'open', color: '#e53935' }
            ].map((box, idx) => (
              <div key={idx} style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '18px', padding: '12px 10px', textAlign: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
                <span style={{ fontSize: '8px', color: '#8c7e73', fontWeight: 'bold', letterSpacing: '0.6px', display: 'block', marginBottom: '2px' }}>
                  {box.label}
                </span>
                <strong style={{ fontSize: '20px', color: '#2b1c12', display: 'block', fontFamily: 'Playfair Display, serif' }}>
                  {box.val}
                </strong>
                <span style={{ fontSize: '9px', color: box.color, fontWeight: 'bold', display: 'block', marginTop: '1px' }}>
                  {box.sub}
                </span>
              </div>
            ))}
          </div>

          {/* PUROHIT KYC · PENDING Card Container */}
          <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '22px', padding: '18px', display: 'flex', flexDirection: 'column', gap: '14px', boxShadow: '0 2px 8px rgba(0,0,0,0.02)' }}>
            <span style={{ fontSize: '10px', color: '#b88646', fontWeight: 'bold', letterSpacing: '1px', display: 'block' }}>
              PUROHIT KYC · PENDING
            </span>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { name: 'Pt. Shivakumar Sharma', details: 'Bengaluru · Aadhaar ✓ · Guru ✓ · Media ✕', initials: 'SS' },
                { name: 'Pt. R. Iyer', details: 'Chennai · Aadhaar ✓ · Guru ✓ · Media ✓', initials: 'RI' },
                { name: 'Pt. Naidu', details: 'Vijayawada · Aadhaar ✕', initials: 'PN' }
              ].map((item, idx) => (
                <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: idx < 2 ? '1px solid #f5ede5' : 'none' }}>
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#f5efe6', border: '1px solid #ebdcd0', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#5d4037', fontWeight: 'bold', fontSize: '13px', flexShrink: 0 }}>
                      {item.initials}
                    </div>
                    <div>
                      <strong style={{ fontSize: '13.5px', color: '#2b1c12', display: 'block' }}>{item.name}</strong>
                      <span style={{ fontSize: '10.5px', color: '#70665c', display: 'block', marginTop: '2px' }}>{item.details}</span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      onClick={() => alert(`Approved ${item.name} ✓`)}
                      style={{ padding: '7px 14px', borderRadius: '14px', backgroundColor: '#00897b', color: 'white', border: 'none', fontWeight: 'bold', fontSize: '10.5px', cursor: 'pointer', boxShadow: '0 2px 6px rgba(0,137,123,0.2)' }}
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => alert(`Rejected ${item.name}`)}
                      style={{ padding: '7px 14px', borderRadius: '14px', backgroundColor: '#faf6f0', color: '#70665c', border: '1px solid #ebdcd0', fontWeight: 'bold', fontSize: '10.5px', cursor: 'pointer' }}
                    >
                      Reject
                    </button>
                  </div>
                </div>
              ))}
            </div>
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
              <DataTable
                rowKey={d => d.id}
                rows={MOCK_DEVOTEES}
                columns={[
                  { label: 'Name', render: d => <strong>{d.name}</strong> },
                  { label: 'Phone', render: d => d.phone },
                  { label: 'City', render: d => d.city },
                  { label: 'Status', render: d => <span style={S.pill(d.status === 'Active' ? '#2e7d32' : '#c62828', d.status === 'Active' ? '#e8f5e9' : '#ffebee')}>{d.status}</span> },
                  { label: 'Actions', render: d => (
                    <div style={{ display: 'flex', gap: '6px', justifyContent: 'flex-end', flexWrap: 'wrap' }}>
                      <button style={S.iconBtn('#1565c0', '#e3f2fd')} onClick={() => alert('Viewing ' + d.name)}><Eye size={10} /> View</button>
                      <button style={S.iconBtn('#c62828', '#ffebee')} onClick={() => alert(d.name + ' suspended')}><ToggleLeft size={10} /> Suspend</button>
                    </div>
                  ) },
                ]}
              />
            </div>
          )}
          {activeSubTab === 'Pandits' && (
            <div style={S.card}>
              <DataTable
                rowKey={p => p.id}
                rows={purohits}
                columns={[
                  { label: 'Name', render: p => <strong>{p.name}</strong> },
                  { label: 'Experience', render: p => `${p.experience} yrs` },
                  { label: 'KYC', render: p => <span style={S.pill(p.kycStatus === 'Verified' ? '#2e7d32' : '#e65100', p.kycStatus === 'Verified' ? '#e8f5e9' : '#fff3e0')}>{p.kycStatus}</span> },
                  { label: 'Rating', render: p => p.rating },
                  { label: 'Actions', render: p => <button style={S.iconBtn('#1565c0', '#e3f2fd')} onClick={() => alert('Viewing ' + p.name)}><Eye size={10} /> View</button> },
                ]}
              />
            </div>
          )}
          {activeSubTab === 'Store Partners' && (
            <div style={S.card}>
              <DataTable
                rowKey={s => s.id}
                rows={stores || []}
                columns={[
                  { label: 'Store', render: s => <strong>{s.storeName || s.name}</strong> },
                  { label: 'Owner', render: s => s.ownerName || s.owner || 'N/A' },
                  { label: 'Type', render: s => s.businessType || 'Pooja Samagri' },
                  { label: 'KYC', render: s => <span style={S.pill(s.kycStatus === 'Verified' ? '#2e7d32' : '#e65100', s.kycStatus === 'Verified' ? '#e8f5e9' : '#fff3e0')}>{s.kycStatus}</span> },
                  { label: 'Actions', render: s => <button style={S.iconBtn('#1565c0', '#e3f2fd')} onClick={() => alert('Viewing ' + (s.storeName || s.name))}><Eye size={10} /> View</button> },
                ]}
              />
            </div>
          )}
          {activeSubTab === 'Area Admins' && (
            <div style={S.card}>
              <DataTable
                rowKey={a => a.id}
                rows={areaAdmins}
                columns={[
                  { label: 'Name', render: a => <strong>{a.name}</strong> },
                  { label: 'Email', render: a => a.email },
                  { label: 'Region', render: a => a.region },
                  { label: 'Status', render: a => <span style={S.pill(a.status === 'Active' ? '#2e7d32' : '#c62828', a.status === 'Active' ? '#e8f5e9' : '#ffebee')}>{a.status}</span> },
                  { label: 'Actions', render: a => <button style={S.iconBtn('#c62828', '#ffebee')} onClick={() => { setAreaAdmins(prev => prev.map(ad => ad.id === a.id ? { ...ad, status: 'Inactive' } : ad)); alert(a.name + ' deactivated.'); }}>Deactivate</button> },
                ]}
              />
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
              <DataTable
                rowKey={b => b.id}
                rows={MOCK_BANNERS}
                columns={[
                  { label: 'Title', render: b => <strong>{b.title}</strong> },
                  { label: 'Target', render: b => b.target },
                  { label: 'Status', render: b => <span style={S.pill(b.status === 'Live' ? '#2e7d32' : '#1565c0', b.status === 'Live' ? '#e8f5e9' : '#e3f2fd')}>{b.status}</span> },
                  { label: 'Expires', render: b => b.expires },
                  { label: 'Actions', render: b => (
                    <div style={{ display: 'flex', gap: '6px', justifyContent: 'flex-end' }}>
                      <button style={S.iconBtn('#555', '#f5f5f5')}><Edit2 size={10} /></button>
                      <button style={S.iconBtn('#c62828', '#ffebee')}><Trash2 size={10} /></button>
                    </div>
                  ) },
                ]}
              />
            </div>
          )}
          {activeSubTab === 'Ritual Categories' && (
            <div style={S.card}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <strong style={{ fontSize: '13px' }}>Master Ritual Categories</strong>
                <button style={{ ...S.iconBtn('white', '#ff6f00'), padding: '5px 12px' }}><Plus size={11} /> Add Category</button>
              </div>
              <DataTable
                rowKey={r => r.id}
                rows={MOCK_RITUALS}
                columns={[
                  { label: 'Category', render: r => r.category },
                  { label: 'Sub-Ritual', render: r => <strong>{r.sub}</strong> },
                  { label: 'Pandits', render: r => r.pandits },
                  { label: 'Active', render: r => <span style={S.pill(r.active ? '#2e7d32' : '#c62828', r.active ? '#e8f5e9' : '#ffebee')}>{r.active ? 'Active' : 'Hidden'}</span> },
                  { label: 'Actions', render: r => <button style={S.iconBtn('#555', '#f5f5f5')}><Edit2 size={10} /> Edit</button> },
                ]}
              />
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
            <DataTable
              rowKey={r => r.cat}
              rows={[{ cat: 'Flowers and Garlands', vendors: 8, products: 42 }, { cat: 'Brass Idols and Lamps', vendors: 5, products: 28 }, { cat: 'Rice, Pulses and Grains', vendors: 12, products: 60 }, { cat: 'Camphor and Incense', vendors: 6, products: 34 }]}
              columns={[
                { label: 'Category', render: r => <strong>{r.cat}</strong> },
                { label: 'Vendors', render: r => r.vendors },
                { label: 'Products', render: r => r.products },
                { label: 'Status', render: () => <span style={S.pill('#2e7d32', '#e8f5e9')}>Active</span> },
                { label: 'Actions', render: () => <button style={S.iconBtn('#555', '#f5f5f5')}><Edit2 size={10} /> Edit</button> },
              ]}
            />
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
            <DataTable
              rowKey={p => p.id}
              rows={purohits.slice(0, 4)}
              columns={[
                { label: 'Rank', render: (p, i) => <strong style={{ color: '#b5651d' }}>#{i + 1}</strong> },
                { label: 'Pandit', render: p => p.name },
                { label: 'Bookings', render: (p, i) => 12 - i * 2 },
                { label: 'Rating', render: p => p.rating },
                { label: 'Revenue', render: (p, i) => `Rs.${(18000 - i * 3000).toLocaleString()}` },
              ]}
            />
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
            <DataTable
              rowKey={a => a.id}
              rows={areaAdmins}
              columns={[
                { label: 'Name', render: a => <strong>{a.name}</strong> },
                { label: 'Email', render: a => a.email },
                { label: 'Region', render: a => a.region },
                { label: 'Last Login', render: a => a.lastLogin },
                { label: 'Status', render: a => <span style={S.pill(a.status === 'Active' ? '#2e7d32' : '#c62828', a.status === 'Active' ? '#e8f5e9' : '#ffebee')}>{a.status}</span> },
                { label: 'Actions', render: a => <button style={S.iconBtn('#c62828', '#ffebee')} onClick={() => { setAreaAdmins(prev => prev.map(ad => ad.id === a.id ? { ...ad, status: 'Inactive' } : ad)); alert(a.name + ' session invalidated and deactivated.'); }}>Deactivate</button> },
              ]}
            />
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
            <DataTable
              rowKey={a => a.id}
              rows={MOCK_AUDIT.filter(a => !auditFilter || [a.admin, a.action, a.target].join(' ').toLowerCase().includes(auditFilter.toLowerCase()))}
              emptyText="No audit entries match this filter."
              columns={[
                { label: 'Admin', render: a => <strong>{a.admin}</strong> },
                { label: 'Action', render: a => a.action },
                { label: 'Target', render: a => <span style={{ color: '#8b4513' }}>{a.target}</span> },
                { label: 'Time', render: a => a.time },
                { label: 'Type', render: a => <span style={S.pill(a.type === 'kyc' ? '#1565c0' : a.type === 'finance' ? '#2e7d32' : a.type === 'content' ? '#6a1b9a' : '#e65100', a.type === 'kyc' ? '#e3f2fd' : a.type === 'finance' ? '#e8f5e9' : a.type === 'content' ? '#f3e5f5' : '#fff3e0')}>{a.type}</span> },
              ]}
            />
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
            <DataTable
              rowKey={t => t.id}
              rows={tickets || []}
              emptyText="No support tickets yet."
              columns={[
                { label: 'Ticket ID', render: t => <strong>{t.id}</strong> },
                { label: 'Raised By', render: t => t.messages[0]?.sender || 'User' },
                { label: 'Category', render: t => t.category },
                { label: 'Priority', render: t => (
                  <span style={{
                    color: t.priority === 'High' ? '#c62828' : '#2b2620',
                    fontWeight: 'bold',
                    backgroundColor: t.priority === 'High' ? '#ffebee' : 'transparent',
                    padding: '2px 6px',
                    borderRadius: '4px'
                  }}>
                    {t.priority}
                  </span>
                ) },
                { label: 'SLA Due', render: t => t.sla_due_at },
                { label: 'Assigned Admin', render: t => t.assigned_admin || 'Unassigned' },
                { label: 'Status', render: t => (
                  <span className={`pill ${t.status === 'Open' ? 'pill-warning' : t.status === 'In progress' ? 'pill-primary' : 'pill-success'}`} style={{ fontSize: '9px' }}>
                    {t.status}
                  </span>
                ) },
                { label: 'Actions', render: t => (
                  t.status !== 'Closed' ? (
                    <div style={{ display: 'flex', gap: '6px', justifyContent: 'flex-end', flexWrap: 'wrap' }}>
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
                    </div>
                  ) : (
                    <span style={{ color: '#9e9e9e' }}>Resolved</span>
                  )
                ) },
              ]}
            />
          </div>
        </div>
      )}
    </>
  );

  const renderDesktop = () => {
    return (
      <div style={{ width: '100%', height: '100vh', boxSizing: 'border-box', backgroundColor: '#ffffff', fontFamily: "'Public Sans', sans-serif" }}>
        {/* Full-bleed console container — flush to the viewport edges, no card/margin */}
        <div style={{ width: '100%', height: '100%', backgroundColor: '#ffffff', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>

          {/* Top Header Bar — matches Devotee & Pandit apps */}
          <div style={{ position: 'sticky', top: 0, zIndex: 10, backgroundColor: '#faf6f0', borderBottom: '1px solid #ebdcd0', padding: '16px 24px', display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h1 style={{ fontSize: '18px', fontWeight: 'bold', margin: 0, color: '#2b1c12', fontFamily: "'Playfair Display', Georgia, serif" }}>
                {navItems.find(n => n.key === activeTab)?.label || 'Super Admin Console'}
              </h1>
              <span style={{ fontSize: '11px', color: '#70665c', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '2px' }}>
                <MapPin size={11} /> Bengaluru, Karnataka · Super Admin
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              {/* Global Search Bar */}
              <div style={{ position: 'relative' }}>
                <input 
                  type="text" 
                  placeholder="Search purohit, store, booking…" 
                  style={{
                    fontSize: '11.5px',
                    color: '#2b1c12',
                    backgroundColor: 'white',
                    border: '1px solid #ebdcd0',
                    borderRadius: '20px',
                    padding: '7px 12px 7px 28px',
                    width: '190px',
                    outline: 'none'
                  }}
                />
                <span style={{ position: 'absolute', left: '10px', top: '7px', fontSize: '11px', color: '#8c7e73' }}>🔍</span>
              </div>

              {/* Paduka AI Button */}
              <button
                onClick={() => alert('✦ Paduka AI Admin Concierge activated')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  backgroundColor: '#3e2119',
                  color: '#ffd54f',
                  border: '1px solid #d4af37',
                  borderRadius: '20px',
                  padding: '7px 16px',
                  fontWeight: 'bold',
                  fontSize: '12px',
                  cursor: 'pointer',
                  boxShadow: '0 2px 8px rgba(62,33,25,0.2)'
                }}
              >
                <span>✦</span>
                <span>Paduka AI</span>
              </button>

              {/* Bell Notification Button */}
              <button
                onClick={() => setTab('notifications')}
                style={{ position: 'relative', width: '38px', height: '38px', borderRadius: '50%', border: '1px solid #ebdcd0', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
              >
                <Bell size={16} color="#2b1c12" />
                {unreadAlerts > 0 && (
                  <span style={{ position: 'absolute', top: '-2px', right: '-2px', background: '#d32f2f', color: 'white', fontSize: '9px', fontWeight: 'bold', borderRadius: '10px', minWidth: '16px', height: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 3px', border: '1.5px solid #faf6f0' }}>
                    {unreadAlerts}
                  </span>
                )}
              </button>

              {/* Admin Profile Pill */}
              <button
                onClick={() => setTab('users')}
                style={{ display: 'flex', alignItems: 'center', gap: '8px', border: '1px solid #ebdcd0', background: 'white', borderRadius: '24px', padding: '4px 14px 4px 4px', cursor: 'pointer' }}
              >
                <div style={{ width: '30px', height: '30px', borderRadius: '50%', backgroundColor: '#b8894a', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '12px', flexShrink: 0 }}>A</div>
                <span style={{ fontSize: '12px', fontWeight: 600, color: '#2b1c12' }}>Admin Preethi</span>
              </button>

              {/* Logout Button */}
              <button
                onClick={handleLogout}
                style={{ padding: '7px 14px', border: '1px solid #ebdcd0', background: 'white', color: '#8b4513', borderRadius: '24px', fontSize: '12px', fontWeight: 'bold', cursor: 'pointer' }}
              >
                Logout 🚪
              </button>
            </div>
          </div>

          {/* Main Console Body Grid */}
          <div style={{ display: 'flex', flex: 1, minHeight: 0 }}>

            {/* Sidebar Navigation (Light Cream & Sand Theme) */}
            <div style={{ width: '220px', minWidth: '180px', flexShrink: 0, backgroundColor: '#faf3e4', color: '#2a1a17', borderRight: '1px solid rgba(42,26,23,0.12)', padding: '20px 14px', display: 'flex', flexDirection: 'column', gap: '4px', boxSizing: 'border-box', overflowY: 'auto' }}>
              {/* Brand Header */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px', padding: '0 4px' }}>
                <div style={{ width: '28px', height: '28px', borderRadius: '8px', backgroundColor: '#b8894a', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fffdf8', fontWeight: 'bold', fontSize: '14px' }}>
                  G
                </div>
                <div>
                  <strong style={{ fontSize: '13px', display: 'block', color: '#2a1a17', fontFamily: 'Playfair Display, serif' }}>Gurupadukam</strong>
                  <span style={{ fontSize: '9px', color: 'rgba(42,26,23,0.5)', display: 'block' }}>admin@gurupadukam.com</span>
                </div>
              </div>

              {/* Navigation Items */}
              {navItems.map(item => {
                const isActive = activeTab === item.key;
                return (
                  <div 
                    key={item.key}
                    onClick={() => setTab(item.key)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '9px',
                      padding: '9px 10px',
                      borderRadius: '9px',
                      fontSize: '12px',
                      fontWeight: 600,
                      color: isActive ? '#4a231d' : 'rgba(42,26,23,0.65)',
                      backgroundColor: isActive ? '#f3e6d0' : 'transparent',
                      border: isActive ? '1px solid #e2cfb0' : '1px solid transparent',
                      cursor: 'pointer',
                      transition: 'all 0.15s'
                    }}
                  >
                    <span style={{ color: isActive ? '#b8894a' : 'rgba(42,26,23,0.5)' }}>{item.icon}</span>
                    <span style={{ flex: 1 }}>{item.label}</span>
                    {item.badge > 0 && (
                      <span style={{
                        backgroundColor: isActive ? '#b8894a' : 'rgba(42,26,23,0.1)',
                        color: isActive ? '#fffdf8' : '#2a1a17',
                        borderRadius: '999px',
                        fontSize: '9px',
                        fontWeight: 'bold',
                        padding: '1px 6px'
                      }}>
                        {item.badge}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Main Content View (Ivory #fffdf8) */}
            <div style={{ flex: 1, minWidth: 0, minHeight: 0, backgroundColor: '#fffdf8', padding: '20px 22px 28px', overflowY: 'auto', boxSizing: 'border-box' }}>
              {activeTab !== 'home' && (
                <div style={{ marginBottom: '18px' }}>
                  <h3 style={{ fontSize: '20px', fontFamily: 'Playfair Display, serif', fontWeight: 'bold', margin: '0 0 4px 0', color: '#2a1a17' }}>
                    {navItems.find(n => n.key === activeTab)?.label}
                  </h3>
                  <span style={{ fontSize: '11.5px', color: 'rgba(42,26,23,0.55)' }}>
                    Super Admin Back-Office Management for {activeTab.toUpperCase()}
                  </span>
                </div>
              )}

              {/* Live Section Content */}
              {tabContent}
            </div>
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
          <span style={{ flex: 1, fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 700, fontSize: '16px', color: '#2A2119' }}>
            {activeTab === 'home' ? 'Command Center' : (navItems.find(n => n.key === activeTab)?.label || activeTab)}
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
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px', borderBottom: '1px solid #ebdcd0', paddingBottom: '12px' }}>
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
    <div className={`admin-view animate-slide-up ${isMobile ? 'admin-mobile-layout' : 'admin-desktop-layout'}`} style={{ padding: 0 }}>
      {isMobile ? renderMobile() : renderDesktop()}
    </div>
  );
}
