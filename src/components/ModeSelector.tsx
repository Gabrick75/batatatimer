import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Coffee, Sunset } from 'lucide-react';
import type { TimerMode } from '../types';

interface ModeSelectorProps {
  mode: TimerMode;
  onSelectMode: (mode: TimerMode) => void;
  batataTheme: boolean;
}

export const ModeSelector: React.FC<ModeSelectorProps> = ({
  mode,
  onSelectMode,
  batataTheme,
}) => {
  const modes: { id: TimerMode; label: string; icon: React.ReactNode }[] = [
    { id: 'focus', label: 'Focus', icon: <Brain className="w-4 h-4" /> },
    { id: 'shortBreak', label: 'Short Break', icon: <Coffee className="w-4 h-4" /> },
    { id: 'longBreak', label: 'Long Break', icon: <Sunset className="w-4 h-4" /> },
  ];

  const activeColorClass = batataTheme
    ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/25'
    : 'bg-rose-500 text-white shadow-lg shadow-rose-500/25';

  return (
    <div className="w-full max-w-sm mx-auto my-4 p-1.5 apple-glass rounded-2xl flex items-center justify-between relative shadow-inner">
      {modes.map((m) => {
        const isActive = mode === m.id;
        return (
          <button
            key={m.id}
            onClick={() => onSelectMode(m.id)}
            className={`apple-btn relative z-10 flex-1 py-2 px-3 rounded-xl flex items-center justify-center space-x-2 text-xs sm:text-sm font-medium transition-colors duration-200 select-none ${
              isActive
                ? 'text-gray-900 dark:text-white font-semibold'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200'
            }`}
          >
            {/* Animated Pill Background */}
            {isActive && (
              <motion.div
                layoutId="modePill"
                className={`absolute inset-0 rounded-xl ${activeColorClass}`}
                transition={{
                  type: 'spring',
                  stiffness: 400,
                  damping: 30,
                  mass: 0.8,
                }}
              />
            )}
            <span className="relative z-10 flex items-center gap-1.5">
              {m.icon}
              <span>{m.label}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
};
