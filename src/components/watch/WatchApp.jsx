import { useState } from 'react';
import { useDevice } from '../../context/DeviceContext';
import ProgressRing from '../common/ProgressRing';
import { COOKING_PRESETS } from '../../services/cookingPresets';
import { formatTime, getStateLabel, getStateColor } from '../../utils/helpers';
import './WatchApp.css';

export default function WatchApp() {
  const {
    deviceStatus,
    sensorData,
    cooking,
    connectDevice,
    disconnectDevice,
    startCooking,
    stopCooking,
    setPreset,
  } = useDevice();

  const [watchView, setWatchView] = useState('home'); // home, presets, cooking, status

  const isConnected = deviceStatus.isConnected;
  const isCooking = cooking.isActive;
  
  // Progress calculation
  const progress = cooking.totalTime > 0
    ? ((cooking.totalTime - cooking.timeRemaining) / cooking.totalTime) * 100
    : 0;

  const handlePresetSelect = (preset) => {
    setPreset(preset);
    startCooking(preset);
    setWatchView('cooking');
  };

  const handleStop = (e) => {
    if (e) e.stopPropagation();
    stopCooking();
    setWatchView('home');
  };

  const renderWatchContent = () => {
    // Multitasking: If we select 'cooking' view but it's not active, go home
    if (watchView === 'cooking' && !isCooking) {
      setWatchView('home');
      return null;
    }

    switch (watchView) {
      case 'cooking':
        return (
          <div className="watch-cooking animate-fade-in" onClick={() => setWatchView('home')}>
            <ProgressRing
              progress={progress}
              size={170}
              strokeWidth={6}
              showGlow
              color="var(--color-primary)"
            >
              <div className="watch-timer-container">
                <span className="watch-timer">{formatTime(cooking.timeRemaining)}</span>
                <span className="watch-timer-sub">{cooking.selectedPreset?.name}</span>
              </div>
            </ProgressRing>
            
            <div className="watch-cooking-footer">
              <span className="watch-temp-pill">🌡️ {sensorData.temperature.toFixed(0)}°C</span>
              <button className="watch-stop-btn-pill" onClick={handleStop}>
                ⏹ DURDUR
              </button>
            </div>

            {/* Back indicator */}
            <div className="watch-swipe-down">✕ Kapat</div>
          </div>
        );

      case 'presets':
        return (
          <div className="watch-presets animate-fade-in">
            <h4 className="watch-view-title">Mod Seç</h4>
            <div className="watch-presets-list">
              {COOKING_PRESETS.filter(p => p.id !== 'custom').map((preset) => (
                <button
                  key={preset.id}
                  className="watch-preset-btn"
                  onClick={() => handlePresetSelect(preset)}
                  disabled={!isConnected}
                  style={{ '--accent': preset.gradient }}
                >
                  <span className="watch-preset-emoji">{preset.emoji}</span>
                  <div className="watch-preset-info">
                    <span className="watch-preset-name">{preset.name}</span>
                    <span className="watch-preset-time">{Math.round(preset.duration / 60)} dk</span>
                  </div>
                </button>
              ))}
            </div>
            <button className="watch-back-btn-circle" onClick={() => setWatchView('home')}>
              ←
            </button>
          </div>
        );

      case 'status':
        return (
          <div className="watch-status animate-fade-in">
            <div className="watch-status-icon-large">
              {isConnected ? '📶' : '📡'}
            </div>
            <span className="watch-status-title" style={{ color: getStateColor(deviceStatus.state) }}>
              {getStateLabel(deviceStatus.state)}
            </span>
            <div className="watch-stats-grid">
              <div className="watch-stat-item">
                <span className="watch-stat-val">{deviceStatus.wifiStrength}%</span>
                <span className="watch-stat-lab">WiFi</span>
              </div>
              <div className="watch-stat-item">
                <span className="watch-stat-val">{sensorData.temperature.toFixed(0)}°C</span>
                <span className="watch-stat-lab">Sıcaklık</span>
              </div>
            </div>
            <button
              className={`watch-status-action ${isConnected ? 'watch-dis' : ''}`}
              onClick={isConnected ? disconnectDevice : connectDevice}
            >
              {isConnected ? 'Bağlantıyı Kes' : 'Bağlan'}
            </button>
            <button className="watch-back-btn-circle" onClick={() => setWatchView('home')}>
              ←
            </button>
          </div>
        );

      default: // home
        return (
          <div className="watch-home animate-fade-in">
            <div className="watch-home-top">
              <span className="watch-brand">EGGMASTER</span>
            </div>
            
            <div className="watch-home-center" onClick={() => isCooking && setWatchView('cooking')}>
              {isCooking ? (
                <div className="watch-cooking-bubble">
                  <div className="bubble-ring" style={{ '--p': progress + '%' }} />
                  <span className="bubble-time">{formatTime(cooking.timeRemaining)}</span>
                </div>
              ) : (
                <div className="watch-lava-egg animate-float">🥚</div>
              )}
            </div>

            <div className="watch-home-actions-row">
              <button
                className="watch-round-action action-cook"
                onClick={() => setWatchView('presets')}
                disabled={!isConnected}
              >
                🍳
              </button>
              <button
                className="watch-round-action action-status"
                onClick={() => setWatchView('status')}
              >
                ⚙️
              </button>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="watch-simulator">
      <div className="watch-device-info">
        <span className="device-brand">Premium Wearable</span>
        <span className="device-model">EM-Watch Sim</span>
      </div>
      
      <div className="watch-outer-frame">
        <div className="watch-inner-screen">
          <div className="watch-top-bar">
            <span>{new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}</span>
          </div>
          <div className="watch-main-content">
            {renderWatchContent()}
          </div>
        </div>
      </div>
      
      <div className="watch-side-crown" />
      <div className="watch-side-button" />
    </div>
  );
}
