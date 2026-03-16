import React from 'react';
import { motion } from 'motion/react';
import { AlertTriangle, Info } from 'lucide-react';

export const distortions = [
  {
    name: "All-or-Nothing Thinking",
    desc: "Seeing things in black and white. If your performance falls short of perfect, you see yourself as a total failure.",
    example: "If I don't get an A on this test, I'm a complete idiot."
  },
  {
    name: "Catastrophizing",
    desc: "Expecting the worst-case scenario to happen, no matter how unlikely it is.",
    example: "I made a mistake at work; I'm definitely going to get fired and lose my house."
  },
  {
    name: "Overgeneralization",
    desc: "Seeing a single negative event as a never-ending pattern of defeat.",
    example: "She didn't text me back. Nobody ever wants to talk to me."
  },
  {
    name: "Mental Filter",
    desc: "Picking out a single negative detail and dwelling on it exclusively, so that your vision of all reality becomes darkened.",
    example: "I got 10 compliments, but one person criticized my shoes. The whole night was a disaster."
  },
  {
    name: "Mind Reading",
    desc: "Arbitrarily concluding that someone is reacting negatively to you without checking it out.",
    example: "He looked at me weirdly; he must think I'm annoying."
  },
  {
    name: "Should Statements",
    desc: "Trying to motivate yourself with 'shoulds' and 'shouldn'ts', as if you had to be whipped and punished before you could be expected to do anything.",
    example: "I should be able to handle this without getting upset."
  }
];

export const DistortionLibrary: React.FC = () => {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-serif italic text-stone-800">Common Cognitive Distortions</h3>
        <p className="text-stone-500 mt-2">Identifying these patterns is the first step to reframing them.</p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {distortions.map((d, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-6 bg-white border border-stone-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-start gap-4">
              <div className="p-2 bg-amber-50 rounded-xl">
                <AlertTriangle className="w-5 h-5 text-amber-600" />
              </div>
              <div className="space-y-2">
                <h4 className="font-bold text-stone-800">{d.name}</h4>
                <p className="text-sm text-stone-600 leading-relaxed">{d.desc}</p>
                <div className="flex items-start gap-2 p-3 bg-stone-50 rounded-lg border border-stone-100 italic text-xs text-stone-500">
                  <Info className="w-3 h-3 mt-0.5 shrink-0" />
                  <span>Example: "{d.example}"</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
