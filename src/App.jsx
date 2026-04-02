import { useState } from 'react';
import { DeviceProvider } from './context/DeviceContext';
import Header from './components/web/Header';
import Dashboard from './components/web/Dashboard';
import CookingControl from './components/web/CookingControl';
import CookingHistory from './components/web/CookingHistory';
import Settings from './components/web/Settings';
import WatchApp from './components/watch/WatchApp';
import './styles/index.css';
import './styles/animations.css';

function AppContent() {
  const [activeView, setActiveView] = useState('dashboard');
  const [showWatch, setShowWatch] = useState(false);

  const renderView = () => {
    switch (activeView) {
      case 'cook': return <CookingControl />;
      case 'history': return <CookingHistory />;
      case 'settings': return <Settings />;
      default: return <Dashboard onNavigate={setActiveView} />;
    }
  };

  return (
    <div className="app-container">
      <Header 
        activeView={activeView} 
        onViewChange={setActiveView} 
        showWatch={showWatch}
        onPlatformChange={setShowWatch}
      />

      {/* Content */}
      {showWatch ? (
        <div className="watch-view-container">
          <WatchApp />
        </div>
      ) : (
        <main className="main-content">
          <div className="animate-fade-in" key={activeView}>
            {renderView()}
          </div>
        </main>
      )}

      {/* Footer */}
      <footer className="app-footer">
        <p>EggMaster Pro © 2026 — CENG318/ID322 İYTE Interdisciplinary Project</p>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <DeviceProvider>
      <AppContent />
    </DeviceProvider>
  );
}
