import { useDevice } from '../../context/DeviceContext';
import './Settings.css';

export default function Settings() {
  const { deviceStatus, connectDevice, disconnectDevice } = useDevice();
  const isConnected = deviceStatus.isConnected;

  return (
    <div className="settings stagger-children">
      <h2 className="settings-title">Ayarlar</h2>

      {/* Device Info */}
      <section className="settings-section glass-card">
        <h3 className="settings-section-title">📱 Cihaz Bilgileri</h3>
        <div className="settings-grid">
          <div className="setting-item">
            <span className="setting-label">Cihaz Adı</span>
            <span className="setting-value">{deviceStatus.deviceName}</span>
          </div>
          <div className="setting-item">
            <span className="setting-label">Cihaz ID</span>
            <span className="setting-value">{deviceStatus.deviceId || '—'}</span>
          </div>
          <div className="setting-item">
            <span className="setting-label">Firmware</span>
            <span className="setting-value">{deviceStatus.firmwareVersion || '—'}</span>
          </div>
          <div className="setting-item">
            <span className="setting-label">WiFi Sinyal</span>
            <span className="setting-value">{deviceStatus.wifiStrength || 0}%</span>
          </div>
        </div>
        <button
          className={`settings-btn ${isConnected ? 'settings-btn-danger' : 'settings-btn-primary'}`}
          onClick={isConnected ? disconnectDevice : connectDevice}
        >
          {isConnected ? '⏏ Bağlantıyı Kes' : '📡 Cihaza Bağlan'}
        </button>
      </section>

      {/* Notifications */}
      <section className="settings-section glass-card">
        <h3 className="settings-section-title">🔔 Bildirimler</h3>
        <div className="settings-toggles">
          <label className="toggle-row">
            <span>Pişirme Tamamlandı Bildirimi</span>
            <input type="checkbox" defaultChecked className="toggle-input" />
            <span className="toggle-slider"></span>
          </label>
          <label className="toggle-row">
            <span>Su Seviyesi Uyarısı</span>
            <input type="checkbox" defaultChecked className="toggle-input" />
            <span className="toggle-slider"></span>
          </label>
          <label className="toggle-row">
            <span>Ses Efektleri</span>
            <input type="checkbox" className="toggle-input" />
            <span className="toggle-slider"></span>
          </label>
        </div>
      </section>

      {/* About */}
      <section className="settings-section glass-card">
        <h3 className="settings-section-title">ℹ️ Hakkında</h3>
        <div className="about-info">
          <p>EggMaster Pro v1.0</p>
          <p className="about-muted">CENG318 / ID322 — İYTE Spring 2026</p>
          <p className="about-muted">IoT Smart Egg Cooker — Interdisciplinary Project</p>
          <div className="about-team">
            <span className="about-label">Takım:</span>
            <span>Elif Yılmaz (ET) • Deniz Kaya (ET)</span>
            <span>Faruk Teker (BM) • Ahmet Demir (BM) • Zeynep Arslan (BM)</span>
          </div>
        </div>
      </section>
    </div>
  );
}
