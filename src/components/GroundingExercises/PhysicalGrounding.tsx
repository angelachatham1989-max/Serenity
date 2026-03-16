import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Footprints, Move, Wind } from 'lucide-react';
import { haptics } from '../../utils/haptics';

const steps = [
  {
    title: "Feel your feet",
    desc: "Press your feet firmly into the floor. Notice the pressure and the texture of the surface beneath you.",
    icon: Footprints,
    action: "I feel the floor"
  },
  {
    title: "Shoulder drop",
    desc: "Inhale deeply, lift your shoulders to your ears, and then drop them heavily as you exhale.",
    icon: Move,
    action: "Shoulders dropped"
  },
  {
    title: "Object weight",
    desc: "Pick up a nearby object. Notice its weight, temperature, and texture in your hands.",
    icon: Wind,
    action: "I notice the weight"
  }
];

export const PhysicalGrounding: React.FC = () => {
  const [step, setStep] = useState(0);

  return (
    <div className="max-w-md mx-auto p-8 bg-white rounded-3xl border border-stone-100 shadow-xl">
      <div className="text-center mb-8">
        <h3 className="text-xl font-serif italic text-stone-800">Physical Connection</h3>
        <p className="text-sm text-stone-500 mt-2">Connect with your physical body and surroundings.</p>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="space-y-8 text-center"
        >
          <div className="w-20 h-20 bg-stone-50 rounded-full flex items-center justify-center mx-auto text-stone-800">
            {React.createElement(steps[step].icon, { className: "w-10 h-10" })}
          </div>

          <div className="space-y-3">
            <h4 className="text-lg font-bold text-stone-800">{steps[step].title}</h4>
            <p className="text-stone-600 leading-relaxed">{steps[step].desc}</p>
          </div>

          <button
            onClick={() => {
              if (step === steps.length - 1) {
                haptics.success();
                setStep(0);
              } else {
                haptics.medium();
                setStep(s => s + 1);
              }
            }}
            className="w-full py-4 bg-stone-900 text-white rounded-2xl font-bold hover:bg-stone-800 transition-all"
          >
            {steps[step].action}
          </button>

          <div className="flex justify-center gap-2">
            {steps.map((_, i) => (
              <div key={i} className={`h-1 w-8 rounded-full ${i === step ? 'bg-stone-800' : 'bg-stone-100'}`} />
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
