import { useState } from 'react';
import { useDevice } from '../../context/DeviceContext';
import ProgressRing from '../common/ProgressRing';
import { COOKING_PRESETS, EGG_COUNTS } from '../../services/cookingPresets';
import { formatTime, getTemperatureColor } from '../../utils/helpers';
import './CookingControl.css';

export default function CookingControl() {
  const {
    deviceStatus,
    sensorData,
    cooking,
    startCooking,
    stopCooking,
    setPreset,
    setEggCount,
  } = useDevice();

  const [customTemp, setCustomTemp] = useState(95);
  const [customDuration, setCustomDuration] = useState(300);

  const isConnected = deviceStatus.isConnected;
  const isCooking = cooking.isActive;
  const selectedPreset = cooking.selectedPreset;

  const progress = cooking.totalTime > 0
    ? ((cooking.totalTime - cooking.timeRemaining) / cooking.totalTime) * 100
    : 0;

  const handleStartCooking = () => {
    if (!selectedPreset) return;

    const preset = selectedPreset.id === 'custom'
      ? { ...selectedPreset, temperature: customTemp, duration: customDuration }
      : selectedPreset;

    startCooking(preset);
  };

  return (
    <div className="cooking-control">
      {isCooking ? (
        /* Active Cooking View */
        <div className="cooking-active animate-fade-in">
          <div className="cooking-active-header">
            <h2>Pişiriliyor...</h2>
            <span className="cooking-preset-badge" style={{ background: selectedPreset?.gradient }}>
              {selectedPreset?.emoji} {selectedPreset?.name}
            </span>
          </div>

          <div className="cooking-monitor-ring">
            <ProgressRing
              progress={progress}
              size={240}
              strokeWidth={14}
              showGlow
              color="var(--color-primary)"
            >
              <span className="monitor-time">{formatTime(cooking.timeRemaining)}</span>
              <span className="monitor-label">Kalan Süre</span>
            </ProgressRing>

            {/* Steam animation */}
            <div className="cooking-steam">
              {[1.4, 1.8, 1.2, 1.9, 1.5, 2.0, 1.3, 1.7].map((duration, i) => (
                <div
                  key={i}
                  className="steam-dot"
                  style={{
                    left: `${15 + i * 10}%`,
                    animationDelay: `${i * 0.25}s`,
                    animationDuration: `${duration}s`,
                  }}
                />
              ))}
            </div>
          </div>

          <div className="cooking-live-data">
            <div className="live-data-item">
              <span className="live-icon">🌡️</span>
              <span className="live-value" style={{ color: getTemperatureColor(sensorData.temperature) }}>
                {sensorData.temperature.toFixed(1)}°C
              </span>
              <span className="live-label">Sıcaklık</span>
            </div>
            <div className="live-data-item">
              <span className="live-icon">💧</span>
              <span className="live-value">{sensorData.waterLevel}%</span>
              <span className="live-label">Su Seviyesi</span>
            </div>
            <div className="live-data-item">
              <span className="live-icon">🥚</span>
              <span className="live-value">{cooking.eggCount}</span>
              <span className="live-label">Yumurta</span>
            </div>
          </div>

          <button className="stop-btn" onClick={stopCooking}>
            ⏹ Pişirmeyi Durdur
          </button>
        </div>
      ) : (
        /* Setup View */
        <div className="cooking-setup stagger-children">
          <h2 className="setup-title">Pişirme Ayarları</h2>

          {/* Preset Selection - Gestalt: Similarity */}
          <div className="setup-section">
            <h3 className="setup-label">Pişirme Modu</h3>
            <div className="preset-selector">
              {COOKING_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  className={`preset-option ${selectedPreset?.id === preset.id ? 'preset-selected' : ''}`}
                  onClick={() => setPreset(preset)}
                  disabled={!isConnected}
                >
                  <div className="preset-option-accent" style={{ background: preset.gradient }} />
                  <span className="preset-option-emoji">{preset.emoji}</span>
                  <span className="preset-option-name">{preset.name}</span>
                  <span className="preset-option-desc">{preset.description}</span>
                  <div className="preset-option-details">
                    <span>🌡️ {preset.temperature}°C</span>
                    <span>⏱ {Math.round(preset.duration / 60)} dk</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Custom Settings */}
          {selectedPreset?.id === 'custom' && (
            <div className="setup-section custom-settings animate-fade-in">
              <h3 className="setup-label">Özel Ayarlar</h3>
              <div className="custom-controls">
                <div className="custom-field">
                  <label>Sıcaklık: {customTemp}°C</label>
                  <input
                    type="range"
                    min="60"
                    max="100"
                    value={customTemp}
                    onChange={(e) => setCustomTemp(Number(e.target.value))}
                    className="custom-slider"
                  />
                  <div className="slider-labels">
                    <span>60°C</span>
                    <span>100°C</span>
                  </div>
                </div>
                <div className="custom-field">
                  <label>Süre: {Math.round(customDuration / 60)} dakika</label>
                  <input
                    type="range"
                    min="60"
                    max="900"
                    step="30"
                    value={customDuration}
                    onChange={(e) => setCustomDuration(Number(e.target.value))}
                    className="custom-slider"
                  />
                  <div className="slider-labels">
                    <span>1 dk</span>
                    <span>15 dk</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Egg Count - Gestalt: Proximity */}
          <div className="setup-section">
            <h3 className="setup-label">Yumurta Sayısı</h3>
            <div className="egg-counter">
              {EGG_COUNTS.map((count) => (
                <button
                  key={count}
                  className={`egg-btn ${cooking.eggCount === count ? 'egg-btn-active' : ''}`}
                  onClick={() => setEggCount(count)}
                  disabled={!isConnected}
                >
                  {count}
                </button>
              ))}
            </div>
          </div>

          {/* Start Button */}
          <button
            className="start-btn"
            onClick={handleStartCooking}
            disabled={!isConnected || !selectedPreset}
          >
            <span className="start-btn-icon">🍳</span>
            <span>Pişirmeye Başla</span>
          </button>

          {!isConnected && (
            <p className="setup-warning">⚠️ Pişirmeye başlamak için önce cihaza bağlanın.</p>
          )}
        </div>
      )}
    </div>
  );
}
