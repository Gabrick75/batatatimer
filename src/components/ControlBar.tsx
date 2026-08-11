import React from 'react';
import { Play, Pause, SkipForward, RotateCcw } from 'lucide-react';

interface ControlBarProps {
  isRunning: boolean;
  onToggle: () => void;
  onReset: () => void;
  onSkip: () => void;
  batataTheme: boolean;
}

export const ControlBar: React.FC<ControlBarProps> = ({
  isRunning,
  onToggle,
  onReset,
  onSkip,
  batataTheme,
}) => {
  const accentColorClass = batataTheme
    ? 'bg-amber-500 hover:bg-amber-600 shadow-amber-500/25 ring-amber-400'
    : 'bg-rose-500 hover:bg-rose-600 shadow-rose-500/25 ring-rose-400';

  return (
    <div className="w-full max-w-xs mx-auto my-4 flex items-center justify-center space-x-5 select-none">
      
      {/* Reset Button */}
      <button
        onClick={onReset}
        title="Reset Timer"
        className="apple-btn p-3.5 rounded-2xl bg-gray-200/60 dark:bg-gray-800/60 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700/80 border border-black/5 dark:border-white/5 shadow-sm"
      >
        <RotateCcw className="w-5 h-5" />
      </button>

      {/* Main Play/Pause Button */}
      <button
        onClick={onToggle}
        title={isRunning ? 'Pause' : 'Start'}
        className={`apple-btn p-5 rounded-3xl text-white shadow-xl flex items-center justify-center transition-all focus:outline-none focus:ring-4 focus:ring-opacity-40 ${accentColorClass}`}
      >
        {isRunning ? (
          <Pause className="w-7 h-7 fill-current" />
        ) : (
          <Play className="w-7 h-7 fill-current ml-0.5" />
        )}
      </button>

      {/* Skip Button */}
      <button
        onClick={onSkip}
        title="Skip Current Session"
        className="apple-btn p-3.5 rounded-2xl bg-gray-200/60 dark:bg-gray-800/60 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700/80 border border-black/5 dark:border-white/5 shadow-sm"
      >
        <SkipForward className="w-5 h-5" />
      </button>

    </div>
  );
};
