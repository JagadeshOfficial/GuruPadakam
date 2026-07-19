import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import LauncherPage from './components/LauncherPage';
import DevoteeApp from './components/DevoteeApp';
import PurohitApp from './components/PurohitApp';
import StoreApp from './components/StoreApp';
import AdminPortal from './components/AdminPortal';

function MainAppContent() {
  const { activeRole, viewState } = useApp();

  if (viewState === 'launcher') {
    return (
      <div style={{ height: '100vh', width: '100vw', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#1e140f', padding: '12px', boxSizing: 'border-box', overflow: 'hidden' }}>
        <LauncherPage />
      </div>
    );
  }

  // If app mode, wrap Devotee, Purohit, and Store portals in the mobile mockup frame on larger viewports.
  const renderAppWithFrame = (children) => {
    if (activeRole === 'admin') {
      // Super Admin is a web console, so let it occupy full width
      return (
        <div style={{ minHeight: '100vh', width: '100%', boxSizing: 'border-box' }}>
          {children}
        </div>
      );
    }

    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#1e140f', padding: '16px', boxSizing: 'border-box' }}>
        <div 
          style={{ 
            width: '100%', 
            maxWidth: '430px', 
            height: '100vh', 
            maxHeight: '900px', 
            border: '10px solid #2e1c0c', 
            borderRadius: '36px', 
            overflow: 'hidden', 
            boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
            backgroundColor: '#faf6f0',
            position: 'relative'
          }}
        >
          {children}
        </div>
      </div>
    );
  };

  return renderAppWithFrame(
    <>
      {(activeRole === 'devotee' || !['purohit', 'store', 'admin'].includes(activeRole)) && <DevoteeApp />}
      {activeRole === 'purohit' && <PurohitApp />}
      {activeRole === 'store' && <StoreApp />}
      {activeRole === 'admin' && <AdminPortal />}
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainAppContent />
    </AppProvider>
  );
}
