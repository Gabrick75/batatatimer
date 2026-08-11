import { useState, useEffect, useRef } from 'react';
import { Header } from './components/Header';
import { ModeSelector } from './components/ModeSelector';
import { TimerRing } from './components/TimerRing';
import { ControlBar } from './components/ControlBar';
import { TaskList } from './components/TaskList';
import { AmbientSoundPicker } from './components/AmbientSoundPicker';
import { SettingsSheet } from './components/SettingsSheet';
import { StatsSheet } from './components/StatsSheet';

import type { TimerMode, Task, Settings, Stats } from './types';
import { soundManager } from './utils/audio';
import {
  getStoredSettings,
  saveStoredSettings,
  getStoredTasks,
  saveStoredTasks,
  getStoredStats,
  saveStoredStats,
  getTodayKey,
} from './utils/storage';

import { Maximize2, Minimize2 } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function App() {
  // Persistence states
  const [settings, setSettings] = useState<Settings>(getStoredSettings);
  const [tasks, setTasks] = useState<Task[]>(getStoredTasks);
  const [stats, setStats] = useState<Stats>(getStoredStats);

  // Sheet Overlays
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isStatsOpen, setIsStatsOpen] = useState(false);
  const [isMinimalMode, setIsMinimalMode] = useState(false);

  // Timer Core States
  const [mode, setMode] = useState<TimerMode>('focus');
  const [isRunning, setIsRunning] = useState(false);
  const [secondsRemaining, setSecondsRemaining] = useState(() => settings.focusDuration * 60);
  const [totalSeconds, setTotalSeconds] = useState(() => settings.focusDuration * 60);
  const [sessionCount, setSessionCount] = useState(0);

  // Track ticking with high accuracy using requestAnimationFrame or precise intervals
  const timerRef = useRef<any>(null);

  // Synchronize initial ambient audio volume and mute with SoundManager
  useEffect(() => {
    soundManager.setMuted(!settings.soundEnabled);
  }, [settings.soundEnabled]);

  // Handle local state updates + storage
  const handleUpdateSettings = (newSettings: Settings) => {
    setSettings(newSettings);
    saveStoredSettings(newSettings);
    
    // If timer is not running, adjust current duration immediately to match new duration settings
    if (!isRunning) {
      const mins =
        mode === 'focus'
          ? newSettings.focusDuration
          : mode === 'shortBreak'
          ? newSettings.shortBreakDuration
          : newSettings.longBreakDuration;
      setSecondsRemaining(mins * 60);
      setTotalSeconds(mins * 60);
    }
  };

  // Timer Core logic
  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setSecondsRemaining((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current!);
            handleTimerCompletion();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRunning, mode, settings]);

  // Synchronize page title with timer countdown
  useEffect(() => {
    const mins = Math.floor(secondsRemaining / 60);
    const secs = secondsRemaining % 60;
    const formatted = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    const modeLabel = mode === 'focus' ? 'Focus' : mode === 'shortBreak' ? 'Short Break' : 'Long Break';
    document.title = isRunning ? `(${formatted}) ${modeLabel} | Batata` : `Batata - Fluid Pomodoro`;
  }, [secondsRemaining, isRunning, mode]);

  // Complete a timer block
  const handleTimerCompletion = () => {
    setIsRunning(false);
    soundManager.playCompletion();

    // Stats updates
    const today = getTodayKey();
    const updatedStats = { ...stats };

    if (mode === 'focus') {
      // Award completed focus minutes and completed counts
      const focusMinutesAwarded = settings.focusDuration;
      updatedStats.todayFocusMinutes += focusMinutesAwarded;
      updatedStats.todayCompletedCount += 1;
      
      // Update history
      updatedStats.history[today] = (updatedStats.history[today] || 0) + 1;

      // Celebrate!
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: settings.batataTheme ? ['#fbbf24', '#f59e0b', '#d97706'] : ['#f43f5e', '#e11d48', '#be123c'],
      });

      // Increment active task completed pomodoro
      const activeTask = tasks.find((t) => !t.completed);
      if (activeTask) {
        handleIncrementTaskPomo(activeTask.id);
      }

      setSessionCount((prev) => prev + 1);
    }

    // Save stats immediately
    setStats(updatedStats);
    saveStoredStats(updatedStats);

    // Auto navigate to next mode state
    determineNextMode();
  };

  const determineNextMode = () => {
    if (mode === 'focus') {
      const completedFocusSessions = sessionCount + 1; // plus this newly finished one
      const isLongBreakDue = completedFocusSessions % settings.longBreakInterval === 0;
      
      const nextMode = isLongBreakDue ? 'longBreak' : 'shortBreak';
      const duration = nextMode === 'longBreak' ? settings.longBreakDuration : settings.shortBreakDuration;
      
      setMode(nextMode);
      setSecondsRemaining(duration * 60);
      setTotalSeconds(duration * 60);

      if (settings.autoStartBreaks) {
        setTimeout(() => {
          setIsRunning(true);
          soundManager.playStart();
        }, 1500);
      }
    } else {
      // Break session completed
      setMode('focus');
      setSecondsRemaining(settings.focusDuration * 60);
      setTotalSeconds(settings.focusDuration * 60);

      if (settings.autoStartPomodoros) {
        setTimeout(() => {
          setIsRunning(true);
          soundManager.playStart();
        }, 1500);
      }
    }
  };

  // UI Handlers
  const handleSelectMode = (newMode: TimerMode) => {
    setIsRunning(false);
    setMode(newMode);
    
    const mins =
      newMode === 'focus'
        ? settings.focusDuration
        : newMode === 'shortBreak'
        ? settings.shortBreakDuration
        : settings.longBreakDuration;
    
    setSecondsRemaining(mins * 60);
    setTotalSeconds(mins * 60);
    soundManager.playTick();
  };

  const handleAdjustTime = (deltaMinutes: number) => {
    setSecondsRemaining((prev) => {
      const currentMins = Math.floor(prev / 60);
      const newMins = Math.max(1, Math.min(60, currentMins + deltaMinutes));
      const finalSecs = newMins * 60;
      setTotalSeconds(finalSecs);
      return finalSecs;
    });
  };

  const handleSetTimeMinutes = (minutes: number) => {
    const finalSecs = minutes * 60;
    setSecondsRemaining(finalSecs);
    setTotalSeconds(finalSecs);
  };

  const handleToggleTimer = () => {
    if (isRunning) {
      setIsRunning(false);
      soundManager.playPause();
    } else {
      setIsRunning(true);
      soundManager.playStart();
    }
  };

  const handleResetTimer = () => {
    setIsRunning(false);
    const mins =
      mode === 'focus'
        ? settings.focusDuration
        : mode === 'shortBreak'
        ? settings.shortBreakDuration
        : settings.longBreakDuration;
    setSecondsRemaining(mins * 60);
    setTotalSeconds(mins * 60);
    soundManager.playPause();
  };

  const handleSkipSession = () => {
    soundManager.playTick();
    determineNextMode();
  };

  // Tasks handlers
  const handleAddTask = (title: string, estPomodoros: number) => {
    const newTask: Task = {
      id: Math.random().toString(36).substr(2, 9),
      title,
      completed: false,
      estimatedPomodoros: estPomodoros,
      completedPomodoros: 0,
      createdAt: Date.now(),
    };
    const newTasks = [...tasks, newTask];
    setTasks(newTasks);
    saveStoredTasks(newTasks);
  };

  const handleToggleTask = (id: string) => {
    const newTasks = tasks.map((t) => {
      if (t.id === id) {
        return { ...t, completed: !t.completed };
      }
      return t;
    });
    setTasks(newTasks);
    saveStoredTasks(newTasks);
  };

  const handleIncrementTaskPomo = (id: string) => {
    const newTasks = tasks.map((t) => {
      if (t.id === id) {
        return { ...t, completedPomodoros: Math.min(10, t.completedPomodoros + 1) };
      }
      return t;
    });
    setTasks(newTasks);
    saveStoredTasks(newTasks);
  };

  const handleDecrementTaskPomo = (id: string) => {
    const newTasks = tasks.map((t) => {
      if (t.id === id) {
        return { ...t, completedPomodoros: Math.max(0, t.completedPomodoros - 1) };
      }
      return t;
    });
    setTasks(newTasks);
    saveStoredTasks(newTasks);
  };

  const handleDeleteTask = (id: string) => {
    const newTasks = tasks.filter((t) => t.id !== id);
    setTasks(newTasks);
    saveStoredTasks(newTasks);
  };

  // Keyboard shortcut configuration
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent shortcut interference inside text inputs
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      switch (e.code) {
        case 'Space':
          e.preventDefault();
          handleToggleTimer();
          break;
        case 'Escape':
          e.preventDefault();
          handleResetTimer();
          break;
        case 'KeyS':
          e.preventDefault();
          handleSkipSession();
          break;
        case 'KeyM':
          e.preventDefault();
          handleUpdateSettings({ ...settings, soundEnabled: !settings.soundEnabled });
          break;
        case 'KeyF':
          e.preventDefault();
          soundManager.playTick();
          setIsMinimalMode((prev) => !prev);
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isRunning, mode, settings, sessionCount, tasks, stats]);

  const appBgGradient = settings.batataTheme
    ? 'from-amber-50/70 via-orange-50/50 to-amber-100/30 dark:from-amber-950/20 dark:via-gray-950 dark:to-orange-950/20'
    : 'from-rose-50/70 via-red-50/50 to-rose-100/30 dark:from-rose-950/20 dark:via-gray-950 dark:to-rose-950/20';

  return (
    <div className={`min-h-screen w-full bg-gradient-to-br ${appBgGradient} transition-colors duration-1000 flex flex-col items-center justify-start text-gray-800 dark:text-gray-100 overflow-x-hidden relative pb-10`}>
      
      {/* Dynamic Header */}
      {!isMinimalMode && (
        <Header
          settings={settings}
          onUpdateSettings={handleUpdateSettings}
          onOpenSettings={() => setIsSettingsOpen(true)}
          onOpenStats={() => setIsStatsOpen(true)}
          completedTodayCount={stats.todayCompletedCount}
        />
      )}

      {/* Main Container */}
      <main className="w-full max-w-4xl px-4 flex flex-col items-center mt-2 sm:mt-6">
        
        {/* Minimal mode toggle handle */}
        <div className="w-full flex justify-end mb-2 pr-2 sm:pr-6">
          <button
            onClick={() => {
              soundManager.playTick();
              setIsMinimalMode(!isMinimalMode);
            }}
            title={isMinimalMode ? 'Exit Immersive Mode' : 'Immersive Focus Mode'}
            className="apple-btn flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/15 text-xs font-semibold text-gray-500 dark:text-gray-300"
          >
            {isMinimalMode ? (
              <>
                <Minimize2 className="w-3.5 h-3.5" />
                <span>Show Dashboard</span>
              </>
            ) : (
              <>
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Focus Focus</span>
              </>
            )}
          </button>
        </div>

        {/* Dynamic Split Layout or Stacked */}
        <div className={`w-full flex flex-col ${isMinimalMode ? 'items-center justify-center min-h-[70vh]' : 'lg:flex-row gap-6 items-stretch justify-center'}`}>
          
          {/* LEFT COLUMN: Timer Card */}
          <div className={`flex-1 flex flex-col items-center justify-center ${isMinimalMode ? '' : 'max-w-md'}`}>
            <div className={`w-full text-center ${isMinimalMode ? '' : 'apple-card rounded-[32px] p-6 shadow-sm'}`}>
              
              {!isMinimalMode && (
                <ModeSelector
                  mode={mode}
                  onSelectMode={handleSelectMode}
                  batataTheme={settings.batataTheme}
                />
              )}

              <TimerRing
                totalSeconds={totalSeconds}
                secondsRemaining={secondsRemaining}
                isRunning={isRunning}
                batataTheme={settings.batataTheme}
                onAdjustTime={handleAdjustTime}
                onSetTimeMinutes={handleSetTimeMinutes}
                sessionCount={sessionCount}
                longBreakInterval={settings.longBreakInterval}
              />

              <ControlBar
                isRunning={isRunning}
                onToggle={handleToggleTimer}
                onReset={handleResetTimer}
                onSkip={handleSkipSession}
                batataTheme={settings.batataTheme}
              />
            </div>
          </div>

          {/* RIGHT COLUMN: Tasks, Ambience, details (Only visible when not minimal) */}
          {!isMinimalMode && (
            <div className="flex-1 max-w-md flex flex-col justify-start space-y-6">
              {/* Task list panel */}
              <TaskList
                tasks={tasks}
                onAddTask={handleAddTask}
                onToggleTask={handleToggleTask}
                onIncrementTaskPomo={handleIncrementTaskPomo}
                onDecrementTaskPomo={handleDecrementTaskPomo}
                onDeleteTask={handleDeleteTask}
                batataTheme={settings.batataTheme}
              />

              {/* Ambient Soundscape selector panel */}
              <AmbientSoundPicker
                currentSound={settings.ambientSound}
                volume={settings.ambientVolume}
                onSelectSound={(sound) => handleUpdateSettings({ ...settings, ambientSound: sound })}
                onVolumeChange={(volume) => handleUpdateSettings({ ...settings, ambientVolume: volume })}
                batataTheme={settings.batataTheme}
              />
            </div>
          )}
        </div>

        {/* Keyboard Quick Guide panel when not minimal */}
        {!isMinimalMode && (
          <div className="w-full max-w-sm text-center text-[10px] text-gray-400 dark:text-gray-500 mt-10 p-3 bg-black/[0.02] dark:bg-white/[0.02] rounded-2xl">
            <span className="font-semibold block mb-1">Keyboard Shortcuts</span>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-left max-w-[240px] mx-auto font-mono">
              <div>[Space] Play/Pause</div>
              <div>[Esc] Reset</div>
              <div>[S] Skip Session</div>
              <div>[M] Mute Sound</div>
              <div>[F] Immersive Focus</div>
            </div>
          </div>
        )}

      </main>

      {/* Settings Sliding Sheet Overlay */}
      <SettingsSheet
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        onSave={handleUpdateSettings}
      />

      {/* Analytics Sliding Sheet Overlay */}
      <StatsSheet
        isOpen={isStatsOpen}
        onClose={() => setIsStatsOpen(false)}
        stats={stats}
        settings={settings}
      />

    </div>
  );
}
