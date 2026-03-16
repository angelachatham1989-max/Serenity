import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Wind, Brain, Settings as SettingsIcon, Home } from 'lucide-react';
import { LumiAvatar } from './Pet/LumiAvatar';
import { haptics } from '../utils/haptics';

export const WatchMode: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'home' | 'breathe' | 'mood'>('home');

  const handleTabChange = (tab: 'home' | 'breathe' | 'mood') => {
    haptics.light();
    setActiveTab(tab);
  };

  const exitWatchMode = () => {
    localStorage.setItem('serenity_watch_mode', 'false');
    window.location.reload();
  };

  return (
    <div className="fixed inset-0 bg-black text-white flex flex-col items-center justify-center p-4 font-sans overflow-hidden">
      {/* Watch Face Container */}
      <div className="w-[184px] h-[224px] bg-stone-900 rounded-[40px] border-4 border-stone-800 relative flex flex-col items-center overflow-hidden shadow-2xl">
        
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <motion.div 
              key="home"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex-1 flex flex-col items-center justify-center space-y-2 p-4 text-center"
            >
              <LumiAvatar size="md" state="happy" />
              <div className="text-xs font-bold text-emerald-400 uppercase tracking-widest">Lumi</div>
              <p className="text-[10px] text-stone-400 leading-tight">I'm here for you.</p>
            </motion.div>
          )}

          {activeTab === 'breathe' && (
            <motion.div 
              key="breathe"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex-1 flex flex-col items-center justify-center space-y-4"
            >
              <motion.div 
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center"
              >
                <Wind className="w-8 h-8 text-emerald-400" />
              </motion.div>
              <div className="text-xs font-bold uppercase tracking-widest">Breathe</div>
            </motion.div>
          )}

          {activeTab === 'mood' && (
            <motion.div 
              key="mood"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex-1 flex flex-col items-center justify-center space-y-2"
            >
              <div className="grid grid-cols-2 gap-2">
                <button onClick={() => haptics.success()} className="w-12 h-12 bg-stone-800 rounded-2xl flex items-center justify-center text-emerald-400">😊</button>
                <button onClick={() => haptics.success()} className="w-12 h-12 bg-stone-800 rounded-2xl flex items-center justify-center text-blue-400">😔</button>
                <button onClick={() => haptics.success()} className="w-12 h-12 bg-stone-800 rounded-2xl flex items-center justify-center text-orange-400">😤</button>
                <button onClick={() => haptics.success()} className="w-12 h-12 bg-stone-800 rounded-2xl flex items-center justify-center text-purple-400">😴</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation Bar */}
        <div className="w-full h-12 bg-stone-950/50 flex items-center justify-around border-t border-stone-800/50">
          <button onClick={() => handleTabChange('home')} className={`p-2 transition-colors ${activeTab === 'home' ? 'text-emerald-400' : 'text-stone-600'}`}>
            <Home className="w-4 h-4" />
          </button>
          <button onClick={() => handleTabChange('breathe')} className={`p-2 transition-colors ${activeTab === 'breathe' ? 'text-emerald-400' : 'text-stone-600'}`}>
            <Wind className="w-4 h-4" />
          </button>
          <button onClick={() => handleTabChange('mood')} className={`p-2 transition-colors ${activeTab === 'mood' ? 'text-emerald-400' : 'text-stone-600'}`}>
            <Heart className="w-4 h-4" />
          </button>
        </div>
      </div>

      <button 
        onClick={exitWatchMode}
        className="mt-8 text-xs text-stone-500 hover:text-white transition-colors flex items-center gap-2"
      >
        <SettingsIcon className="w-3 h-3" />
        Exit Watch Mode
      </button>
    </div>
  );
};
