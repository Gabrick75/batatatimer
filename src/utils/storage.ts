import type { Settings, Stats, Task } from '../types';

export const DEFAULT_SETTINGS: Settings = {
  focusDuration: 25,
  shortBreakDuration: 5,
  longBreakDuration: 15,
  longBreakInterval: 4,
  autoStartBreaks: false,
  autoStartPomodoros: false,
  soundEnabled: true,
  ambientSound: 'none',
  ambientVolume: 0.4,
  batataTheme: true,
};

const SETTINGS_KEY = 'batata_pomodoro_settings';
const TASKS_KEY = 'batata_pomodoro_tasks';
const STATS_KEY = 'batata_pomodoro_stats';

export function getStoredSettings(): Settings {
  try {
    const data = localStorage.getItem(SETTINGS_KEY);
    return data ? { ...DEFAULT_SETTINGS, ...JSON.parse(data) } : DEFAULT_SETTINGS;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveStoredSettings(settings: Settings): void {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (e) {
    console.error('Failed to save settings:', e);
  }
}

export function getStoredTasks(): Task[] {
  try {
    const data = localStorage.getItem(TASKS_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveStoredTasks(tasks: Task[]): void {
  try {
    localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
  } catch (e) {
    console.error('Failed to save tasks:', e);
  }
}

export function getTodayKey(): string {
  const today = new Date();
  return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
}

export const DEFAULT_STATS: Stats = {
  todayFocusMinutes: 0,
  todayCompletedCount: 0,
  currentStreak: 1,
  lastActiveDate: getTodayKey(),
  history: {},
};

export function getStoredStats(): Stats {
  try {
    const data = localStorage.getItem(STATS_KEY);
    if (!data) return DEFAULT_STATS;
    const stats: Stats = JSON.parse(data);
    const today = getTodayKey();

    // Check if streak needs updating or new day reset
    if (stats.lastActiveDate !== today) {
      const lastDate = new Date(stats.lastActiveDate);
      const currDate = new Date(today);
      const diffTime = Math.abs(currDate.getTime() - lastDate.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays > 2) {
        stats.currentStreak = 0; // streak broken
      }
      stats.todayFocusMinutes = 0;
      stats.todayCompletedCount = 0;
      stats.lastActiveDate = today;
    }
    return stats;
  } catch {
    return DEFAULT_STATS;
  }
}

export function saveStoredStats(stats: Stats): void {
  try {
    localStorage.setItem(STATS_KEY, JSON.stringify(stats));
  } catch (e) {
    console.error('Failed to save stats:', e);
  }
}
