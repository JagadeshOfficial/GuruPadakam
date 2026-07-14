import React from 'react';
import { useApp } from '../context/AppContext';
import { User, Users, Store, ShieldAlert, Bell } from 'lucide-react';

export default function RoleSwitcher() {
  const { activeRole, setActiveRole, bookings, notifications, setNotifications } = useApp();

  // Calculate badge notifications for switcher
  const pendingConsultationsCount = bookings.filter(b => b.status === 'Consultation Pending').length;
  const pendingQuotationsCount = bookings.filter(b => b.status === 'Checklist Generated' && !b.selectedStoreId).length;
  const pendingKYCCount = 1; // pt krishnamurthy is pending KYC
  
  const unreadNotificationsCount = notifications.filter(n => !n.read).length;

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  return (
    <div className="admin-switcher-bar">
      <div className="switcher-title">
        <span style={{ fontSize: '20px' }}>🔱</span>
        <span>GuruPadukam Sandbox Control</span>
      </div>

      <div className="switcher-buttons">
        <button 
          className={`switcher-btn ${activeRole === 'devotee' ? 'active' : ''}`}
          onClick={() => setActiveRole('devotee')}
        >
          <User size={15} />
          Devotee View
        </button>

        <button 
          className={`switcher-btn ${activeRole === 'purohit' ? 'active' : ''}`}
          onClick={() => setActiveRole('purohit')}
        >
          <Users size={15} />
          Purohit Dashboard
          {pendingConsultationsCount > 0 && <span className="badge-dot"></span>}
        </button>

        <button 
          className={`switcher-btn ${activeRole === 'store' ? 'active' : ''}`}
          onClick={() => setActiveRole('store')}
        >
          <Store size={15} />
          Store Partner
          {pendingQuotationsCount > 0 && <span className="badge-dot"></span>}
        </button>

        <button 
          className={`switcher-btn ${activeRole === 'admin' ? 'active' : ''}`}
          onClick={() => setActiveRole('admin')}
        >
          <ShieldAlert size={15} />
          Super Admin
          {pendingKYCCount > 0 && <span className="badge-dot"></span>}
        </button>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#c9b9ad' }}>
        <div style={{ position: 'relative', cursor: 'pointer', display: 'flex', alignItems: 'center' }} onClick={markAllNotificationsRead}>
          <Bell size={18} className={unreadNotificationsCount > 0 ? 'animate-pulse' : ''} />
          {unreadNotificationsCount > 0 && (
            <span style={{
              position: 'absolute',
              top: '-6px',
              right: '-6px',
              backgroundColor: '#d32f2f',
              color: 'white',
              fontSize: '9px',
              borderRadius: '50%',
              width: '14px',
              height: '14px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 'bold'
            }}>
              {unreadNotificationsCount}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
