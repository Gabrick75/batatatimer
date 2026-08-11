import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, RotateCw, Check } from 'lucide-react';
import type { Settings } from '../types';
import { soundManager } from '../utils/audio';

interface SettingsSheetProps {
  isOpen: boolean;
  onClose: () => void;
  settings: Settings;
  onSave: (settings: Settings) => void;
}

export const SettingsSheet: React.FC<SettingsSheetProps> = ({
  isOpen,
  onClose,
  settings,
  onSave,
}) => {
  const handleChange = <K extends keyof Settings>(key: K, value: Settings[K]) => {
    soundManager.playTick();
    onSave({
      ...settings,
      [key]: value,
    });
  };

  const handleReset = () => {
    soundManager.playTick();
    onSave({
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
    });
  };

  const currentThemeColor = settings.batataTheme ? 'amber' : 'rose';

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/30 dark:bg-black/50 backdrop-blur-sm"
          />

          {/* Drawer Sheet */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl border-l border-black/5 dark:border-white/5 shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-black/5 dark:border-white/5">
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Settings</h2>
                <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">Customize your focus environment</p>
              </div>
              <button
                onClick={onClose}
                className="apple-btn p-2 rounded-xl bg-black/5 dark:bg-white/5 text-gray-500 dark:text-gray-400 hover:bg-black/10 dark:hover:bg-white/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6 select-none">
              
              {/* Presets / Durations */}
              <div className="space-y-4">
                <h3 className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                  Timer Durations (Minutes)
                </h3>
                
                <div className="space-y-3 bg-black/5 dark:bg-white/5 p-4 rounded-3xl">
                  {/* Focus duration */}
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-200">Focus Duration</span>
                    <div className="flex items-center space-x-2">
                      <input
                        type="range"
                        min="1"
                        max="60"
                        value={settings.focusDuration}
                        onChange={(e) => handleChange('focusDuration', parseInt(e.target.value))}
                        className={`w-28 sm:w-36 accent-${currentThemeColor}-500`}
                      />
                      <span className="text-sm font-bold tabular-nums text-gray-900 dark:text-white w-10 text-right">
                        {settings.focusDuration}m
                      </span>
                    </div>
                  </div>

                  {/* Short break */}
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-200">Short Break</span>
                    <div className="flex items-center space-x-2">
                      <input
                        type="range"
                        min="1"
                        max="30"
                        value={settings.shortBreakDuration}
                        onChange={(e) => handleChange('shortBreakDuration', parseInt(e.target.value))}
                        className={`w-28 sm:w-36 accent-${currentThemeColor}-500`}
                      />
                      <span className="text-sm font-bold tabular-nums text-gray-900 dark:text-white w-10 text-right">
                        {settings.shortBreakDuration}m
                      </span>
                    </div>
                  </div>

                  {/* Long break */}
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-200">Long Break</span>
                    <div className="flex items-center space-x-2">
                      <input
                        type="range"
                        min="1"
                        max="45"
                        value={settings.longBreakDuration}
                        onChange={(e) => handleChange('longBreakDuration', parseInt(e.target.value))}
                        className={`w-28 sm:w-36 accent-${currentThemeColor}-500`}
                      />
                      <span className="text-sm font-bold tabular-nums text-gray-900 dark:text-white w-10 text-right">
                        {settings.longBreakDuration}m
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Intervals */}
              <div className="space-y-3">
                <h3 className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                  Long Break Frequency
                </h3>
                <div className="flex items-center justify-between bg-black/5 dark:bg-white/5 p-4 rounded-3xl">
                  <div className="flex flex-col text-left">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-200">Long Break Interval</span>
                    <span className="text-[11px] text-gray-400 dark:text-gray-500">Focus sessions before long break</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input
                      type="range"
                      min="1"
                      max="8"
                      value={settings.longBreakInterval}
                      onChange={(e) => handleChange('longBreakInterval', parseInt(e.target.value))}
                      className={`w-24 accent-${currentThemeColor}-500`}
                    />
                    <span className="text-sm font-bold text-gray-900 dark:text-white w-6 text-right">
                      {settings.longBreakInterval}
                    </span>
                  </div>
                </div>
              </div>

              {/* Toggles */}
              <div className="space-y-3">
                <h3 className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                  Flow Toggles
                </h3>
                <div className="bg-black/5 dark:bg-white/5 p-4 rounded-3xl space-y-4">
                  {/* Auto Start Breaks */}
                  <div className="flex items-center justify-between">
                    <div className="flex flex-col text-left">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-200">Auto Start Breaks</span>
                      <span className="text-[11px] text-gray-400 dark:text-gray-500">Automatically begin rest sessions</span>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.autoStartBreaks}
                        onChange={(e) => handleChange('autoStartBreaks', e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className={`w-11 h-6 bg-gray-300 dark:bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-${currentThemeColor}-500`} />
                    </label>
                  </div>

                  {/* Auto Start Pomodoros */}
                  <div className="flex items-center justify-between">
                    <div className="flex flex-col text-left">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-200">Auto Start Focus</span>
                      <span className="text-[11px] text-gray-400 dark:text-gray-500">Start focus periods when break ends</span>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.autoStartPomodoros}
                        onChange={(e) => handleChange('autoStartPomodoros', e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className={`w-11 h-6 bg-gray-300 dark:bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-${currentThemeColor}-500`} />
                    </label>
                  </div>

                  {/* Sound Toggle */}
                  <div className="flex items-center justify-between">
                    <div className="flex flex-col text-left">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-200">Interactive Sounds</span>
                      <span className="text-[11px] text-gray-400 dark:text-gray-500">Audio feedback on UI events</span>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={settings.soundEnabled}
                        onChange={(e) => handleChange('soundEnabled', e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className={`w-11 h-6 bg-gray-300 dark:bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-${currentThemeColor}-500`} />
                    </label>
                  </div>
                </div>
              </div>

              {/* Theme Settings */}
              <div className="space-y-3">
                <h3 className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                  Visual Theme
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {/* Batata Theme */}
                  <button
                    onClick={() => handleChange('batataTheme', true)}
                    className={`apple-btn p-4 rounded-3xl flex flex-col items-center border transition-all ${
                      settings.batataTheme
                        ? 'bg-amber-500/10 border-amber-500/40 text-amber-700 dark:text-amber-400 font-semibold'
                        : 'bg-black/5 dark:bg-white/5 border-transparent text-gray-600 dark:text-gray-400'
                    }`}
                  >
                    <span className="text-2xl mb-1">🥔</span>
                    <span className="text-xs">Golden Batata</span>
                    {settings.batataTheme && <Check className="w-3.5 h-3.5 mt-1 text-amber-600 dark:text-amber-400" />}
                  </button>

                  {/* Tomato Theme */}
                  <button
                    onClick={() => handleChange('batataTheme', false)}
                    className={`apple-btn p-4 rounded-3xl flex flex-col items-center border transition-all ${
                      !settings.batataTheme
                        ? 'bg-rose-500/10 border-rose-500/40 text-rose-700 dark:text-rose-400 font-semibold'
                        : 'bg-black/5 dark:bg-white/5 border-transparent text-gray-600 dark:text-gray-400'
                    }`}
                  >
                    <span className="text-2xl mb-1">🍅</span>
                    <span className="text-xs">Red Pomodoro</span>
                    {!settings.batataTheme && <Check className="w-3.5 h-3.5 mt-1 text-rose-600 dark:text-rose-400" />}
                  </button>
                </div>
              </div>

            </div>

            {/* Footer */}
            <div className="px-6 py-4 bg-black/5 dark:bg-white/5 border-t border-black/5 dark:border-white/5 flex items-center justify-between">
              <button
                onClick={handleReset}
                className="apple-btn flex items-center space-x-1.5 px-3 py-2 text-xs font-semibold text-rose-500 hover:bg-rose-500/10 rounded-xl"
              >
                <RotateCw className="w-3.5 h-3.5" />
                <span>Reset Defaults</span>
              </button>
              <button
                onClick={onClose}
                className={`apple-btn px-5 py-2 text-xs font-semibold rounded-xl text-white ${
                  settings.batataTheme ? 'bg-amber-500' : 'bg-rose-500'
                }`}
              >
                Done
              </button>
            </div>

          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
