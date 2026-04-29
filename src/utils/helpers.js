export function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

export function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('tr-TR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function getWifiIcon(strength) {
  if (strength >= 80) return '📶';
  if (strength >= 50) return '📶';
  if (strength >= 20) return '📶';
  return '📡';
}

export function getWifiLabel(strength) {
  if (strength >= 80) return 'Güçlü';
  if (strength >= 50) return 'Orta';
  if (strength >= 20) return 'Zayıf';
  return 'Yok';
}

export function getStateLabel(state) {
  const labels = {
    idle: 'Hazır',
    connecting: 'Bağlanıyor...',
    connected: 'Bağlı',
    preheating: 'Isıtılıyor...',
    cooking: 'Pişiriliyor',
    done: 'Tamamlandı!',
    error: 'Hata',
    disconnected: 'Bağlı Değil',
  };
  return labels[state] || state;
}

export function getStateColor(state) {
  const colors = {
    idle: 'var(--text-secondary)',
    connecting: 'var(--color-warning)',
    connected: 'var(--color-success)',
    preheating: 'var(--color-warning)',
    cooking: 'var(--color-primary)',
    done: 'var(--color-success)',
    error: 'var(--color-error)',
    disconnected: 'var(--text-muted)',
  };
  return colors[state] || 'var(--text-secondary)';
}

export function getTemperatureColor(temp) {
  if (temp < 40) return '#3B82F6';
  if (temp < 60) return '#6366F1';
  if (temp < 80) return '#F59E0B';
  if (temp < 95) return '#F97316';
  return '#EF4444';
}

export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}
