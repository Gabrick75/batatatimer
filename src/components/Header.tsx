import React from 'react';
import { Settings as SettingsIcon, BarChart2, Volume2, VolumeX, Sparkles } from 'lucide-react';
import type { Settings } from '../types';

interface HeaderProps {
  settings: Settings;
  onUpdateSettings: (newSettings: Settings) => void;
  onOpenSettings: () => void;
  onOpenStats: () => void;
  completedTodayCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  settings,
  onUpdateSettings,
  onOpenSettings,
  onOpenStats,
  completedTodayCount,
}) => {
  const toggleMute = () => {
    onUpdateSettings({
      ...settings,
      soundEnabled: !settings.soundEnabled,
    });
  };

  return (
    <header className="sticky top-0 z-30 w-full px-4 py-3 sm:px-6">
      <div className="max-w-4xl mx-auto flex items-center justify-between apple-glass rounded-2xl px-4 py-2.5 shadow-sm transition-all duration-300">
        
        {/* Brand Logo & Title */}
        <div className="flex items-center space-x-2.5">
          <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-white shadow-md transition-transform duration-200 active:scale-95 ${
            settings.batataTheme
              ? 'bg-gradient-to-tr from-amber-600 via-amber-500 to-yellow-400 shadow-amber-500/20'
              : 'bg-gradient-to-tr from-red-600 via-rose-500 to-orange-400 shadow-red-500/20'
          }`}>
            <span className="text-lg select-none">
              {settings.batataTheme ? '🥔' : '🍅'}
            </span>
          </div>
          <div className="flex flex-col text-left select-none">
            <span className="font-semibold text-base tracking-tight text-gray-900 dark:text-white flex items-center gap-1.5">
              Batata
              {settings.batataTheme && (
                <span className="text-[10px] font-medium bg-amber-500/10 text-amber-700 dark:text-amber-300 dark:bg-amber-400/20 px-1.5 py-0.5 rounded-full border border-amber-500/20">
                  Golden
                </span>
              )}
            </span>
            <span className="text-[11px] text-gray-500 dark:text-gray-400 font-normal">
              Fluid Pomodoro
            </span>
          </div>
        </div>

        {/* Counter Badge & Actions */}
        <div className="flex items-center space-x-2">
          {/* Completed Badge */}
          <button
            onClick={onOpenStats}
            title="View Statistics"
            className="apple-btn flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-black/5 dark:bg-white/10 hover:bg-black/10 dark:hover:bg-white/15 text-xs font-medium text-gray-700 dark:text-gray-200"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>{completedTodayCount} done today</span>
          </button>

          {/* Sound Mute Toggle */}
          <button
            onClick={toggleMute}
            title={settings.soundEnabled ? 'Mute Sounds' : 'Unmute Sounds'}
            className="apple-btn p-2 rounded-xl text-gray-600 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/10"
          >
            {settings.soundEnabled ? (
              <Volume2 className="w-4 h-4" />
            ) : (
              <VolumeX className="w-4 h-4 text-rose-500" />
            )}
          </button>

          {/* Stats Button */}
          <button
            onClick={onOpenStats}
            title="Analytics"
            className="apple-btn p-2 rounded-xl text-gray-600 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/10"
          >
            <BarChart2 className="w-4 h-4" />
          </button>

          {/* Settings Button */}
          <button
            onClick={onOpenSettings}
            title="Settings"
            className="apple-btn p-2 rounded-xl text-gray-600 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/10"
          >
            <SettingsIcon className="w-4 h-4" />
          </button>
        </div>

      </div>
    </header>
  );
};
