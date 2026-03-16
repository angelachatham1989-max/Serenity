import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, 
  Brain, 
  Sparkles, 
  Wind, 
  MessageCircle, 
  ShieldAlert,
  Home,
  ShoppingBag,
  Bell,
  Tv,
  Music,
  User,
  Menu,
  X,
  Quote,
  Anchor,
  AlertCircle,
  CheckCircle2,
  LifeBuoy,
  History,
  Settings as SettingsIcon,
  Users,
  Coins
} from 'lucide-react';
import { PetCompanion } from './components/Pet/PetCompanion';
import { CBTHub } from './components/CBT/CBTHub';
import { GroundingHub } from './components/GroundingHub';
import { SensoryHub } from './components/SensoryHub';
import { CareHub } from './components/CareHub';
import { WholesomeCorner } from './components/WholesomeCorner';
import { CalmDownWidget } from './components/CalmDownWidget';
import { BreathingCircle } from './components/BreathingCircle';
import { HabitTracker } from './components/HabitTracker';
import { Resources } from './components/Resources';
import { SessionHistory } from './components/SessionHistory';
import { Settings } from './components/Settings';
import { WatchMode } from './components/WatchMode';
import { Mediator } from './components/Mediator';
import { LumiHome } from './components/LumiHome';
import { Store } from './components/Store';
import { VideoVisualizer } from './components/VideoVisualizer';
import { haptics } from './utils/haptics';
import { getCoins } from './utils/coins';

type View = 'home' | 'therapy' | 'grounding' | 'sensory' | 'care' | 'wholesome' | 'breathing' | 'habits' | 'resources' | 'history' | 'settings' | 'mediator' | 'store' | 'visualizer';

const affirmations = [
  "I am worthy of peace and happiness.",
  "I am doing my best, and that is enough.",
  "My feelings are valid and I am safe.",
  "I choose to be kind to myself today.",
  "I am growing and learning every day.",
  "I have the strength to handle whatever comes my way.",
  "I am surrounded by love and support.",
  "I trust the process of my life."
];

export default function App() {
  const [view, setView] = useState<View>('home');
  const [showPanic, setShowPanic] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [affirmation, setAffirmation] = useState(affirmations[0]);
  const [isWatchMode, setIsWatchMode] = useState(() => {
    if (typeof localStorage === 'undefined') return false;
    return localStorage.getItem('serenity_watch_mode') === 'true';
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setAffirmation(affirmations[Math.floor(Math.random() * affirmations.length)]);
    }, 15000);
    return () => clearInterval(interval);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'therapy', label: 'Therapy', icon: MessageCircle },
    { id: 'mediator', label: 'Mediator', icon: Users },
    { id: 'visualizer', label: 'Visualizer', icon: Tv },
    { id: 'grounding', label: 'Ground', icon: Wind },
    { id: 'habits', label: 'Habits', icon: CheckCircle2 },
    { id: 'history', label: 'History', icon: History },
    { id: 'store', label: 'Store', icon: ShoppingBag },
    { id: 'resources', label: 'Help', icon: LifeBuoy },
    { id: 'settings', label: 'Settings', icon: SettingsIcon },
  ];

  const handleNav = (id: View) => {
    haptics.light();
    setView(id);
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isWatchMode) {
    return <WatchMode />;
  }

  return (
    <div className="min-h-screen pb-32 bg-sand-50">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-sand-50/80 backdrop-blur-xl border-b border-stone-100/50">
        <div className="max-w-5xl mx-auto px-6 py-5 flex justify-between items-center">
          <div 
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => handleNav('home')}
          >
            <div className="w-11 h-11 bg-stone-900 rounded-[1.2rem] flex items-center justify-center text-white shadow-xl group-hover:scale-105 transition-all duration-500">
              <Heart className="w-6 h-6 fill-current" />
            </div>
            <h1 className="text-2xl italic tracking-tight font-serif text-stone-900">Serenity</h1>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => handleNav('store')}
              className="flex items-center gap-2 bg-white px-5 py-2.5 rounded-full border border-stone-100 shadow-sm hover:shadow-md transition-all group"
            >
              <Coins className="w-4 h-4 text-amber-500 group-hover:rotate-12 transition-transform" />
              <span className="text-xs font-bold text-stone-700">{getCoins()}</span>
            </button>
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-3.5 bg-white rounded-2xl border border-stone-100 shadow-sm hover:bg-stone-50 transition-all active:scale-95"
            >
              {isMenuOpen ? <X className="w-5 h-5 text-stone-600" /> : <Menu className="w-5 h-5 text-stone-600" />}
            </button>
          </div>
        </div>
      </header>

      {/* Navigation Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-sand-50/98 backdrop-blur-2xl flex flex-col items-center justify-center p-8"
          >
            <button 
              onClick={() => setIsMenuOpen(false)}
              className="absolute top-10 right-10 p-5 bg-white rounded-full shadow-xl hover:scale-110 transition-all active:scale-95"
            >
              <X className="w-6 h-6 text-stone-900" />
            </button>
            
            <div className="text-center mb-12">
              <h2 className="text-4xl font-serif italic mb-2">Explore Serenity</h2>
              <p className="text-stone-500 font-serif">Where would you like to go?</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-3xl w-full">
              {navItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id as View)}
                  className={`cozy-card flex flex-col items-center gap-5 p-10 group relative overflow-hidden ${
                    view === item.id ? 'bg-stone-900 text-white border-stone-900 shadow-2xl' : 'hover:border-stone-300'
                  }`}
                >
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:scale-110 ${
                    view === item.id ? 'bg-white/10 text-white' : 'bg-stone-50 text-stone-600'
                  }`}>
                    <item.icon className="w-7 h-7" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em]">{item.label}</span>
                  {view === item.id && (
                    <motion.div 
                      layoutId="active-nav"
                      className="absolute bottom-0 left-0 w-full h-1 bg-emerald-500"
                    />
                  )}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-6 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={view}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            {view === 'home' && <LumiHome onNavigate={handleNav} />}
            {view === 'therapy' && <CBTHub />}
            {view === 'grounding' && <GroundingHub />}
            {view === 'sensory' && <SensoryHub />}
            {view === 'care' && <CareHub />}
            {view === 'wholesome' && <WholesomeCorner />}
            {view === 'breathing' && <BreathingCircle />}
            {view === 'habits' && <HabitTracker />}
            {view === 'resources' && <Resources />}
            {view === 'history' && <SessionHistory />}
            {view === 'settings' && <Settings />}
            {view === 'mediator' && <Mediator />}
            {view === 'store' && <Store />}
            {view === 'visualizer' && <VideoVisualizer />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Floating Panic Button */}
      <div className="fixed bottom-8 right-8 z-50">
        <button
          onClick={() => { haptics.medium(); setShowPanic(true); }}
          className="w-16 h-16 bg-rose-500 text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all group"
        >
          <ShieldAlert className="w-8 h-8 group-hover:animate-pulse" />
        </button>
      </div>

      {/* Panic Modal */}
      <AnimatePresence>
        {showPanic && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-6 bg-stone-900/40 backdrop-blur-sm">
            <CalmDownWidget onClose={() => setShowPanic(false)} />
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
