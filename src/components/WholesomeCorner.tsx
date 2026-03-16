import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, 
  Heart, 
  Smile, 
  Music, 
  Tv, 
  ExternalLink,
  Sparkles,
  Search
} from 'lucide-react';
import { haptics } from '../utils/haptics';

interface WholesomeItem {
  id: string;
  title: string;
  type: 'video' | 'music';
  category: 'funny' | 'peaceful' | 'inspiring';
  thumbnail: string;
  url: string;
}

export const WholesomeCorner: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'video' | 'music'>('all');

  const items: WholesomeItem[] = [
    { id: '1', title: 'Puppy First Steps', type: 'video', category: 'funny', thumbnail: 'https://picsum.photos/seed/puppy/400/225', url: '#' },
    { id: '2', title: 'Morning Forest Walk', type: 'video', category: 'peaceful', thumbnail: 'https://picsum.photos/seed/forest/400/225', url: '#' },
    { id: '3', title: 'Lofi Beats for Cozy Days', type: 'music', category: 'peaceful', thumbnail: 'https://picsum.photos/seed/lofi/400/225', url: '#' },
    { id: '4', title: 'Wholesome Dad Jokes', type: 'video', category: 'funny', thumbnail: 'https://picsum.photos/seed/jokes/400/225', url: '#' },
    { id: '5', title: 'Uplifting Piano Melodies', type: 'music', category: 'inspiring', thumbnail: 'https://picsum.photos/seed/piano/400/225', url: '#' },
    { id: '6', title: 'Kindness in the Wild', type: 'video', category: 'inspiring', thumbnail: 'https://picsum.photos/seed/kindness/400/225', url: '#' },
  ];

  const filteredItems = filter === 'all' ? items : items.filter(i => i.type === filter);

  return (
    <div className="max-w-5xl mx-auto space-y-12 p-4">
      <div className="text-center space-y-2">
        <h2 className="text-3xl italic">Wholesome Corner</h2>
        <p className="text-stone-500 font-serif">A curated collection of things that make the heart feel light.</p>
      </div>

      <div className="flex justify-center gap-4">
        {(['all', 'video', 'music'] as const).map(f => (
          <button
            key={f}
            onClick={() => { haptics.light(); setFilter(f); }}
            className={`soft-pill text-sm font-bold uppercase tracking-widest border ${
              filter === f ? 'bg-stone-900 text-white border-stone-900' : 'bg-white text-stone-400 border-stone-100 hover:border-stone-200'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredItems.map(item => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="group cursor-pointer"
              onClick={() => haptics.medium()}
            >
              <div className="relative aspect-video rounded-[2rem] overflow-hidden mb-4 shadow-sm group-hover:shadow-xl transition-all duration-500">
                <img 
                  src={item.thumbnail} 
                  alt={item.title} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                  <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center text-stone-900 transform group-hover:scale-110 transition-transform">
                    {item.type === 'video' ? <Play className="w-6 h-6 fill-current" /> : <Music className="w-6 h-6" />}
                  </div>
                </div>
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-stone-800">
                    {item.category}
                  </span>
                </div>
              </div>
              <div className="px-2">
                <h4 className="text-lg font-serif italic text-stone-800 group-hover:text-stone-900 transition-colors">
                  {item.title}
                </h4>
                <p className="text-xs text-stone-400 uppercase tracking-widest mt-1">
                  {item.type}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="cozy-card bg-amber-50/30 border-amber-100 flex items-center gap-6 p-8">
        <div className="w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 shrink-0">
          <Sparkles className="w-8 h-8" />
        </div>
        <div>
          <h4 className="text-xl italic text-amber-900 mb-1">Need a quick laugh?</h4>
          <p className="text-stone-600 leading-relaxed">
            Sometimes a 30-second clip of a clumsy kitten is all it takes to reset your perspective. We've gathered the best of the wholesome web just for you.
          </p>
        </div>
      </div>
    </div>
  );
};
