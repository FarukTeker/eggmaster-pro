import { useDevice } from '../../context/DeviceContext';
import StatusIndicator from '../common/StatusIndicator';
import ProgressRing from '../common/ProgressRing';
import { formatTime, getTemperatureColor } from '../../utils/helpers';
import { COOKING_PRESETS } from '../../services/cookingPresets';
import './Dashboard.css';

export default function Dashboard({ onNavigate }) {
  const {
    deviceStatus,
    sensorData,
    cooking,
    notifications,
    connectDevice,
    disconnectDevice,
    clearNotification,
    setPreset,
  } = useDevice();

  const isConnected = deviceStatus.isConnected;
  const isCooking = cooking.isActive;
  const progress = cooking.totalTime > 0
    ? ((cooking.totalTime - cooking.timeRemaining) / cooking.totalTime) * 100
    : 0;

  return (
    <div className="dashboard stagger-children">
      {/* Hero Card - Device Status */}
      <section className="dashboard-hero glass-card">
        <div className="hero-content">
          <div className="hero-left">
            <h2 className="hero-title">
              {isConnected ? 'Cihaz Bağlı' : 'Cihaza Bağlan'}
            </h2>
            <p className="hero-subtitle">
              {isConnected
                ? `${deviceStatus.deviceName} • ${deviceStatus.deviceId}`
                : 'WiFi üzerinden EggMaster Pro cihazınızı bağlayın'
              }
            </p>
            <StatusIndicator
              state={deviceStatus.state}
              wifiStrength={deviceStatus.wifiStrength}
            />
            <button
              className={`hero-btn ${isConnected ? 'hero-btn-disconnect' : 'hero-btn-connect'}`}
              onClick={isConnected ? disconnectDevice : connectDevice}
            >
              {isConnected ? '⏏ Bağlantıyı Kes' : '📡 Bağlan'}
            </button>
          </div>

          <div className="hero-right">
            {isCooking ? (
              <ProgressRing
                progress={progress}
                size={160}
                strokeWidth={10}
                showGlow
              >
                <span className="hero-timer">{formatTime(cooking.timeRemaining)}</span>
                <span className="hero-timer-label">Kalan Süre</span>
              </ProgressRing>
            ) : (
              <div className="hero-egg-icon animate-float">
                <span>🥚</span>
              </div>
            )}
          </div>
        </div>

        {/* Steam animation when cooking */}
        {isCooking && (
          <div className="steam-container">
            {[1.7, 1.9, 1.5, 2.1, 1.8].map((duration, i) => (
              <div
                key={i}
                className="steam-particle"
                style={{
                  left: `${20 + i * 15}%`,
                  animationDelay: `${i * 0.3}s`,
                  animationDuration: `${duration}s`,
                }}
              />
            ))}
          </div>
        )}
      </section>

      {/* Quick Actions - Gestalt: Proximity (grouped together) */}
      <section className="dashboard-quick-actions">
        <h3 className="section-title">Hızlı Pişirme</h3>
        <div className="preset-grid">
          {COOKING_PRESETS.filter(p => p.id !== 'custom').map((preset) => (
            <button
              key={preset.id}
              className="preset-card glass-card"
              onClick={() => { setPreset(preset); onNavigate('cook'); }}
              disabled={!isConnected}
            >
              <span className="preset-emoji">{preset.emoji}</span>
              <span className="preset-name">{preset.name}</span>
              <span className="preset-time">{Math.round(preset.duration / 60)} dk</span>
              <div
                className="preset-accent"
                style={{ background: preset.gradient }}
              />
            </button>
          ))}
        </div>
      </section>

      {/* Sensor Data Cards - Gestalt: Similarity (same card style) */}
      <section className="dashboard-sensors">
        <h3 className="section-title">Sensör Verileri</h3>
        <div className="sensor-grid">
          <div className="sensor-card glass-card">
            <div className="sensor-icon">🌡️</div>
            <div className="sensor-info">
              <span className="sensor-value" style={{ color: getTemperatureColor(sensorData.temperature) }}>
                {sensorData.temperature.toFixed(1)}°C
              </span>
              <span className="sensor-label">Sıcaklık</span>
            </div>
            {sensorData.targetTemperature > 0 && (
              <span className="sensor-target">Hedef: {sensorData.targetTemperature}°C</span>
            )}
          </div>

          <div className="sensor-card glass-card">
            <div className="sensor-icon">💧</div>
            <div className="sensor-info">
              <span className="sensor-value">{sensorData.waterLevel}%</span>
              <span className="sensor-label">Su Seviyesi</span>
            </div>
            <div className="water-bar">
              <div
                className="water-fill"
                style={{
                  width: `${sensorData.waterLevel}%`,
                  backgroundColor: sensorData.waterLevel < 20 ? 'var(--color-error)' : 'var(--color-info)',
                }}
              />
            </div>
          </div>

          <div className="sensor-card glass-card">
            <div className="sensor-icon">🥚</div>
            <div className="sensor-info">
              <span className="sensor-value">{sensorData.eggCount || '—'}</span>
              <span className="sensor-label">Yumurta Sayısı</span>
            </div>
          </div>

          <div className="sensor-card glass-card">
            <div className="sensor-icon">📶</div>
            <div className="sensor-info">
              <span className="sensor-value">{deviceStatus.wifiStrength || 0}%</span>
              <span className="sensor-label">WiFi Sinyal</span>
            </div>
          </div>
        </div>
      </section>

      {/* Notifications */}
      {notifications.length > 0 && (
        <section className="dashboard-notifications">
          <h3 className="section-title">Bildirimler</h3>
          <div className="notification-list">
            {notifications.slice(0, 5).map((notif) => (
              <div key={notif.id} className={`notification-item notification-${notif.type}`}>
                <span className="notification-icon">
                  {notif.type === 'success' ? '✅' : notif.type === 'error' ? '❌' : 'ℹ️'}
                </span>
                <span className="notification-message">{notif.message}</span>
                <button
                  className="notification-close"
                  onClick={() => clearNotification(notif.id)}
                >✕</button>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
