import React from 'react';
import { motion } from 'motion/react';

interface Customization {
  color: string;
  accessory: 'none' | 'crown' | 'glasses' | 'scarf';
  shape: 'round' | 'square' | 'heart' | 'star';
}

interface LumiAvatarProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  state?: 'idle' | 'happy' | 'thinking' | 'sleeping';
  className?: string;
}

export const LumiAvatar: React.FC<LumiAvatarProps> = ({ 
  size = 'md', 
  state = 'idle',
  className = ''
}) => {
  const customization: Customization = React.useMemo(() => {
    if (typeof localStorage === 'undefined') return { color: 'bg-emerald-400', accessory: 'none', shape: 'round' };
    const saved = localStorage.getItem('lumi_customization');
    return saved ? JSON.parse(saved) : { color: 'bg-emerald-400', accessory: 'none', shape: 'round' };
  }, []);

  const sizeClasses = {
    sm: 'w-12 h-12',
    md: 'w-24 h-24',
    lg: 'w-40 h-40',
    xl: 'w-56 h-56'
  };

  const renderBody = () => {
    const { shape, color } = customization;
    
    const getClipPath = () => {
      switch (shape) {
        case 'square': return 'inset(0% rounded 20%)';
        case 'heart': return 'path("M80 142.35l-9.66-8.8C36 102.4 13.33 81.86 13.33 56.66 13.33 36.13 29.46 20 50 20c11.6 0 22.73 5.4 30 13.93C87.27 25.4 98.4 20 110 20c20.54 0 36.67 16.13 36.67 36.66 0 25.2-22.67 45.74-57 85.73L80 142.35z")';
        case 'star': return 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)';
        default: return 'inset(0% rounded 40%)';
      }
    };

    // Scale the clip path based on size
    const scale = size === 'sm' ? 0.3 : size === 'md' ? 0.6 : size === 'lg' ? 1 : 1.4;

    return (
      <div className={`relative ${sizeClasses[size]} flex items-center justify-center`}>
        <div 
          className={`absolute inset-0 ${color} shadow-sm border-2 border-black/5 transition-colors duration-500`}
          style={{ 
            clipPath: shape === 'heart' ? `path("M${80*scale} ${142.35*scale}l-${9.66*scale}-${8.8*scale}C${36*scale} ${102.4*scale} ${13.33*scale} ${81.86*scale} ${13.33*scale} ${56.66*scale} ${13.33*scale} ${36.13*scale} ${29.46*scale} ${20*scale} ${50*scale} ${20*scale}c${11.6*scale} 0 ${22.73*scale} ${5.4*scale} ${30*scale} ${13.93*scale}C${87.27*scale} ${25.4*scale} ${98.4*scale} ${20*scale} ${110*scale} ${20*scale}c${20.54*scale} 0 ${36.67*scale} ${16.13*scale} ${36.67*scale} ${36.66*scale} 0 ${25.2*scale}-${22.67*scale} ${45.74*scale}-${57*scale} ${85.73*scale}L${80*scale} ${142.35*scale}z")` : 
                      shape === 'star' ? 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)' : 
                      shape === 'square' ? 'inset(0% rounded 20%)' : 'inset(0% rounded 40%)'
          }}
        />
        
        <div className="relative z-10 flex flex-col items-center">
          <div className={`flex ${size === 'sm' ? 'space-x-2 mb-1' : 'space-x-4 mb-2'}`}>
            <motion.div 
              animate={state === 'happy' ? { scaleY: 0.2 } : state === 'sleeping' ? { scaleY: 0.1 } : { scaleY: 1 }}
              className={`${size === 'sm' ? 'w-1 h-1' : 'w-2 h-2'} bg-stone-800 rounded-full`} 
            />
            <motion.div 
              animate={state === 'happy' ? { scaleY: 0.2 } : state === 'sleeping' ? { scaleY: 0.1 } : { scaleY: 1 }}
              className={`${size === 'sm' ? 'w-1 h-1' : 'w-2 h-2'} bg-stone-800 rounded-full`} 
            />
          </div>
          <motion.div 
            animate={state === 'happy' ? { scale: 1.5, borderRadius: '50%' } : { scale: 1 }}
            className={`${size === 'sm' ? 'w-2 h-1' : 'w-3 h-1.5'} bg-stone-800 rounded-full`} 
          />
        </div>
      </div>
    );
  };

  return (
    <motion.div
      animate={
        state === 'happy' ? { scale: [1, 1.1, 1], y: [0, -5, 0] } :
        state === 'thinking' ? { rotate: [0, 2, -2, 0] } :
        state === 'sleeping' ? { opacity: [1, 0.7, 1] } :
        { y: [0, -2, 0] }
      }
      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      className={`relative inline-block ${className}`}
    >
      {renderBody()}
    </motion.div>
  );
};
