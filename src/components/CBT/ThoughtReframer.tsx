import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, CheckCircle2, AlertCircle, HelpCircle } from 'lucide-react';
import { haptics } from '../../utils/haptics';
import { distortions } from './DistortionLibrary';
import { saveSession } from '../SessionHistory';

const steps = [
  {
    title: "The Situation",
    desc: "What happened? Just the facts.",
    placeholder: "e.g., I made a mistake in a presentation at work today."
  },
  {
    title: "The Hot Thought",
    desc: "What is the loudest, most painful thought in your head right now?",
    placeholder: "e.g., I'm incompetent and everyone thinks I'm a joke."
  },
  {
    title: "Identify Distortions",
    desc: "Which patterns do you recognize in this thought?",
    type: "selection"
  },
  {
    title: "The Reframe",
    desc: "What is a more balanced, realistic way to look at this?",
    placeholder: "e.g., I made one mistake, but the rest of the presentation went well. I am still learning."
  }
];

export const ThoughtReframer: React.FC<{ onNavigateToLibrary?: () => void }> = ({ onNavigateToLibrary }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [data, setData] = useState({
    situation: '',
    thought: '',
    selectedDistortions: [] as string[],
    reframe: ''
  });

  const next = () => {
    if (currentStep < steps.length - 1) {
      haptics.medium();
      setCurrentStep(prev => prev + 1);
    } else {
      haptics.success();
      saveSession({
        type: 'cbt',
        summary: `Reframed: "${data.thought.substring(0, 30)}..." to "${data.reframe.substring(0, 30)}..."`
      });
      setCurrentStep(prev => prev + 1); // Final summary step
    }
  };

  const toggleDistortion = (name: string) => {
    haptics.light();
    setData(prev => ({
      ...prev,
      selectedDistortions: prev.selectedDistortions.includes(name)
        ? prev.selectedDistortions.filter(d => d !== name)
        : [...prev.selectedDistortions, name]
    }));
  };

  const isStepValid = () => {
    if (currentStep === 0) return data.situation.length > 5;
    if (currentStep === 1) return data.thought.length > 5;
    if (currentStep === 2) return data.selectedDistortions.length > 0;
    if (currentStep === 3) return data.reframe.length > 5;
    return true;
  };

  if (currentStep === steps.length) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-xl mx-auto p-8 bg-white rounded-[2rem] border border-emerald-100 shadow-xl space-y-6"
      >
        <div className="flex items-center gap-3 text-emerald-600 mb-4">
          <CheckCircle2 className="w-8 h-8" />
          <h3 className="text-2xl font-serif italic">Thought Reframed</h3>
        </div>

        <p className="text-sm text-stone-600 leading-relaxed">
          Great job challenging that thought. Recognizing these patterns is a powerful step toward emotional balance.
        </p>
        
        <div className="space-y-4">
          <SummaryItem label="Situation" value={data.situation} />
          <SummaryItem label="Original Thought" value={data.thought} isNegative />
          <div className="flex flex-wrap gap-2">
            {data.selectedDistortions.map(d => (
              <span key={d} className="px-3 py-1 bg-amber-50 text-amber-700 text-xs font-medium rounded-full border border-amber-100">
                {d}
              </span>
            ))}
          </div>
          <SummaryItem label="New Perspective" value={data.reframe} isPositive />
        </div>

        <div className="p-4 bg-stone-50 rounded-2xl border border-stone-100 space-y-3">
          <p className="text-xs text-stone-500 font-medium">
            Want to learn more about the distortions you identified?
          </p>
          <button 
            onClick={() => onNavigateToLibrary?.()}
            className="text-xs font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1 transition-colors"
          >
            Explore the Distortion Library
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        <button 
          onClick={() => {
            haptics.light();
            setCurrentStep(0);
            setData({ situation: '', thought: '', selectedDistortions: [], reframe: '' });
          }}
          className="w-full py-4 bg-stone-900 text-white rounded-2xl font-bold hover:bg-stone-800 transition-all mt-2"
        >
          Reframe another thought
        </button>
      </motion.div>
    );
  }

  const step = steps[currentStep];

  return (
    <div className="max-w-xl mx-auto p-8 bg-white rounded-[2rem] border border-stone-100 shadow-xl">
      <div className="mb-8 flex justify-between items-center">
        <div>
          <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Step {currentStep + 1} of 4</span>
          <h3 className="text-2xl font-serif italic text-stone-800 mt-1">{step.title}</h3>
          <p className="text-sm text-stone-500 mt-1">{step.desc}</p>
        </div>
        <div className="w-12 h-12 bg-stone-50 rounded-2xl flex items-center justify-center text-stone-400">
          <HelpCircle className="w-6 h-6" />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="space-y-6"
        >
          {step.type === 'selection' ? (
            <div className="grid grid-cols-1 gap-2">
              {distortions.map(d => (
                <button
                  key={d.name}
                  onClick={() => toggleDistortion(d.name)}
                  className={`p-4 rounded-xl text-left text-sm transition-all border ${
                    data.selectedDistortions.includes(d.name)
                      ? 'bg-amber-50 border-amber-300 text-amber-900 shadow-sm'
                      : 'bg-stone-50 border-stone-100 text-stone-600 hover:border-stone-200'
                  }`}
                >
                  <div className="font-bold">{d.name}</div>
                  <div className="text-xs opacity-70 mt-1">{d.desc}</div>
                </button>
              ))}
            </div>
          ) : (
            <textarea
              value={currentStep === 0 ? data.situation : currentStep === 1 ? data.thought : data.reframe}
              onChange={(e) => {
                const val = e.target.value;
                if (currentStep === 0) setData(prev => ({ ...prev, situation: val }));
                if (currentStep === 1) setData(prev => ({ ...prev, thought: val }));
                if (currentStep === 3) setData(prev => ({ ...prev, reframe: val }));
              }}
              placeholder={step.placeholder}
              className="w-full h-32 p-4 bg-stone-50 border border-stone-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-sm resize-none"
            />
          )}

          <button
            onClick={next}
            disabled={!isStepValid()}
            className="w-full py-4 bg-stone-900 text-white rounded-2xl font-bold hover:bg-stone-800 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {currentStep === steps.length - 1 ? 'Complete Reframe' : 'Continue'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

function SummaryItem({ label, value, isNegative, isPositive }: any) {
  return (
    <div className={`p-4 rounded-2xl border ${
      isNegative ? 'bg-rose-50 border-rose-100' : 
      isPositive ? 'bg-emerald-50 border-emerald-100' : 
      'bg-stone-50 border-stone-100'
    }`}>
      <div className="text-[10px] font-bold uppercase tracking-widest text-stone-400 mb-1">{label}</div>
      <p className={`text-sm leading-relaxed ${
        isNegative ? 'text-rose-900' : 
        isPositive ? 'text-emerald-900' : 
        'text-stone-800'
      }`}>
        {value}
      </p>
    </div>
  );
}
