import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Wind, Heart, Shield, Sparkles, X, ArrowRight } from 'lucide-react';
import { haptics } from '../utils/haptics';

const deescalationSteps = [
  {
    title: "Stop & Breathe",
    text: "Take a slow, deep breath. Inhale for 4, hold for 4, exhale for 8.",
    icon: Wind,
    color: "bg-blue-50 text-blue-600"
  },
  {
    title: "Ground Your Body",
    text: "Press your feet firmly into the floor. Feel the weight of your body being supported.",
    icon: Shield,
    color: "bg-emerald-50 text-emerald-600"
  },
  {
    title: "Name the Feeling",
    text: "Say it out loud: 'I am feeling [emotion] right now.' It's okay to feel this.",
    icon: Heart,
    color: "bg-rose-50 text-rose-600"
  },
  {
    title: "Release Tension",
    text: "Drop your shoulders. Unclench your jaw. Let your hands go soft.",
    icon: Sparkles,
    color: "bg-amber-50 text-amber-600"
  }
];

export const CalmDownWidget: React.FC<{ onClose?: () => void }> = ({ onClose }) => {
  const [step, setStep] = useState(0);

  const nextStep = () => {
    if (step < deescalationSteps.length - 1) {
      haptics.medium();
      setStep(s => s + 1);
    } else {
      haptics.success();
      if (onClose) onClose();
    }
  };

  const current = deescalationSteps[step];

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="cozy-card max-w-sm w-full mx-auto relative overflow-hidden"
    >
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl italic">Calm Down</h3>
        {onClose && (
          <button onClick={onClose} className="p-2 text-stone-400 hover:text-stone-600">
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="space-y-6"
        >
          <div className={`w-16 h-16 rounded-2xl ${current.color} flex items-center justify-center mx-auto`}>
            <current.icon className="w-8 h-8" />
          </div>

          <div className="text-center space-y-2">
            <h4 className="text-lg font-bold text-stone-800">{current.title}</h4>
            <p className="text-stone-600 leading-relaxed">{current.text}</p>
          </div>

          <div className="flex justify-center gap-2">
            {deescalationSteps.map((_, i) => (
              <div 
                key={i} 
                className={`h-1 rounded-full transition-all duration-500 ${i === step ? 'w-8 bg-stone-800' : 'w-2 bg-stone-200'}`} 
              />
            ))}
          </div>

          <button
            onClick={nextStep}
            className="w-full py-4 bg-stone-900 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-stone-800 transition-all"
          >
            {step === deescalationSteps.length - 1 ? "I'm feeling better" : "Next Step"}
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
};
