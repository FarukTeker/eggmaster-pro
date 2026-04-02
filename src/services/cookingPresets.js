/* Cooking presets for the EggMaster Pro */

export const COOKING_PRESETS = [
  {
    id: 'soft',
    name: 'Rafadan',
    nameEn: 'Soft Boiled',
    emoji: '🥚',
    duration: 270, // seconds (4.5 min)
    temperature: 95,
    description: 'Yumuşak, akışkan sarılı',
    color: '#FBBF24',
    gradient: 'linear-gradient(135deg, #FDE68A, #F59E0B)',
  },
  {
    id: 'medium',
    name: 'Az Pişmiş',
    nameEn: 'Medium Boiled',
    emoji: '🍳',
    duration: 450, // 7.5 min
    temperature: 98,
    description: 'Kremamsı kıvamlı sarılı',
    color: '#FB923C',
    gradient: 'linear-gradient(135deg, #FDBA74, #EA580C)',
  },
  {
    id: 'hard',
    name: 'Tam Pişmiş',
    nameEn: 'Hard Boiled',
    emoji: '🥚',
    duration: 660, // 11 min
    temperature: 100,
    description: 'Sert, tamamen pişmiş',
    color: '#F97316',
    gradient: 'linear-gradient(135deg, #FB923C, #DC2626)',
  },
  {
    id: 'poached',
    name: 'Poşe',
    nameEn: 'Poached',
    emoji: '🍳',
    duration: 240, // 4 min
    temperature: 85,
    description: 'Suda hafif pişmiş',
    color: '#A78BFA',
    gradient: 'linear-gradient(135deg, #C4B5FD, #7C3AED)',
  },
  {
    id: 'custom',
    name: 'Özel',
    nameEn: 'Custom',
    emoji: '⚙️',
    duration: 300,
    temperature: 95,
    description: 'Kendi ayarlarını belirle',
    color: '#6366F1',
    gradient: 'linear-gradient(135deg, #818CF8, #4F46E5)',
  },
];

export const EGG_COUNTS = [1, 2, 3, 4, 5, 6, 7];

export const DEVICE_STATES = {
  IDLE: 'idle',
  CONNECTING: 'connecting',
  CONNECTED: 'connected',
  PREHEATING: 'preheating',
  COOKING: 'cooking',
  DONE: 'done',
  ERROR: 'error',
  DISCONNECTED: 'disconnected',
};

export const COOKING_HISTORY_MOCK = [
  { id: 1, preset: 'soft', eggCount: 3, date: '2026-03-30T08:15:00', rating: 5, result: 'Mükemmel' },
  { id: 2, preset: 'hard', eggCount: 4, date: '2026-03-29T07:30:00', rating: 4, result: 'İyi' },
  { id: 3, preset: 'medium', eggCount: 2, date: '2026-03-28T09:00:00', rating: 5, result: 'Mükemmel' },
  { id: 4, preset: 'poached', eggCount: 1, date: '2026-03-27T08:45:00', rating: 3, result: 'Orta' },
  { id: 5, preset: 'soft', eggCount: 6, date: '2026-03-26T07:00:00', rating: 5, result: 'Mükemmel' },
];
