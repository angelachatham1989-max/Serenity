import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Brain, Sparkles, ArrowLeft, Eye, Anchor, Search, Footprints } from 'lucide-react';
import { GroundingExercise } from './GroundingExercise';
import { ColorSearch } from './GroundingExercises/ColorSearch';
import { PhysicalGrounding } from './GroundingExercises/PhysicalGrounding';

type GroundingMode = 'menu' | '54321' | 'colors' | 'physical';

export const GroundingHub: React.FC = () => {
  const [mode, setMode] = useState<GroundingMode>('menu');

  if (mode === 'menu') {
    return (
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-2">
          <h2 className="text-3xl italic">Grounding Hub</h2>
          <p className="text-stone-500 font-serif">Reconnect with the world around you, one sense at a time.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <GroundingCard 
            title="5-4-3-2-1"
            desc="The classic sensory countdown to bring you back to now."
            icon={Eye}
            onClick={() => setMode('54321')}
          />
          <GroundingCard 
            title="Color Search"
            desc="Focus your eyes on specific colors in your environment."
            icon={Search}
            onClick={() => setMode('colors')}
          />
          <GroundingCard 
            title="Physical Connection"
            desc="Ground yourself through touch, weight, and texture."
            icon={Footprints}
            onClick={() => setMode('physical')}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <button 
        onClick={() => setMode('menu')}
        className="flex items-center gap-2 text-stone-400 hover:text-stone-800 transition-colors text-sm font-bold uppercase tracking-widest mx-auto"
      >
        <ArrowLeft className="w-4 h-4" />
        Choose another exercise
      </button>
      
      <AnimatePresence mode="wait">
        <motion.div
          key={mode}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
        >
          {mode === '54321' && <GroundingExercise />}
          {mode === 'colors' && <ColorSearch />}
          {mode === 'physical' && <PhysicalGrounding />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

function GroundingCard({ title, desc, icon: Icon, onClick }: any) {
  return (
    <button
      onClick={onClick}
      className="cozy-card text-left group"
    >
      <div className="w-12 h-12 bg-stone-50 rounded-2xl flex items-center justify-center text-stone-600 mb-4 group-hover:scale-110 transition-transform">
        <Icon className="w-6 h-6" />
      </div>
      <h4 className="text-xl font-serif italic text-stone-800 mb-2">{title}</h4>
      <p className="text-sm text-stone-500 leading-relaxed">{desc}</p>
    </button>
  );
}
