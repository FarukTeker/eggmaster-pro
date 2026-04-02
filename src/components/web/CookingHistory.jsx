import { COOKING_HISTORY_MOCK, COOKING_PRESETS } from '../../services/cookingPresets';
import { formatDate } from '../../utils/helpers';
import './CookingHistory.css';

export default function CookingHistory() {
  const getPreset = (id) => COOKING_PRESETS.find(p => p.id === id) || COOKING_PRESETS[0];

  return (
    <div className="cooking-history stagger-children">
      <h2 className="history-title">Pişirme Geçmişi</h2>

      {/* Stats summary */}
      <div className="history-stats">
        <div className="stat-card glass-card">
          <span className="stat-value">{COOKING_HISTORY_MOCK.length}</span>
          <span className="stat-label">Toplam Pişirme</span>
        </div>
        <div className="stat-card glass-card">
          <span className="stat-value">
            {(COOKING_HISTORY_MOCK.reduce((a, b) => a + b.rating, 0) / COOKING_HISTORY_MOCK.length).toFixed(1)}
          </span>
          <span className="stat-label">Ort. Puan</span>
        </div>
        <div className="stat-card glass-card">
          <span className="stat-value">{COOKING_HISTORY_MOCK.reduce((a, b) => a + b.eggCount, 0)}</span>
          <span className="stat-label">Toplam Yumurta</span>
        </div>
      </div>

      {/* History list */}
      <div className="history-list">
        {COOKING_HISTORY_MOCK.map((item) => {
          const preset = getPreset(item.preset);
          return (
            <div key={item.id} className="history-item glass-card">
              <div className="history-icon" style={{ background: preset.gradient }}>
                {preset.emoji}
              </div>
              <div className="history-info">
                <span className="history-name">{preset.name}</span>
                <span className="history-date">{formatDate(item.date)}</span>
              </div>
              <div className="history-meta">
                <span className="history-eggs">🥚 {item.eggCount}</span>
                <span className="history-result">{item.result}</span>
              </div>
              <div className="history-rating">
                {'⭐'.repeat(item.rating)}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
