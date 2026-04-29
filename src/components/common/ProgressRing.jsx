import './ProgressRing.css';

export default function ProgressRing({
  progress = 0,
  size = 120,
  strokeWidth = 8,
  color = '#F59E0B',
  bgColor = 'rgba(255,255,255,0.08)',
  children,
  showGlow = false,
  className = '',
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;
  const isDefaultColor = color === '#F59E0B';
  const gradientId = `ring-gradient-${size}`;

  return (
    <div className={`progress-ring-container ${className}`} style={{ width: size, height: size }}>
      <svg
        className={`progress-ring-svg ${showGlow ? 'progress-ring-glow' : ''}`}
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
      >
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>
        </defs>

        {/* Background track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={bgColor}
          strokeWidth={strokeWidth}
        />
        {/* Progress arc */}
        <circle
          className="progress-ring-progress"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={isDefaultColor ? `url(#${gradientId})` : color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
        {/* Leading dot */}
        {progress > 2 && (
          <circle
            cx={size / 2 + radius * Math.cos((2 * Math.PI * progress) / 100 - Math.PI / 2)}
            cy={size / 2 + radius * Math.sin((2 * Math.PI * progress) / 100 - Math.PI / 2)}
            r={strokeWidth / 2 + 1}
            fill="#FBBF24"
            style={{ filter: 'drop-shadow(0 0 6px #F59E0B)' }}
          />
        )}
      </svg>
      {children && (
        <div className="progress-ring-content">
          {children}
        </div>
      )}
    </div>
  );
}
