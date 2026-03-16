import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, 
  Utensils, 
  Play, 
  MessageCircle, 
  Sparkles, 
  Trash2, 
  Palette, 
  ShoppingBag, 
  Coins,
  Check,
  Lock,
  X,
  Edit2,
  Apple,
  Coffee,
  Cookie,
  Cherry,
  Music,
  BookOpen,
  Moon,
  Circle,
  Square,
  Star,
  Activity
} from 'lucide-react';
import { haptics } from '../../utils/haptics';
import { getCoins, addCoins, subtractCoins } from '../../utils/coins';

type PetState = 'idle' | 'happy' | 'eating' | 'playing' | 'thinking' | 'transforming' | 'sleeping';

interface Customization {
  color: string;
  accessory: 'none' | 'crown' | 'glasses' | 'scarf';
  shape: 'round' | 'square' | 'heart' | 'star';
}

interface ShopItem {
  id: string;
  name: string;
  type: 'color' | 'accessory' | 'shape';
  value: string;
  price: number;
  unlocked: boolean;
}

export const PetCompanion: React.FC = () => {
  const [state, setState] = useState<PetState>('idle');
  const [petName, setPetName] = useState(() => localStorage.getItem('pet_name') || 'Lumi');
  const [isRenaming, setIsRenaming] = useState(false);
  const [newName, setNewName] = useState(petName);
  
  const [message, setMessage] = useState(`Hi! I'm ${petName}. I'm your emotional support companion.`);
  const [worry, setWorry] = useState('');
  const [showWorryInput, setShowWorryInput] = useState(false);
  const [hearts, setHearts] = useState<{ id: number; x: number; y: number }[]>([]);
  
  // Interaction Sub-menus
  const [interactionView, setInteractionView] = useState<'none' | 'food' | 'play'>('none');

  // Customization & Shop State
  const [view, setView] = useState<'main' | 'customize' | 'shop'>('main');
  const [coins, setCoins] = useState(getCoins());
  const [previewItem, setPreviewItem] = useState<ShopItem | null>(null);
  
  const [customization, setCustomization] = useState<Customization>(() => {
    const saved = localStorage.getItem('lumi_customization');
    return saved ? JSON.parse(saved) : { color: 'bg-emerald-400', accessory: 'none', shape: 'round' };
  });
  
  const [shopItems, setShopItems] = useState<ShopItem[]>(() => {
    const saved = localStorage.getItem('lumi_shop_items');
    return saved ? JSON.parse(saved) : [
      { id: 'c1', name: 'Sky Blue', type: 'color', value: 'bg-sky-400', price: 50, unlocked: false },
      { id: 'c2', name: 'Rose Pink', type: 'color', value: 'bg-rose-400', price: 50, unlocked: false },
      { id: 'c3', name: 'Amber Glow', type: 'color', value: 'bg-amber-400', price: 50, unlocked: false },
      { id: 'c4', name: 'Royal Violet', type: 'color', value: 'bg-violet-400', price: 100, unlocked: false },
      { id: 'a1', name: 'Golden Crown', type: 'accessory', value: 'crown', price: 200, unlocked: false },
      { id: 'a2', name: 'Cool Glasses', type: 'accessory', value: 'glasses', price: 150, unlocked: false },
      { id: 'a3', name: 'Cozy Scarf', type: 'accessory', value: 'scarf', price: 120, unlocked: false },
      { id: 's1', name: 'Square Friend', type: 'shape', value: 'square', price: 150, unlocked: false },
      { id: 's2', name: 'Heart Shape', type: 'shape', value: 'heart', price: 250, unlocked: false },
      { id: 's3', name: 'Star Shape', type: 'shape', value: 'star', price: 300, unlocked: false },
    ];
  });

  useEffect(() => {
    localStorage.setItem('pet_name', petName);
    setMessage(prev => prev.replace(/Lumi|Kiki|Limo/g, petName));
  }, [petName]);

  useEffect(() => {
    localStorage.setItem('lumi_customization', JSON.stringify(customization));
  }, [customization]);

  useEffect(() => {
    localStorage.setItem('lumi_shop_items', JSON.stringify(shopItems));
  }, [shopItems]);

  useEffect(() => {
    const handleCoinsUpdate = (e: any) => setCoins(e.detail);
    window.addEventListener('coinsUpdated', handleCoinsUpdate);
    return () => window.removeEventListener('coinsUpdated', handleCoinsUpdate);
  }, []);

  const messages = [
    "You're doing a great job just being here.",
    "It's okay to feel whatever you're feeling.",
    "I'm so glad we're friends!",
    "Take a deep breath with me... in... and out...",
    "You are stronger than you think.",
    "I'm here for you, always.",
    "I'm listening. You can tell me anything.",
    "You deserve to feel safe and calm.",
    "I'm proud of you for taking care of yourself today."
  ];

  useEffect(() => {
    if (state !== 'idle' && state !== 'thinking' && state !== 'sleeping') {
      const timer = setTimeout(() => setState('idle'), 2000);
      return () => clearTimeout(timer);
    }
  }, [state]);

  const handlePet = () => {
    haptics.light();
    setState('happy');
    const newHeart = { id: Date.now(), x: Math.random() * 100 - 50, y: -50 };
    setHearts(prev => [...prev, newHeart]);
    setTimeout(() => setHearts(prev => prev.filter(h => h.id !== newHeart.id)), 1000);
    setMessage("That feels nice! I'm right here with you.");
  };

  const handleFeed = (foodType: string) => {
    haptics.medium();
    setState('eating');
    setMessage(`Mmm, I love ${foodType}! Thank you for taking care of me.`);
    setInteractionView('none');
  };

  const handlePlay = (activity: string) => {
    haptics.medium();
    if (activity === 'Nap') {
      setState('sleeping');
      setMessage("Zzz... resting is important for both of us.");
    } else {
      setState('playing');
      setMessage(`Yay! ${activity} is my favorite thing to do with you.`);
    }
    setInteractionView('none');
  };

  const handleTalk = () => {
    haptics.light();
    setState('thinking');
    const randomMsg = messages[Math.floor(Math.random() * messages.length)];
    setMessage(randomMsg);
    setTimeout(() => setState('idle'), 3000);
  };

  const handleGiveWorry = () => {
    if (!worry.trim()) return;
    haptics.success();
    setState('transforming');
    setMessage("I've got it. I'll hold this for you so you don't have to.");
    setWorry('');
    setShowWorryInput(false);
    
    setTimeout(() => {
      setState('happy');
      setMessage("There. I've turned that heavy thought into a little star.");
      addCoins(20);
    }, 3000);
  };

  const handlePurchase = (item: ShopItem) => {
    if (subtractCoins(item.price)) {
      haptics.success();
      setShopItems(prev => prev.map(i => i.id === item.id ? { ...i, unlocked: true } : i));
      setPreviewItem(null);
    } else {
      haptics.error();
      setMessage("You need more Calm Coins for that! Keep practicing self-care.");
    }
  };

  const handleRename = () => {
    if (newName.trim()) {
      setPetName(newName.trim());
      setIsRenaming(false);
      haptics.success();
    }
  };

  const renderPetBody = (custom: Customization) => {
    const shape = custom.shape;
    const color = custom.color;
    
    return (
      <div className="relative w-40 h-40 flex items-center justify-center">
        {/* Body Shape */}
        <div 
          className={`absolute inset-0 ${color} shadow-lg border-4 border-black/10 transition-colors duration-500`}
          style={{ 
            clipPath: shape === 'heart' ? 'path("M80 142.35l-9.66-8.8C36 102.4 13.33 81.86 13.33 56.66 13.33 36.13 29.46 20 50 20c11.6 0 22.73 5.4 30 13.93C87.27 25.4 98.4 20 110 20c20.54 0 36.67 16.13 36.67 36.66 0 25.2-22.67 45.74-57 85.73L80 142.35z")' : 
                      shape === 'star' ? 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)' : 
                      shape === 'square' ? 'inset(0% rounded 20%)' : 'inset(0% rounded 40%)'
          }}
        />
        
        {/* Features (Eyes, Mouth, etc.) */}
        <div className="relative z-10 flex flex-col items-center">
          {/* Eyes */}
          <div className="flex space-x-8 mb-4">
            <motion.div 
              animate={state === 'happy' ? { scaleY: 0.2 } : state === 'sleeping' ? { scaleY: 0.1 } : { scaleY: 1 }}
              className="w-3 h-3 bg-stone-800 rounded-full" 
            />
            <motion.div 
              animate={state === 'happy' ? { scaleY: 0.2 } : state === 'sleeping' ? { scaleY: 0.1 } : { scaleY: 1 }}
              className="w-3 h-3 bg-stone-800 rounded-full" 
            />
          </div>
          {/* Mouth */}
          <motion.div 
            animate={
              state === 'happy' ? { scale: 1.5, borderRadius: '50%' } :
              state === 'eating' ? { scale: [1, 2, 1] } :
              state === 'sleeping' ? { scale: 0.5, opacity: 0.5 } :
              { scale: 1 }
            }
            className="w-4 h-2 bg-stone-800 rounded-full" 
          />
        </div>
        
        {/* Blush */}
        <div className="absolute bottom-12 left-6 w-4 h-2 bg-rose-300/50 blur-sm rounded-full z-10" />
        <div className="absolute bottom-12 right-6 w-4 h-2 bg-rose-300/50 blur-sm rounded-full z-10" />
      </div>
    );
  };

  const renderPet = (custom: Customization) => (
    <div className="relative w-64 h-64 flex items-center justify-center">
      <AnimatePresence>
        {hearts.map(heart => (
          <motion.div
            key={heart.id}
            initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
            animate={{ opacity: 1, scale: 1.5, x: heart.x, y: heart.y }}
            exit={{ opacity: 0, scale: 0 }}
            className="absolute text-rose-400 z-10"
          >
            <Heart fill="currentColor" className="w-6 h-6" />
          </motion.div>
        ))}
      </AnimatePresence>

      <motion.div
        animate={
          state === 'happy' ? { 
            scale: [1, 1.15, 1, 1.1, 1], 
            rotate: [0, 10, -10, 5, -5, 0],
            y: [0, -10, 0]
          } :
          state === 'playing' ? { 
            y: [0, -60, 0, -30, 0], 
            scale: [1, 0.8, 1.2, 0.9, 1.1, 1],
            rotate: [0, 360]
          } :
          state === 'eating' ? { 
            scale: [1, 1.2, 0.9, 1.1, 1], 
            x: [0, 8, -8, 4, -4, 0],
            skewX: [0, 5, -5, 0]
          } :
          state === 'thinking' ? {
            y: [0, -15, 0],
            rotate: [0, 2, -2, 0],
            scale: [1, 1.05, 1]
          } :
          state === 'sleeping' ? {
            scale: [1, 1.02, 1],
            opacity: [1, 0.8, 1]
          } :
          state === 'transforming' ? { 
            rotate: [0, 720], 
            scale: [1, 2, 0, 1], 
            filter: ['brightness(1) blur(0px)', 'brightness(3) blur(10px)', 'brightness(1) blur(0px)'],
            borderRadius: ['40%', '50%', '40%']
          } :
          { 
            y: [0, -8, 0],
            scaleX: [1, 1.02, 1],
            scaleY: [1, 0.98, 1]
          }
        }
        transition={
          state === 'idle' ? { duration: 4, repeat: Infinity, ease: "easeInOut" } :
          state === 'thinking' ? { duration: 3, repeat: Infinity, ease: "easeInOut" } :
          state === 'sleeping' ? { duration: 5, repeat: Infinity, ease: "easeInOut" } :
          state === 'playing' ? { duration: 0.8, ease: "easeOut" } :
          state === 'transforming' ? { duration: 3, ease: "easeInOut" } :
          { duration: 0.6, ease: "backOut" }
        }
        onClick={handlePet}
        className="cursor-pointer relative"
      >
        {/* Accessories */}
        {custom.accessory === 'crown' && (
          <motion.div 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="absolute -top-6 left-1/2 -translate-x-1/2 z-20 text-amber-400"
          >
            <Sparkles className="w-10 h-10 fill-current" />
          </motion.div>
        )}
        {custom.accessory === 'glasses' && (
          <div className="absolute top-14 left-1/2 -translate-x-1/2 z-20 flex gap-6">
            <div className="w-10 h-10 border-4 border-stone-800 rounded-full bg-stone-800/20" />
            <div className="w-10 h-10 border-4 border-stone-800 rounded-full bg-stone-800/20" />
            <div className="absolute top-4 left-1/2 -translate-x-1/2 w-8 h-1 bg-stone-800" />
          </div>
        )}
        {custom.accessory === 'scarf' && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 w-32 h-8 bg-rose-500 rounded-full border-b-4 border-rose-700" />
        )}

        {/* Main Body */}
        {renderPetBody(custom)}
        
        {/* Shadow */}
        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-32 h-4 bg-stone-200/50 blur-md rounded-full -z-10" />
      </motion.div>
    </div>
  );

  return (
    <div className="max-w-md mx-auto flex flex-col items-center space-y-8 p-4">
      {/* Header Info */}
      <div className="w-full flex justify-between items-center px-2">
        <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-stone-100 shadow-sm">
          <Coins className="w-4 h-4 text-amber-500" />
          <span className="text-sm font-bold text-stone-700">{coins}</span>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setView(view === 'customize' ? 'main' : 'customize')}
            className={`p-2 rounded-xl transition-all ${view === 'customize' ? 'bg-stone-900 text-white' : 'bg-white text-stone-500 border border-stone-100'}`}
          >
            <Palette className="w-5 h-5" />
          </button>
          <button 
            onClick={() => setView(view === 'shop' ? 'main' : 'shop')}
            className={`p-2 rounded-xl transition-all ${view === 'shop' ? 'bg-amber-500 text-white' : 'bg-white text-stone-500 border border-stone-100'}`}
          >
            <ShoppingBag className="w-5 h-5" />
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {view === 'main' && (
          <motion.div 
            key="main"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex flex-col items-center space-y-8 w-full"
          >
            <div className="flex flex-col items-center gap-2">
              {isRenaming ? (
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    value={newName} 
                    onChange={(e) => setNewName(e.target.value)}
                    className="px-4 py-2 bg-white border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-stone-800/10"
                    autoFocus
                  />
                  <button onClick={handleRename} className="p-2 bg-stone-900 text-white rounded-xl"><Check className="w-5 h-5" /></button>
                  <button onClick={() => setIsRenaming(false)} className="p-2 bg-stone-100 text-stone-500 rounded-xl"><X className="w-5 h-5" /></button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <h2 className="text-2xl font-serif italic text-stone-800">{petName}</h2>
                  <button onClick={() => setIsRenaming(true)} className="p-1 text-stone-300 hover:text-stone-500 transition-colors"><Edit2 className="w-4 h-4" /></button>
                </div>
              )}
              <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-stone-400">
                <Activity className="w-3 h-3" /> Emotional Support Companion
              </div>
            </div>

            {renderPet(customization)}

            {/* Speech Bubble */}
            <motion.div 
              key={message}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-8 rounded-[2.5rem] border border-stone-100 shadow-sm relative max-w-xs text-center warm-shadow"
            >
              <p className="text-stone-700 font-serif italic text-lg leading-relaxed">"{message}"</p>
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white border-l border-t border-stone-100 rotate-45" />
            </motion.div>

            {/* Interaction Buttons */}
            <div className="grid grid-cols-4 gap-4 w-full">
              <ActionButton icon={Heart} label="Pet" onClick={handlePet} color="text-rose-500" bgColor="bg-rose-50/50" />
              <ActionButton 
                icon={Utensils} 
                label="Feed" 
                onClick={() => setInteractionView(interactionView === 'food' ? 'none' : 'food')} 
                color="text-amber-500" 
                bgColor="bg-amber-50/50" 
                active={interactionView === 'food'}
              />
              <ActionButton 
                icon={Play} 
                label="Play" 
                onClick={() => setInteractionView(interactionView === 'play' ? 'none' : 'play')} 
                color="text-sky-500" 
                bgColor="bg-sky-50/50" 
                active={interactionView === 'play'}
              />
              <ActionButton icon={MessageCircle} label="Talk" onClick={handleTalk} color="text-emerald-500" bgColor="bg-emerald-50/50" />
            </div>

            {/* Sub-menus */}
            <AnimatePresence>
              {interactionView === 'food' && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="w-full grid grid-cols-4 gap-2"
                >
                  <SubActionButton icon={Apple} label="Apple" onClick={() => handleFeed('an apple')} />
                  <SubActionButton icon={Cookie} label="Cookie" onClick={() => handleFeed('a cookie')} />
                  <SubActionButton icon={Coffee} label="Tea" onClick={() => handleFeed('some tea')} />
                  <SubActionButton icon={Cherry} label="Berries" onClick={() => handleFeed('some berries')} />
                </motion.div>
              )}
              {interactionView === 'play' && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="w-full grid grid-cols-4 gap-2"
                >
                  <SubActionButton icon={Activity} label="Ball" onClick={() => handlePlay('Playing ball')} />
                  <SubActionButton icon={Music} label="Music" onClick={() => handlePlay('Dancing')} />
                  <SubActionButton icon={BookOpen} label="Read" onClick={() => handlePlay('Reading')} />
                  <SubActionButton icon={Moon} label="Nap" onClick={() => handlePlay('Nap')} />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Play Therapy: Give Worry */}
            <div className="w-full space-y-4">
              {!showWorryInput ? (
                <button
                  onClick={() => { haptics.light(); setShowWorryInput(true); }}
                  className="w-full py-5 bg-stone-900 text-white rounded-[2rem] font-bold flex items-center justify-center gap-2 hover:bg-stone-800 transition-all shadow-xl"
                >
                  <Sparkles className="w-5 h-5 text-amber-400" />
                  Give {petName} a Worry
                </button>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-3"
                >
                  <textarea
                    value={worry}
                    onChange={(e) => setWorry(e.target.value)}
                    placeholder={`What's weighing on you? Type it here and ${petName} will hold it for you...`}
                    className="w-full h-32 p-6 bg-white border border-stone-200 rounded-[2rem] focus:outline-none focus:ring-4 focus:ring-stone-800/5 focus:border-stone-800 transition-all text-base font-serif italic resize-none shadow-inner"
                  />
                  <div className="flex gap-3">
                    <button
                      onClick={() => setShowWorryInput(false)}
                      className="flex-1 py-4 bg-stone-100 text-stone-600 rounded-2xl font-bold text-sm"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleGiveWorry}
                      disabled={!worry.trim()}
                      className="flex-[2] py-4 bg-stone-900 text-white rounded-2xl font-bold text-sm disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                      <Trash2 className="w-4 h-4" />
                      Release Worry
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}

        {view === 'customize' && (
          <motion.div 
            key="customize"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="w-full space-y-8"
          >
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-serif italic text-stone-800">Customize {petName}</h3>
              <button onClick={() => setView('main')} className="p-2 text-stone-400 hover:text-stone-600"><X className="w-5 h-5" /></button>
            </div>

            <div className="flex justify-center py-4">
              {renderPet(customization)}
            </div>

            <div className="space-y-6">
              <div className="space-y-3">
                <span className="text-xs font-bold uppercase tracking-widest text-stone-400">Color</span>
                <div className="flex gap-3 overflow-x-auto pb-2">
                  <ColorOption 
                    color="bg-emerald-400" 
                    selected={customization.color === 'bg-emerald-400'} 
                    onClick={() => setCustomization(prev => ({ ...prev, color: 'bg-emerald-400' }))}
                  />
                  {shopItems.filter(i => i.type === 'color' && i.unlocked).map(item => (
                    <ColorOption 
                      key={item.id}
                      color={item.value} 
                      selected={customization.color === item.value} 
                      onClick={() => setCustomization(prev => ({ ...prev, color: item.value }))}
                    />
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <span className="text-xs font-bold uppercase tracking-widest text-stone-400">Shape</span>
                <div className="flex gap-3">
                  <ShapeOption icon={Circle} selected={customization.shape === 'round'} onClick={() => setCustomization(prev => ({ ...prev, shape: 'round' }))} />
                  {shopItems.filter(i => i.type === 'shape' && i.unlocked).map(item => (
                    <ShapeOption 
                      key={item.id}
                      icon={item.value === 'square' ? Square : item.value === 'star' ? Star : Heart} 
                      selected={customization.shape === item.value} 
                      onClick={() => setCustomization(prev => ({ ...prev, shape: item.value as any }))} 
                    />
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <span className="text-xs font-bold uppercase tracking-widest text-stone-400">Accessories</span>
                <div className="grid grid-cols-3 gap-3">
                  <AccessoryOption 
                    label="None" 
                    selected={customization.accessory === 'none'} 
                    onClick={() => setCustomization(prev => ({ ...prev, accessory: 'none' }))}
                  />
                  {shopItems.filter(i => i.type === 'accessory' && i.unlocked).map(item => (
                    <AccessoryOption 
                      key={item.id}
                      label={item.name}
                      selected={customization.accessory === item.value}
                      onClick={() => setCustomization(prev => ({ ...prev, accessory: item.value as any }))}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {view === 'shop' && (
          <motion.div 
            key="shop"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="w-full space-y-6"
          >
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-serif italic text-stone-800">Boutique</h3>
              <button onClick={() => { setView('main'); setPreviewItem(null); }} className="p-2 text-stone-400 hover:text-stone-600"><X className="w-5 h-5" /></button>
            </div>

            {/* Preview Section */}
            <div className="cozy-card bg-stone-50 flex flex-col items-center py-8 relative overflow-hidden">
              <div className="absolute top-4 left-4 text-[10px] font-bold uppercase tracking-widest text-stone-400">Preview</div>
              {renderPet(previewItem ? {
                ...customization,
                [previewItem.type]: previewItem.value
              } : customization)}
              {previewItem && (
                <button 
                  onClick={() => setPreviewItem(null)}
                  className="mt-4 text-xs text-stone-400 hover:text-stone-600 underline"
                >
                  Clear Preview
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              {shopItems.map(item => (
                <div 
                  key={item.id}
                  className={`p-4 rounded-2xl border-2 transition-all cursor-pointer ${previewItem?.id === item.id ? 'border-stone-800 bg-stone-50' : item.unlocked ? 'border-emerald-100 bg-emerald-50/30' : 'border-stone-100 bg-white'}`}
                  onClick={() => {
                    if (!item.unlocked) {
                      setPreviewItem(item);
                      haptics.light();
                    }
                  }}
                >
                  <div className="flex flex-col items-center space-y-3">
                    {item.type === 'color' ? (
                      <div className={`w-12 h-12 ${item.value} rounded-xl border border-black/5`} />
                    ) : (
                      <div className="w-12 h-12 bg-stone-50 rounded-xl flex items-center justify-center text-stone-400">
                        {item.value === 'crown' ? <Sparkles className="w-6 h-6" /> : item.value === 'glasses' ? <Palette className="w-6 h-6" /> : <Activity className="w-6 h-6" />}
                      </div>
                    )}
                    <div className="text-center">
                      <span className="block text-sm font-bold text-stone-800">{item.name}</span>
                      <span className="text-[10px] text-stone-400 uppercase tracking-widest">{item.type}</span>
                    </div>
                    
                    {item.unlocked ? (
                      <div className="flex items-center gap-1 text-emerald-600 text-xs font-bold">
                        <Check className="w-3 h-3" /> Unlocked
                      </div>
                    ) : (
                      <button
                        onClick={(e) => { e.stopPropagation(); handlePurchase(item); }}
                        className="w-full py-2 bg-stone-900 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-2 hover:bg-stone-800 transition-all"
                      >
                        <Coins className="w-3 h-3 text-amber-400" />
                        {item.price}
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

function ActionButton({ icon: Icon, label, onClick, color, bgColor, active }: any) {
  return (
    <button
      onClick={onClick}
      className="flex flex-col items-center space-y-2 group"
    >
      <div className={`w-14 h-14 ${active ? 'bg-stone-900 text-white' : bgColor} rounded-2xl flex items-center justify-center ${active ? '' : color} transition-all group-hover:scale-110 group-active:scale-95 shadow-sm border border-white/50`}>
        <Icon className="w-6 h-6" />
      </div>
      <span className="text-[10px] font-bold uppercase tracking-widest text-stone-400">{label}</span>
    </button>
  );
}

function SubActionButton({ icon: Icon, label, onClick }: any) {
  return (
    <button
      onClick={onClick}
      className="flex flex-col items-center p-2 bg-white border border-stone-100 rounded-xl hover:bg-stone-50 transition-all"
    >
      <Icon className="w-5 h-5 text-stone-600 mb-1" />
      <span className="text-[8px] font-bold uppercase tracking-widest text-stone-400">{label}</span>
    </button>
  );
}

function ColorOption({ color, selected, onClick }: any) {
  return (
    <button 
      onClick={onClick}
      className={`w-12 h-12 rounded-xl shrink-0 border-2 transition-all ${color} ${selected ? 'border-stone-800 scale-110 shadow-md' : 'border-transparent hover:scale-105'}`}
    >
      {selected && <Check className="w-4 h-4 text-white mx-auto" />}
    </button>
  );
}

function ShapeOption({ icon: Icon, selected, onClick }: any) {
  return (
    <button 
      onClick={onClick}
      className={`w-12 h-12 rounded-xl shrink-0 border-2 transition-all flex items-center justify-center ${selected ? 'border-stone-800 bg-stone-900 text-white' : 'border-stone-100 bg-white text-stone-400'}`}
    >
      <Icon className="w-6 h-6" />
    </button>
  );
}

function AccessoryOption({ label, selected, locked, onClick }: any) {
  return (
    <button 
      onClick={onClick}
      className={`p-3 rounded-xl border-2 text-xs font-bold transition-all flex items-center justify-center gap-2 ${selected ? 'bg-stone-800 text-white border-stone-800' : 'bg-white text-stone-600 border-stone-100 hover:border-stone-200'}`}
    >
      {locked && <Lock className="w-3 h-3" />}
      {label}
    </button>
  );
}
