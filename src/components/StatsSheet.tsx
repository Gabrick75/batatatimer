import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Flame, Award, BarChart3, Clock } from 'lucide-react';
import type { Stats, Settings } from '../types';

interface StatsSheetProps {
  isOpen: boolean;
  onClose: () => void;
  stats: Stats;
  settings: Settings;
}

export const StatsSheet: React.FC<StatsSheetProps> = ({
  isOpen,
  onClose,
  stats,
  settings,
}) => {
  const todayKey = new Date().toISOString().split('T')[0];

  // Helper to generate last 7 days keys
  const getPast7Days = () => {
    const arr = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      const label = d.toLocaleDateString('en-US', { weekday: 'short' });
      arr.push({ key, label });
    }
    return arr;
  };

  const past7Days = getPast7Days();
  const maxSessionCount = Math.max(...past7Days.map((d) => stats.history[d.key] || 0), 4);

  const themeEmoji = settings.batataTheme ? '🥔' : '🍅';
  const themeColorClass = settings.batataTheme ? 'bg-amber-500' : 'bg-rose-500';
  const textColorClass = settings.batataTheme ? 'text-amber-500' : 'text-rose-500';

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
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            className="fixed left-0 top-0 bottom-0 z-50 w-full max-w-md bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl border-r border-black/5 dark:border-white/5 shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-black/5 dark:border-white/5">
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Analytics</h2>
                <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">Your continuous focus statistics</p>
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
              
              {/* Highlight Badges */}
              <div className="grid grid-cols-2 gap-4">
                {/* Daily Streak */}
                <div className="apple-card p-4 rounded-3xl flex flex-col items-center justify-center text-center shadow-sm">
                  <div className="w-10 h-10 rounded-2xl bg-orange-500/10 flex items-center justify-center text-orange-500 mb-2">
                    <Flame className="w-6 h-6 fill-current" />
                  </div>
                  <span className="text-2xl font-black text-gray-900 dark:text-white tabular-nums">
                    {stats.currentStreak}
                  </span>
                  <span className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">Day Streak</span>
                </div>

                {/* Focus Minutes */}
                <div className="apple-card p-4 rounded-3xl flex flex-col items-center justify-center text-center shadow-sm">
                  <div className={`w-10 h-10 rounded-2xl bg-black/5 dark:bg-white/5 flex items-center justify-center ${textColorClass} mb-2`}>
                    <Clock className="w-6 h-6" />
                  </div>
                  <span className="text-2xl font-black text-gray-900 dark:text-white tabular-nums">
                    {stats.todayFocusMinutes}m
                  </span>
                  <span className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">Focus Today</span>
                </div>
              </div>

              {/* Today's harvest */}
              <div className="space-y-3">
                <h3 className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                  Today's Harvest
                </h3>
                <div className="apple-card p-5 rounded-3xl text-left flex items-center justify-between">
                  <div className="space-y-1">
                    <span className="text-sm font-semibold text-gray-700 dark:text-gray-200">
                      Completed Sessions
                    </span>
                    <p className="text-xs text-gray-400 dark:text-gray-500">
                      Pomodoros harvested successfully
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-3xl font-black text-gray-900 dark:text-white tabular-nums">
                      {stats.todayCompletedCount}
                    </span>
                    <span className="text-2xl select-none">{themeEmoji}</span>
                  </div>
                </div>
              </div>

              {/* Weekly bar chart */}
              <div className="space-y-3">
                <h3 className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider flex items-center justify-between">
                  <span>Last 7 Days</span>
                  <BarChart3 className="w-3.5 h-3.5" />
                </h3>
                
                <div className="apple-card p-5 rounded-3xl space-y-4">
                  <div className="flex items-end justify-between h-36 pt-4 px-2">
                    {past7Days.map((day) => {
                      const count = stats.history[day.key] || 0;
                      const heightPercent = maxSessionCount > 0 ? (count / maxSessionCount) * 100 : 0;
                      const isToday = day.key === todayKey;

                      return (
                        <div key={day.key} className="flex flex-col items-center space-y-2 h-full justify-end flex-1">
                          
                          {/* Bar Value Tooltip on hover */}
                          <div className="relative group flex justify-center w-full">
                            <span className="absolute bottom-full mb-1 text-[10px] font-bold bg-gray-800 text-white dark:bg-gray-100 dark:text-gray-800 px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
                              {count}
                            </span>
                            
                            {/* Visual Bar */}
                            <motion.div
                              initial={{ height: 0 }}
                              animate={{ height: `${heightPercent}%` }}
                              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                              className={`w-4 sm:w-6 rounded-t-lg transition-colors cursor-pointer ${
                                isToday
                                  ? themeColorClass
                                  : count > 0
                                  ? 'bg-gray-400/80 dark:bg-gray-500/80'
                                  : 'bg-gray-200 dark:bg-gray-800'
                              }`}
                            />
                          </div>

                          <span className={`text-[10px] font-semibold tracking-tight ${
                            isToday ? `${textColorClass} font-bold` : 'text-gray-400'
                          }`}>
                            {day.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Achievements & Milestones */}
              <div className="space-y-3">
                <h3 className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
                  Milestones
                </h3>
                <div className="apple-card p-4 rounded-3xl space-y-3">
                  <div className="flex items-start space-x-3 text-left">
                    <div className="p-1.5 rounded-lg bg-yellow-500/10 text-yellow-500 mt-0.5">
                      <Award className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-gray-800 dark:text-gray-200">First Crop</h4>
                      <p className="text-[10px] text-gray-400 dark:text-gray-500">Harvest your very first focus session (Complete a timer)</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3 text-left">
                    <div className="p-1.5 rounded-lg bg-orange-500/10 text-orange-500 mt-0.5">
                      <Award className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-gray-800 dark:text-gray-200">Continuous Garden</h4>
                      <p className="text-[10px] text-gray-400 dark:text-gray-500">Reach a 3-day streak of productive work</p>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Footer */}
            <div className="px-6 py-4 bg-black/5 dark:bg-white/5 border-t border-black/5 dark:border-white/5 flex items-center justify-end">
              <button
                onClick={onClose}
                className={`apple-btn px-5 py-2 text-xs font-semibold rounded-xl text-white ${
                  settings.batataTheme ? 'bg-amber-500' : 'bg-rose-500'
                }`}
              >
                Close
              </button>
            </div>

          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
