import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import LauncherPage from './components/LauncherPage';
import DevoteeApp from './components/DevoteeApp';
import PurohitApp from './components/PurohitApp';
import StoreApp from './components/StoreApp';
import AdminPortal from './components/AdminPortal';

function MainAppContent() {
  const { activeRole, viewState, isDesktop, isTablet } = useApp();

  // Dedicated Path Check for Super Admin Portal: /admin or ?admin
  const isAdminPath = typeof window !== 'undefined' && (
    window.location.pathname === '/admin' || 
    window.location.pathname.startsWith('/admin') || 
    window.location.search.includes('admin')
  );

  if (isAdminPath || activeRole === 'admin') {
    return (
      <div className="admin-view" style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, width: '100vw', height: '100vh', backgroundColor: '#faf3e4', color: '#2a1a17', overflowY: 'auto', zIndex: 999999, boxSizing: 'border-box' }}>
        <AdminPortal />
      </div>
    );
  }

  if (viewState === 'launcher') {
    // On real mobile widths, LauncherPage renders its familiar phone-bezel card, so we
    // keep it floating centered on a dark backdrop. On desktop/tablet, LauncherPage
    // renders a full-bleed split-screen web layout that fills the whole viewport itself.
    const isWeb = isDesktop || isTablet;
    return (
      <div style={{ height: '100vh', width: '100vw', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#1e140f', padding: isWeb ? 0 : '12px', boxSizing: 'border-box', overflow: 'hidden' }}>
        <LauncherPage />
      </div>
    );
  }

  // Full-screen app view. Each portal (Devotee/Purohit/Store) already handles its own
  // responsive desktop / tablet / mobile layout internally via isDesktop/isTablet/isMobile
  // (same pattern as the Admin console) — so this just gives them the real, full viewport
  // to render into instead of forcing everything into a fixed-size phone-bezel mockup.
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, width: '100vw', height: '100vh', overflowY: 'auto', boxSizing: 'border-box', backgroundColor: '#faf6f0' }}>
      {(activeRole === 'devotee' || !['purohit', 'store'].includes(activeRole)) && <DevoteeApp />}
      {activeRole === 'purohit' && <PurohitApp />}
      {activeRole === 'store' && <StoreApp />}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainAppContent />
    </AppProvider>
  );
}
