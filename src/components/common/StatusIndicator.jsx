import './StatusIndicator.css';
import { getStateLabel, getStateColor } from '../../utils/helpers';

export default function StatusIndicator({ state, wifiStrength = 0, compact = false }) {
  const color = getStateColor(state);
  const label = getStateLabel(state);

  const isActive = ['cooking', 'preheating'].includes(state);
  const isConnected = !['disconnected', 'error'].includes(state);

  return (
    <div className={`status-indicator ${compact ? 'status-compact' : ''}`}>
      <div className="status-dot-wrapper">
        <span
          className={`status-dot ${isActive ? 'status-dot-active' : ''}`}
          style={{ backgroundColor: color }}
        />
        {isActive && (
          <span className="status-dot-ping" style={{ borderColor: color }} />
        )}
      </div>
      <span className="status-label" style={{ color }}>{label}</span>
      {isConnected && !compact && (
        <span className="status-wifi">
          <WifiIcon strength={wifiStrength} />
        </span>
      )}
    </div>
  );
}

function WifiIcon({ strength }) {
  const bars = strength > 80 ? 4 : strength > 60 ? 3 : strength > 30 ? 2 : 1;
  return (
    <svg width="16" height="14" viewBox="0 0 16 14" fill="none" className="wifi-icon">
      {[0, 1, 2, 3].map((i) => (
        <rect
          key={i}
          x={i * 4}
          y={14 - (i + 1) * 3}
          width="3"
          height={(i + 1) * 3}
          rx="1"
          fill={i < bars ? 'var(--color-success)' : 'var(--bg-tertiary)'}
          className="wifi-bar"
        />
      ))}
    </svg>
  );
}
