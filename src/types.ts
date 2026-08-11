export type TimerMode = 'focus' | 'shortBreak' | 'longBreak';

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  estimatedPomodoros: number;
  completedPomodoros: number;
  createdAt: number;
}

export interface Settings {
  focusDuration: number;     // in minutes
  shortBreakDuration: number;// in minutes
  longBreakDuration: number; // in minutes
  longBreakInterval: number; // number of focus sessions before long break
  autoStartBreaks: boolean;
  autoStartPomodoros: boolean;
  soundEnabled: boolean;
  ambientSound: 'none' | 'rain' | 'waves' | 'brown' | 'drone';
  ambientVolume: number;
  batataTheme: boolean;      // 'batata' amber vs 'tomato' crimson
}

export interface Stats {
  todayFocusMinutes: number;
  todayCompletedCount: number;
  currentStreak: number;
  lastActiveDate: string; // YYYY-MM-DD
  history: { [date: string]: number }; // YYYY-MM-DD -> completed pomodoros
}
