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
