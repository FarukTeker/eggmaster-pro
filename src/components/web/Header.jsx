import { useDevice } from '../../context/DeviceContext';
import StatusIndicator from '../common/StatusIndicator';
import './Header.css';

export default function Header({ activeView, onViewChange, showWatch, onPlatformChange }) {
  const { deviceStatus, cooking } = useDevice();

  return (
    <header className="app-header glass">
      <div className="header-left">
        <div className="header-logo">
          <span className="logo-icon">🥚</span>
          <div className="logo-text">
            <h1 className="logo-title">EggMaster <span className="gradient-text">Pro</span></h1>
            <span className="logo-subtitle">Smart Egg Cooker</span>
          </div>
        </div>
      </div>

      <nav className="header-nav">
        {[
          { id: 'dashboard', label: 'Ana Panel', icon: '🏠' },
          { id: 'cook', label: 'Pişir', icon: '🍳' },
          { id: 'history', label: 'Geçmiş', icon: '📊' },
          { id: 'settings', label: 'Ayarlar', icon: '⚙️' },
        ].map((item) => (
          <button
            key={item.id}
            className={`nav-item ${activeView === item.id ? 'nav-active' : ''}`}
            onClick={() => onViewChange(item.id)}
            disabled={showWatch}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="header-actions">
        <div className="platform-toggle-mini">
          <button 
            className={`platform-btn-mini ${!showWatch ? 'platform-active' : ''}`}
            onClick={() => onPlatformChange(false)}
            title="Web Arayüzü"
          >
            🖥️
          </button>
          <button 
            className={`platform-btn-mini ${showWatch ? 'platform-active' : ''}`}
            onClick={() => onPlatformChange(true)}
            title="Akıllı Saat"
          >
            ⌚
          </button>
        </div>
        
        <StatusIndicator
          state={cooking.isActive ? 'COOKING' : deviceStatus.state}
          wifiStrength={deviceStatus.wifiStrength}
        />
      </div>
    </header>
  );
}
