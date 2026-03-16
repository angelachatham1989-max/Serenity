import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Eye, Volume2, Hand, Utensils, Wind, Coins, Sparkles } from 'lucide-react';
import { haptics } from '../utils/haptics';
import { addCoins } from '../utils/coins';
import { saveSession } from './SessionHistory';

const steps = [
  { id: 5, label: 'Things you can see', icon: Eye, color: 'text-blue-500', bg: 'bg-blue-50' },
  { id: 4, label: 'Things you can touch', icon: Hand, color: 'text-orange-500', bg: 'bg-orange-50' },
  { id: 3, label: 'Things you can hear', icon: Volume2, color: 'text-purple-500', bg: 'bg-purple-50' },
  { id: 2, label: 'Things you can smell', icon: Wind, color: 'text-emerald-500', bg: 'bg-emerald-50' },
  { id: 1, label: 'Thing you can taste', icon: Utensils, color: 'text-rose-500', bg: 'bg-rose-50' },
];

export const GroundingExercise: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const next = () => {
    if (currentStep < steps.length - 1) {
      haptics.medium();
      setCurrentStep(prev => prev + 1);
    } else {
      haptics.success();
      setIsFinished(true);
      addCoins(25);
      saveSession({
        type: 'grounding',
        summary: 'Completed 5-4-3-2-1 sensory grounding exercise.'
      });
    }
  };

  if (isFinished) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md mx-auto p-12 bg-white rounded-3xl border border-stone-100 shadow-xl text-center space-y-6"
      >
        <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Coins className="w-10 h-10 text-amber-600" />
        </div>
        <h3 className="text-2xl font-bold text-stone-800">Grounding Complete!</h3>
        <p className="text-stone-500">You've successfully centered yourself. Here's a reward for your effort.</p>
        <div className="inline-flex items-center gap-2 bg-amber-500 text-white px-6 py-3 rounded-2xl font-bold text-lg shadow-lg shadow-amber-200">
          <Sparkles className="w-5 h-5" />
          +25 Calm Coins
          <Sparkles className="w-5 h-5" />
        </div>
      </motion.div>
    );
  }

  const step = steps[currentStep];

  return (
    <div className="max-w-md mx-auto p-8 bg-white rounded-3xl border border-stone-100 shadow-xl">
      <div className="text-center mb-8">
        <h3 className="text-xl font-serif italic text-stone-800">5-4-3-2-1 Grounding</h3>
        <p className="text-sm text-stone-500 mt-2">Bring your focus back to the present moment.</p>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="flex flex-col items-center space-y-6"
        >
          <div className={`w-24 h-24 rounded-full ${step.bg} flex items-center justify-center`}>
            <step.icon className={`w-12 h-12 ${step.color}`} />
          </div>
          
          <div className="text-center">
            <span className={`text-6xl font-bold ${step.color} opacity-20 block mb-2`}>{step.id}</span>
            <p className="text-lg font-medium text-stone-700">{step.label}</p>
          </div>

          <div className="w-full flex justify-center gap-2">
            {steps.map((_, i) => (
              <div 
                key={i} 
                className={`h-1.5 rounded-full transition-all duration-300 ${i === currentStep ? 'w-8 bg-stone-800' : 'w-2 bg-stone-200'}`} 
              />
            ))}
          </div>

          <button
            onClick={next}
            className={`w-full py-4 rounded-2xl font-medium transition-all ${
              currentStep === steps.length - 1 
              ? 'bg-emerald-600 text-white' 
              : 'bg-stone-100 text-stone-800 hover:bg-stone-200'
            }`}
          >
            {currentStep === steps.length - 1 ? 'Finish' : 'Next'}
          </button>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
