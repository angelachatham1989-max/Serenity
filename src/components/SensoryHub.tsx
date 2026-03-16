import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Volume2, 
  Wind, 
  CloudRain, 
  Waves, 
  Flame, 
  Coffee, 
  Sparkles, 
  Lock, 
  Coins,
  Check,
  Play,
  Pause,
  X
} from 'lucide-react';
import { haptics } from '../utils/haptics';
import { subtractCoins } from '../utils/coins';

interface SensoryItem {
  id: string;
  name: string;
  desc: string;
  icon: any;
  price: number;
  unlocked: boolean;
  type: 'asmr' | 'noise' | 'tingly';
  color: string;
}

export const SensoryHub: React.FC = () => {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [items, setItems] = useState<SensoryItem[]>([
    { id: 'n1', name: 'White Noise', desc: 'A steady, calming hum for focus.', icon: Volume2, price: 0, unlocked: true, type: 'noise', color: 'text-blue-500' },
    { id: 'n2', name: 'Rainfall', desc: 'Soft rain against a window pane.', icon: CloudRain, price: 0, unlocked: true, type: 'noise', color: 'text-sky-500' },
    { id: 'n3', name: 'Ocean Waves', desc: 'Rhythmic tides on a sandy shore.', icon: Waves, price: 50, unlocked: false, type: 'noise', color: 'text-cyan-500' },
    { id: 'n4', name: 'Crackling Fire', desc: 'A cozy hearth on a cold night.', icon: Flame, price: 50, unlocked: false, type: 'noise', color: 'text-orange-500' },
    { id: 'a1', name: 'Soft Whispers', desc: 'Gentle, reassuring words.', icon: Sparkles, price: 0, unlocked: true, type: 'asmr', color: 'text-purple-500' },
    { id: 'a2', name: 'Page Turning', desc: 'The crisp sound of an old book.', icon: Coffee, price: 75, unlocked: false, type: 'asmr', color: 'text-amber-500' },
    { id: 't1', name: 'Star Dust', desc: 'Tingly visual sparkles.', icon: Sparkles, price: 100, unlocked: false, type: 'tingly', color: 'text-yellow-500' },
  ]);

  const handleToggle = (id: string) => {
    haptics.light();
    setActiveId(activeId === id ? null : id);
  };

  const handleUnlock = (item: SensoryItem) => {
    if (subtractCoins(item.price)) {
      haptics.success();
      setItems(prev => prev.map(i => i.id === item.id ? { ...i, unlocked: true } : i));
    } else {
      haptics.error();
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12 p-4">
      <div className="text-center space-y-2">
        <h2 className="text-3xl italic">Sensory Sanctuary</h2>
        <p className="text-stone-500 font-serif">Find the sound or sensation that speaks to your soul today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map(item => (
          <div 
            key={item.id}
            className={`cozy-card relative flex flex-col items-center text-center space-y-4 ${activeId === item.id ? 'ring-2 ring-stone-800' : ''}`}
          >
            <div className={`w-16 h-16 rounded-2xl bg-stone-50 flex items-center justify-center ${item.color}`}>
              <item.icon className="w-8 h-8" />
            </div>

            <div className="space-y-1">
              <h4 className="font-bold text-stone-800">{item.name}</h4>
              <p className="text-xs text-stone-500 leading-relaxed">{item.desc}</p>
            </div>

            {item.unlocked ? (
              <button
                onClick={() => handleToggle(item.id)}
                className={`w-full py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all ${
                  activeId === item.id ? 'bg-stone-900 text-white' : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                }`}
              >
                {activeId === item.id ? (
                  <>
                    <Pause className="w-4 h-4" />
                    Playing...
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    Play
                  </>
                )}
              </button>
            ) : (
              <button
                onClick={() => handleUnlock(item)}
                className="w-full py-3 bg-stone-900 text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-stone-800 transition-all"
              >
                <Coins className="w-4 h-4 text-amber-400" />
                Unlock for {item.price}
              </button>
            )}

            {!item.unlocked && (
              <div className="absolute top-4 right-4">
                <Lock className="w-4 h-4 text-stone-300" />
              </div>
            )}
          </div>
        ))}
      </div>

      {activeId && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-8 left-1/2 -translate-x-1/2 glass-card px-8 py-4 rounded-full flex items-center gap-6 z-50"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-stone-900 flex items-center justify-center text-white animate-pulse">
              <Volume2 className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-stone-400 uppercase tracking-widest">Now Playing</p>
              <p className="text-sm font-serif italic text-stone-800">{items.find(i => i.id === activeId)?.name}</p>
            </div>
          </div>
          <button 
            onClick={() => setActiveId(null)}
            className="p-2 hover:bg-stone-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-stone-400" />
          </button>
        </motion.div>
      )}
    </div>
  );
};
