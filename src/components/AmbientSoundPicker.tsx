import React from 'react';
import { motion } from 'framer-motion';
import { CloudRain, Compass, EyeOff, Music, Volume1, Volume2, Wind } from 'lucide-react';
import { soundManager } from '../utils/audio';

interface AmbientSoundPickerProps {
  currentSound: 'none' | 'rain' | 'waves' | 'brown' | 'drone';
  volume: number;
  onSelectSound: (sound: 'none' | 'rain' | 'waves' | 'brown' | 'drone') => void;
  onVolumeChange: (volume: number) => void;
  batataTheme: boolean;
}

export const AmbientSoundPicker: React.FC<AmbientSoundPickerProps> = ({
  currentSound,
  volume,
  onSelectSound,
  onVolumeChange,
  batataTheme,
}) => {
  const sounds: { id: typeof currentSound; label: string; icon: React.ReactNode }[] = [
    { id: 'none', label: 'Silence', icon: <EyeOff className="w-4 h-4" /> },
    { id: 'rain', label: 'Rainfall', icon: <CloudRain className="w-4 h-4" /> },
    { id: 'waves', label: 'Ocean Waves', icon: <Compass className="w-4 h-4" /> },
    { id: 'brown', label: 'Brown Noise', icon: <Wind className="w-4 h-4" /> },
    { id: 'drone', label: 'Deep Focus', icon: <Music className="w-4 h-4" /> },
  ];

  const handleSelectSound = (soundId: typeof currentSound) => {
    soundManager.playTick();
    onSelectSound(soundId);
    if (soundId === 'none') {
      soundManager.stopAmbient();
    } else {
      soundManager.startAmbient(soundId, volume);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVol = parseFloat(e.target.value);
    onVolumeChange(newVol);
    if (currentSound !== 'none') {
      soundManager.startAmbient(currentSound, newVol);
    }
  };

  const activeColorClass = batataTheme
    ? 'bg-amber-500 text-white shadow-md shadow-amber-500/20'
    : 'bg-rose-500 text-white shadow-md shadow-rose-500/20';

  return (
    <div className="w-full max-w-lg mx-auto my-6 px-4 select-none">
      <div className="apple-card rounded-3xl p-5 shadow-sm text-left">
        
        {/* Title and Animated Waves */}
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider">
            Ambient Soundscape
          </h3>
          
          {/* Audio Visualizer Waves */}
          {currentSound !== 'none' && (
            <div className="flex items-end space-x-0.5 h-4">
              {[0.4, 0.8, 0.5, 0.9, 0.3, 0.7, 0.4].map((h, i) => (
                <motion.div
                  key={i}
                  className={`w-0.75 rounded-full ${batataTheme ? 'bg-amber-500' : 'bg-rose-500'}`}
                  style={{ height: `${h * 100}%` }}
                  animate={{
                    height: ['20%', '100%', '20%'],
                  }}
                  transition={{
                    duration: 0.8 + i * 0.1,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
              ))}
            </div>
          )}
        </div>

        {/* Sound Selection Grid */}
        <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-5 gap-2 mb-4">
          {sounds.map((sound) => {
            const isActive = currentSound === sound.id;
            return (
              <button
                key={sound.id}
                onClick={() => handleSelectSound(sound.id)}
                className={`apple-btn flex flex-col items-center justify-center py-2.5 px-2 rounded-2xl text-xs font-medium transition-all border ${
                  isActive
                    ? `${activeColorClass} border-transparent`
                    : 'bg-black/5 dark:bg-white/5 border-black/5 dark:border-white/5 text-gray-600 dark:text-gray-300 hover:bg-black/10 dark:hover:bg-white/10'
                }`}
              >
                <div className="mb-1">{sound.icon}</div>
                <span className="text-[10px] sm:text-xs truncate max-w-full">
                  {sound.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Volume Controls */}
        {currentSound !== 'none' && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="flex items-center space-x-3 bg-black/5 dark:bg-white/5 p-3 rounded-2xl"
          >
            <Volume1 className="w-4 h-4 text-gray-500 dark:text-gray-400" />
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={handleVolumeChange}
              className={`flex-1 h-1.5 rounded-full appearance-none cursor-pointer focus:outline-none accent-current ${
                batataTheme ? 'text-amber-500' : 'text-rose-500'
              }`}
              style={{
                background: `linear-gradient(to right, currentColor 0%, currentColor ${volume * 100}%, rgba(0,0,0,0.1) ${volume * 100}%, rgba(0,0,0,0.1) 100%)`,
              }}
            />
            <Volume2 className="w-4 h-4 text-gray-500 dark:text-gray-400" />
            <span className="text-xs tabular-nums font-semibold text-gray-600 dark:text-gray-300 w-8 text-right">
              {Math.round(volume * 100)}%
            </span>
          </motion.div>
        )}

      </div>
    </div>
  );
};
