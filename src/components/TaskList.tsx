import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, CheckCircle, Circle, Star } from 'lucide-react';
import type { Task } from '../types';
import { soundManager } from '../utils/audio';
import confetti from 'canvas-confetti';

interface TaskListProps {
  tasks: Task[];
  onAddTask: (title: string, estPomodoros: number) => void;
  onToggleTask: (id: string) => void;
  onIncrementTaskPomo: (id: string) => void;
  onDecrementTaskPomo: (id: string) => void;
  onDeleteTask: (id: string) => void;
  batataTheme: boolean;
}

export const TaskList: React.FC<TaskListProps> = ({
  tasks,
  onAddTask,
  onToggleTask,
  onIncrementTaskPomo,
  onDecrementTaskPomo,
  onDeleteTask,
  batataTheme,
}) => {
  const [newTitle, setNewTitle] = useState('');
  const [estPomos, setEstPomos] = useState(1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    onAddTask(newTitle.trim(), estPomos);
    setNewTitle('');
    setEstPomos(1);
    soundManager.playTick();
  };

  const handleToggle = (task: Task) => {
    onToggleTask(task.id);
    if (!task.completed) {
      soundManager.playCompletion();
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.8 },
        colors: batataTheme ? ['#fbbf24', '#f59e0b', '#d97706'] : ['#f43f5e', '#e11d48', '#be123c'],
      });
    } else {
      soundManager.playTick();
    }
  };

  const themeIcon = batataTheme ? '🥔' : '🍅';
  const activeBtnClass = batataTheme
    ? 'bg-amber-500 text-white hover:bg-amber-600'
    : 'bg-rose-500 text-white hover:bg-rose-600';

  return (
    <div className="w-full max-w-lg mx-auto my-6 px-4 select-none">
      <div className="apple-card rounded-3xl p-5 shadow-sm text-left">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center justify-between">
          <span>Focused Tasks</span>
          <span className="text-xs font-normal text-gray-400 dark:text-gray-500">
            {tasks.filter((t) => t.completed).length}/{tasks.length} Complete
          </span>
        </h3>

        {/* Create Task Form */}
        <form onSubmit={handleSubmit} className="space-y-3 mb-5">
          <div className="flex gap-2">
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="What are we focusing on today?"
              className="flex-1 px-4 py-2.5 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 text-sm text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-500/50 dark:focus:ring-amber-400/50 transition-all"
            />
            <button
              type="submit"
              className={`apple-btn p-2.5 rounded-2xl flex items-center justify-center ${activeBtnClass}`}
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>

          {/* Estimation selector */}
          <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 px-1 bg-black/5 dark:bg-white/5 py-2 rounded-2xl">
            <span className="font-medium ml-2">Est. Pomodoros:</span>
            <div className="flex items-center space-x-1.5 mr-2">
              {[1, 2, 3, 4, 5].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => {
                    soundManager.playTick();
                    setEstPomos(num);
                  }}
                  className={`w-7 h-7 rounded-xl flex items-center justify-center transition-all duration-200 font-semibold ${
                    estPomos === num
                      ? batataTheme
                        ? 'bg-amber-500/20 text-amber-600 dark:text-amber-400 border border-amber-500/40'
                        : 'bg-rose-500/20 text-rose-600 dark:text-rose-400 border border-rose-500/40'
                      : 'hover:bg-black/5 dark:hover:bg-white/10 text-gray-500 dark:text-gray-400'
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>
          </div>
        </form>

        {/* Tasks List */}
        <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
          <AnimatePresence initial={false}>
            {tasks.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-6 text-gray-400 dark:text-gray-500 text-sm flex flex-col items-center justify-center space-y-2"
              >
                <Star className="w-8 h-8 text-gray-300 dark:text-gray-700" />
                <span>Your workspace is clear. Add a task to focus.</span>
              </motion.div>
            ) : (
              tasks.map((task) => (
                <motion.div
                  key={task.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                  className={`flex items-center justify-between p-3 rounded-2xl border transition-all duration-300 ${
                    task.completed
                      ? 'bg-black/[0.02] dark:bg-white/[0.01] border-black/5 dark:border-white/5 opacity-60'
                      : 'bg-white dark:bg-gray-800/40 border-black/5 dark:border-white/5 shadow-sm'
                  }`}
                >
                  <div className="flex items-center space-x-3 flex-1 min-w-0">
                    {/* Toggle Button */}
                    <button
                      onClick={() => handleToggle(task)}
                      className="apple-btn flex-shrink-0 text-gray-400 dark:text-gray-500 hover:text-amber-500 dark:hover:text-amber-400"
                    >
                      {task.completed ? (
                        <CheckCircle className={`w-5.5 h-5.5 ${batataTheme ? 'text-amber-500' : 'text-rose-500'}`} />
                      ) : (
                        <Circle className="w-5.5 h-5.5" />
                      )}
                    </button>

                    {/* Task Title */}
                    <span
                      className={`text-sm truncate select-none ${
                        task.completed
                          ? 'line-through text-gray-400 dark:text-gray-500'
                          : 'text-gray-800 dark:text-gray-200 font-medium'
                      }`}
                    >
                      {task.title}
                    </span>
                  </div>

                  {/* Pomodoros counter & delete actions */}
                  <div className="flex items-center space-x-3 ml-2 flex-shrink-0">
                    {/* Est/Completed Pomodoros Dots */}
                    <div className="flex items-center space-x-1">
                      <span className="text-xs text-gray-400 dark:text-gray-500 font-medium mr-1 select-none">
                        {task.completedPomodoros}/{task.estimatedPomodoros}
                      </span>
                      <div className="flex space-x-0.5">
                        {Array.from({ length: Math.max(task.estimatedPomodoros, task.completedPomodoros) }).map(
                          (_, i) => {
                            const isCompleted = i < task.completedPomodoros;
                            const isEstimated = i < task.estimatedPomodoros;
                            return (
                              <span
                                key={i}
                                className={`text-[11px] select-none ${
                                  isCompleted
                                    ? 'opacity-100'
                                    : isEstimated
                                    ? 'opacity-35 grayscale'
                                    : 'opacity-15'
                                }`}
                              >
                                {themeIcon}
                              </span>
                            );
                          }
                        )}
                      </div>
                    </div>

                    {/* Counter Adjusters (Only if not completed) */}
                    {!task.completed && (
                      <div className="flex items-center border border-black/5 dark:border-white/5 rounded-lg overflow-hidden">
                        <button
                          onClick={() => {
                            soundManager.playTick();
                            onDecrementTaskPomo(task.id);
                          }}
                          className="apple-btn px-1.5 py-1 text-gray-400 dark:text-gray-500 hover:bg-black/5 dark:hover:bg-white/10 text-xs font-bold"
                        >
                          -
                        </button>
                        <button
                          onClick={() => {
                            soundManager.playTick();
                            onIncrementTaskPomo(task.id);
                          }}
                          className="apple-btn px-1.5 py-1 text-gray-400 dark:text-gray-500 hover:bg-black/5 dark:hover:bg-white/10 text-xs font-bold"
                        >
                          +
                        </button>
                      </div>
                    )}

                    {/* Delete Button */}
                    <button
                      onClick={() => {
                        soundManager.playTick();
                        onDeleteTask(task.id);
                      }}
                      className="apple-btn p-1.5 rounded-xl text-gray-400 dark:text-gray-500 hover:text-rose-500 hover:bg-rose-500/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
