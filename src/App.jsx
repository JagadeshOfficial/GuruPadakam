import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import LauncherPage from './components/LauncherPage';
import DevoteeApp from './components/DevoteeApp';
import PurohitApp from './components/PurohitApp';
import StoreApp from './components/StoreApp';
import AdminPortal from './components/AdminPortal';

function MainAppContent() {
  const { activeRole, viewState, setViewState } = useApp();

  if (viewState === 'launcher') {
    return <LauncherPage />;
  }

  return (
    <div className="app-container">
      {/* Floating navigation to return to launcher */}
      <div className="back-to-launcher-bar animate-slide-up">
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#ffb300', fontSize: '13px', fontWeight: 'bold' }}>
          <span>🔱</span>
          <span>GuruPadukam Sandbox</span>
        </div>
        <button className="back-to-launcher-btn" onClick={() => setViewState('launcher')}>
          ← Back to Control Panel
        </button>
      </div>

      {/* Conditional rendering based on role */}
      {activeRole === 'devotee' && (
        <div className="device-wrapper animate-slide-up">
          <div className="device-screen">
            <DevoteeApp />
          </div>
        </div>
      )}

      {activeRole === 'purohit' && (
        <div className="device-wrapper animate-slide-up">
          <div className="device-screen">
            <PurohitApp />
          </div>
        </div>
      )}

      {activeRole === 'store' && (
        <div className="device-wrapper animate-slide-up">
          <div className="device-screen">
            <StoreApp />
          </div>
        </div>
      )}

      {activeRole === 'admin' && (
        <AdminPortal />
      )}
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
