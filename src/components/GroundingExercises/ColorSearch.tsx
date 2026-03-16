import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, RefreshCw } from 'lucide-react';
import { haptics } from '../../utils/haptics';

const colors = [
  { name: 'Red', hex: 'bg-red-500', text: 'text-red-600' },
  { name: 'Blue', hex: 'bg-blue-500', text: 'text-blue-600' },
  { name: 'Green', hex: 'bg-emerald-500', text: 'text-emerald-600' },
  { name: 'Yellow', hex: 'bg-yellow-400', text: 'text-yellow-600' },
  { name: 'Purple', hex: 'bg-purple-500', text: 'text-purple-600' },
  { name: 'Orange', hex: 'bg-orange-500', text: 'text-orange-600' },
];

export const ColorSearch: React.FC = () => {
  const [targetColor, setTargetColor] = useState(colors[0]);
  const [count, setCount] = useState(0);
  const goal = 3;

  const shuffle = () => {
    haptics.light();
    const next = colors[Math.floor(Math.random() * colors.length)];
    setTargetColor(next);
    setCount(0);
  };

  const handleFound = () => {
    if (count < goal) {
      if (count + 1 === goal) {
        haptics.success();
      } else {
        haptics.medium();
      }
      setCount(prev => prev + 1);
    }
  };

  return (
    <div className="max-w-md mx-auto p-8 bg-white rounded-3xl border border-stone-100 shadow-xl text-center">
      <div className="mb-8">
        <h3 className="text-xl font-serif italic text-stone-800">Color Search</h3>
        <p className="text-sm text-stone-500 mt-2">Scan your environment for specific colors.</p>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={targetColor.name}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-8"
        >
          <div className="flex flex-col items-center gap-4">
            <div className={`w-20 h-20 rounded-2xl ${targetColor.hex} shadow-lg animate-pulse`} />
            <p className="text-2xl font-bold text-stone-800">
              Find <span className={targetColor.text}>{goal} {targetColor.name}</span> objects
            </p>
          </div>

          <div className="flex justify-center gap-3">
            {[...Array(goal)].map((_, i) => (
              <motion.div
                key={i}
                initial={false}
                animate={{ 
                  scale: i < count ? 1.1 : 1,
                  backgroundColor: i < count ? '#10b981' : '#e5e7eb'
                }}
                className="w-12 h-12 rounded-full flex items-center justify-center text-white"
              >
                {i < count ? '✓' : i + 1}
              </motion.div>
            ))}
          </div>

          <div className="flex gap-3">
            <button
              onClick={handleFound}
              disabled={count >= goal}
              className="flex-1 py-4 bg-stone-900 text-white rounded-2xl font-bold hover:bg-stone-800 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
            >
              <Search className="w-5 h-5" />
              Found One
            </button>
            <button
              onClick={shuffle}
              className="p-4 bg-stone-100 text-stone-600 rounded-2xl hover:bg-stone-200 transition-all"
            >
              <RefreshCw className="w-5 h-5" />
            </button>
          </div>

          {count >= goal && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-emerald-600 font-medium"
            >
              Great job. Your mind is focusing on the present.
            </motion.p>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
