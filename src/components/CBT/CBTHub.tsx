import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, RefreshCw, BookOpen, ArrowLeft } from 'lucide-react';
import { CBTMode } from '../../types';
import { CBTAssistant } from '../CBTAssistant';
import { ThoughtReframer } from './ThoughtReframer';
import { DistortionLibrary } from './DistortionLibrary';
import { haptics } from '../../utils/haptics';

export const CBTHub: React.FC = () => {
  const [mode, setMode] = useState<CBTMode>('chat');

  const handleModeChange = (newMode: CBTMode) => {
    haptics.light();
    setMode(newMode);
  };

  return (
    <div className="space-y-8">
      {/* Sub-navigation */}
      <div className="flex justify-center gap-2 p-1 bg-stone-100 rounded-2xl max-w-md mx-auto">
        <NavButton 
          active={mode === 'chat'} 
          onClick={() => handleModeChange('chat')}
          icon={MessageSquare}
          label="Chat"
        />
        <NavButton 
          active={mode === 'reframer'} 
          onClick={() => handleModeChange('reframer')}
          icon={RefreshCw}
          label="Reframe"
        />
        <NavButton 
          active={mode === 'library'} 
          onClick={() => handleModeChange('library')}
          icon={BookOpen}
          label="Library"
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={mode}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          {mode === 'chat' && <CBTAssistant onNavigateToLibrary={() => handleModeChange('library')} />}
          {mode === 'reframer' && <ThoughtReframer onNavigateToLibrary={() => handleModeChange('library')} />}
          {mode === 'library' && <DistortionLibrary />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

function NavButton({ active, onClick, icon: Icon, label }: any) {
  return (
    <button
      onClick={onClick}
      className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-medium transition-all ${
        active 
          ? 'bg-white text-stone-900 shadow-sm' 
          : 'text-stone-500 hover:text-stone-700'
      }`}
    >
      <Icon className={`w-4 h-4 ${active ? 'text-emerald-600' : ''}`} />
      <span className="hidden sm:inline">{label}</span>
    </button>
  );
}
