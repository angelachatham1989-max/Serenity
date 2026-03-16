import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Coins, Sparkles } from 'lucide-react';
import { haptics } from '../utils/haptics';
import { addCoins } from '../utils/coins';
import { saveSession } from './SessionHistory';

export const BreathingCircle: React.FC = () => {
  const [phase, setPhase] = useState<'Inhale' | 'Hold' | 'Exhale' | 'Pause'>('Inhale');
  const [timer, setTimer] = useState(4);
  const [cycles, setCycles] = useState(0);
  const [showReward, setShowReward] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          haptics.pulse();
          if (phase === 'Inhale') { setPhase('Hold'); return 4; }
          if (phase === 'Hold') { setPhase('Exhale'); return 4; }
          if (phase === 'Exhale') { setPhase('Pause'); return 4; }
          if (phase === 'Pause') { 
            setPhase('Inhale'); 
            setCycles(c => {
              const next = c + 1;
              if (next % 4 === 0) {
                addCoins(10);
                setShowReward(true);
                saveSession({
                  type: 'breathing',
                  summary: `Completed ${next} cycles of box breathing.`
                });
                setTimeout(() => setShowReward(false), 3000);
              }
              return next;
            });
            return 4; 
          }
          return 4;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [phase]);

  return (
    <div className="flex flex-col items-center justify-center p-8 space-y-12">
      <div className="relative flex items-center justify-center w-64 h-64">
        {/* Outer Glow */}
        <motion.div
          animate={{
            scale: phase === 'Inhale' ? 1.5 : phase === 'Exhale' ? 1 : phase === 'Hold' ? 1.5 : 1,
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{ duration: 4, ease: "easeInOut" }}
          className="absolute w-full h-full rounded-full bg-emerald-200/30 blur-3xl"
        />
        
        {/* Breathing Circle */}
        <motion.div
          animate={{
            scale: phase === 'Inhale' ? 1.2 : phase === 'Exhale' ? 0.8 : phase === 'Hold' ? 1.2 : 0.8,
          }}
          transition={{ duration: 4, ease: "easeInOut" }}
          className="z-10 flex items-center justify-center w-48 h-48 border-2 rounded-full border-emerald-500/50 bg-emerald-50/50 backdrop-blur-sm"
        >
          <div className="text-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={phase}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="text-2xl font-light tracking-widest text-emerald-800 uppercase"
              >
                {phase}
              </motion.div>
            </AnimatePresence>
            <div className="mt-2 text-4xl font-bold text-emerald-900/40">
              {timer}
            </div>
          </div>
        </motion.div>

        {/* Reward Notification */}
        <AnimatePresence>
          {showReward && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5, y: 0 }}
              animate={{ opacity: 1, scale: 1, y: -100 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className="absolute z-20 flex items-center gap-2 bg-amber-500 text-white px-4 py-2 rounded-full shadow-lg font-bold"
            >
              <Coins className="w-4 h-4" />
              +10 Calm Coins
              <Sparkles className="w-4 h-4" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="max-w-xs text-center space-y-4">
        <p className="text-stone-600 italic font-serif">
          "Focus on the sensation of the air entering and leaving your body. You are safe in this moment."
        </p>
        <div className="text-xs font-bold text-stone-400 uppercase tracking-widest">
          Cycles completed: {cycles}
        </div>
      </div>
    </div>
  );
};
