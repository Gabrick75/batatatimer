import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { soundManager } from '../utils/audio';

interface TimerRingProps {
  totalSeconds: number;
  secondsRemaining: number;
  isRunning: boolean;
  batataTheme: boolean;
  onAdjustTime: (deltaMinutes: number) => void;
  onSetTimeMinutes: (minutes: number) => void;
  sessionCount: number;
  longBreakInterval: number;
}

export const TimerRing: React.FC<TimerRingProps> = ({
  totalSeconds,
  secondsRemaining,
  isRunning,
  batataTheme,
  onAdjustTime,
  onSetTimeMinutes,
  sessionCount,
  longBreakInterval,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const svgRef = useRef<SVGSVGElement | null>(null);

  const radius = 125;
  const strokeWidth = 12;
  const circumference = 2 * Math.PI * radius;

  // Calculate remaining ratio
  const progress = totalSeconds > 0 ? Math.max(0, Math.min(1, secondsRemaining / totalSeconds)) : 0;
  const strokeDashoffset = circumference * (1 - progress);

  // Format time MM:SS
  const mins = Math.floor(secondsRemaining / 60);
  const secs = secondsRemaining % 60;
  const formattedTime = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  // Direct manipulation: Drag angle to adjust minutes when paused
  const handlePointerDown = (e: React.PointerEvent) => {
    if (isRunning) return;
    setIsDragging(true);
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    updateFromPointer(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging || isRunning) return;
    updateFromPointer(e.clientX, e.clientY);
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (isDragging) {
      setIsDragging(false);
      try {
        (e.target as HTMLElement).releasePointerCapture(e.pointerId);
      } catch {}
    }
  };

  const updateFromPointer = (clientX: number, clientY: number) => {
    if (!svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const dx = clientX - centerX;
    const dy = clientY - centerY;

    // Angle in radians starting from top (12 o'clock)
    let angle = Math.atan2(dy, dx) + Math.PI / 2;
    if (angle < 0) angle += 2 * Math.PI;

    // Convert angle fraction to 1..60 minutes
    const fraction = angle / (2 * Math.PI);
    const newMins = Math.max(1, Math.min(60, Math.round(fraction * 60)));
    
    soundManager.playTick();
    onSetTimeMinutes(newMins);
  };

  const primaryGradient = batataTheme
    ? ['#f59e0b', '#d97706', '#b45309'] // Amber/Golden Batata
    : ['#f43f5e', '#e11d48', '#be123c']; // Crimson Apple

  const glowShadow = batataTheme
    ? 'drop-shadow(0 0 20px rgba(245, 158, 11, 0.35))'
    : 'drop-shadow(0 0 20px rgba(244, 63, 94, 0.35))';

  // Calculate current session dots
  const currentSessionDot = (sessionCount % longBreakInterval);

  return (
    <div className="flex flex-col items-center justify-center my-6 relative select-none">
      
      {/* Timer Container */}
      <div className="relative w-72 h-72 sm:w-80 sm:h-80 flex items-center justify-center">
        
        {/* Glow backdrop */}
        <div 
          className={`absolute inset-4 rounded-full blur-2xl opacity-20 transition-all duration-500 ${
            isRunning ? 'scale-105 opacity-30 animate-pulse' : 'scale-100'
          } ${batataTheme ? 'bg-amber-500' : 'bg-rose-500'}`}
        />

        {/* SVG Circular Ring */}
        <svg
          ref={svgRef}
          className="w-full h-full transform -rotate-90 cursor-pointer touch-none"
          viewBox="0 0 300 300"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          style={{ filter: glowShadow }}
        >
          <defs>
            <linearGradient id="ringGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={primaryGradient[0]} />
              <stop offset="50%" stopColor={primaryGradient[1]} />
              <stop offset="100%" stopColor={primaryGradient[2]} />
            </linearGradient>
          </defs>

          {/* Track Circle */}
          <circle
            cx="150"
            cy="150"
            r={radius}
            stroke="currentColor"
            strokeWidth={strokeWidth}
            className="text-gray-200/60 dark:text-gray-800/60 fill-none"
          />

          {/* Animated Progress Circle */}
          <motion.circle
            cx="150"
            cy="150"
            r={radius}
            stroke="url(#ringGradient)"
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            className="fill-none"
            style={{
              strokeDasharray: circumference,
            }}
            animate={{
              strokeDashoffset: strokeDashoffset,
            }}
            transition={{
              type: 'spring',
              stiffness: 120,
              damping: 20,
              mass: 0.5,
            }}
          />

          {/* Draggable Angle Handle indicator when paused */}
          {!isRunning && (
            <circle
              cx={150 + radius * Math.cos((progress * 2 * Math.PI) - Math.PI / 2)}
              cy={150 + radius * Math.sin((progress * 2 * Math.PI) - Math.PI / 2)}
              r={strokeWidth / 1.3}
              className="fill-white stroke-4 stroke-amber-500 dark:stroke-amber-400 shadow-lg cursor-grab active:cursor-grabbing"
            />
          )}
        </svg>

        {/* Digital Time & Controls Overlay in Center */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          {/* Minutes / Seconds Digital Display */}
          <motion.span
            key={formattedTime}
            initial={{ scale: 0.98, opacity: 0.9 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="text-5xl sm:text-6xl font-extrabold tracking-tight tabular-nums text-gray-900 dark:text-white"
          >
            {formattedTime}
          </motion.span>

          {/* Mode or Running Indicator */}
          <span className="text-xs font-medium uppercase tracking-widest text-gray-400 dark:text-gray-400 mt-1">
            {isRunning ? 'In Progress' : 'Tap ring to adjust'}
          </span>
        </div>
      </div>

      {/* Quick Adjustment Controls (+1m, +5m, -1m) */}
      <div className="flex items-center space-x-2 mt-4">
        <button
          onClick={() => {
            soundManager.playTick();
            onAdjustTime(-1);
          }}
          className="apple-btn px-3 py-1.5 rounded-xl apple-glass text-xs font-semibold text-gray-700 dark:text-gray-300 flex items-center space-x-1 hover:bg-black/5 dark:hover:bg-white/10"
          title="Subtract 1 minute"
        >
          <Minus className="w-3.5 h-3.5" />
          <span>1m</span>
        </button>

        <button
          onClick={() => {
            soundManager.playTick();
            onAdjustTime(1);
          }}
          className="apple-btn px-3 py-1.5 rounded-xl apple-glass text-xs font-semibold text-gray-700 dark:text-gray-300 flex items-center space-x-1 hover:bg-black/5 dark:hover:bg-white/10"
          title="Add 1 minute"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>1m</span>
        </button>

        <button
          onClick={() => {
            soundManager.playTick();
            onAdjustTime(5);
          }}
          className="apple-btn px-3 py-1.5 rounded-xl apple-glass text-xs font-semibold text-gray-700 dark:text-gray-300 flex items-center space-x-1 hover:bg-black/5 dark:hover:bg-white/10"
          title="Add 5 minutes"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>5m</span>
        </button>
      </div>

      {/* Session Progress Dots (until Long Break) */}
      <div className="flex items-center space-x-2 mt-4 bg-black/5 dark:bg-white/5 px-3 py-1.5 rounded-full">
        <span className="text-[11px] font-medium text-gray-500 dark:text-gray-400 mr-1">
          Interval:
        </span>
        {Array.from({ length: longBreakInterval }).map((_, index) => {
          const isDone = index < currentSessionDot;
          return (
            <div
              key={index}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                isDone
                  ? batataTheme
                    ? 'bg-amber-500 scale-110 shadow-sm shadow-amber-500/50'
                    : 'bg-rose-500 scale-110 shadow-sm shadow-rose-500/50'
                  : 'bg-gray-300 dark:bg-gray-700'
              }`}
            />
          );
        })}
      </div>

    </div>
  );
};
