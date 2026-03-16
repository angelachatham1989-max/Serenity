import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Settings as SettingsIcon, Bell, Vibrate, Watch, Trash2, Shield, Info, Star } from 'lucide-react';
import { haptics } from '../utils/haptics';
import { LumiAvatar } from './Pet/LumiAvatar';

export const Settings: React.FC = () => {
  const [vibrationEnabled, setVibrationEnabled] = useState(() => {
    const saved = localStorage.getItem('serenity_vibration_enabled');
    return saved === null || saved === 'true';
  });

  const [watchMode, setWatchMode] = useState(() => {
    const saved = localStorage.getItem('serenity_watch_mode');
    return saved === 'true';
  });

  const toggleVibration = () => {
    const newValue = !vibrationEnabled;
    setVibrationEnabled(newValue);
    localStorage.setItem('serenity_vibration_enabled', String(newValue));
    if (newValue) haptics.success();
  };

  const toggleWatchMode = () => {
    const newValue = !watchMode;
    setWatchMode(newValue);
    localStorage.setItem('serenity_watch_mode', String(newValue));
    haptics.medium();
    // In a real app, this might trigger a reload or layout change
    window.location.reload();
  };

  const clearData = () => {
    if (window.confirm('Are you sure you want to clear all your data? This cannot be undone.')) {
      localStorage.clear();
      window.location.reload();
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 p-4">
      <div className="flex items-center gap-4">
        <LumiAvatar size="md" state="idle" />
        <div>
          <h2 className="text-3xl font-serif italic">Settings</h2>
          <p className="text-stone-500 font-serif">Customize your experience.</p>
        </div>
      </div>

      <div className="space-y-6">
        <section className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-widest text-stone-400 px-4">Membership</h3>
          <div className="bg-stone-900 text-white rounded-[2.5rem] p-6 flex items-center justify-between overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/20 blur-3xl rounded-full" />
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-1">
                <Star className="w-4 h-4 text-emerald-400 fill-current" />
                <h4 className="font-bold">Serenity Free</h4>
              </div>
              <p className="text-xs text-stone-400">Upgrade for unlimited mediation & more</p>
            </div>
            <button className="relative z-10 px-4 py-2 bg-emerald-500 text-white text-xs font-bold rounded-xl hover:bg-emerald-400 transition-colors">
              Upgrade
            </button>
          </div>
        </section>

        <section className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-widest text-stone-400 px-4">Preferences</h3>
          <div className="bg-white rounded-[2.5rem] border border-stone-100 overflow-hidden">
            <div className="p-6 flex items-center justify-between border-bottom border-stone-50">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-stone-50 rounded-xl flex items-center justify-center text-stone-600">
                  <Vibrate className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-stone-800">Haptic Feedback</h4>
                  <p className="text-xs text-stone-500">Subtle vibrations for interactions</p>
                </div>
              </div>
              <button 
                onClick={toggleVibration}
                className={`w-14 h-8 rounded-full transition-colors relative ${vibrationEnabled ? 'bg-stone-900' : 'bg-stone-200'}`}
              >
                <motion.div 
                  animate={{ x: vibrationEnabled ? 24 : 4 }}
                  className="w-6 h-6 bg-white rounded-full absolute top-1"
                />
              </button>
            </div>

            <div className="p-6 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-stone-50 rounded-xl flex items-center justify-center text-stone-600">
                  <Watch className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-stone-800">Watch Mode</h4>
                  <p className="text-xs text-stone-500">Simplified UI for smaller screens</p>
                </div>
              </div>
              <button 
                onClick={toggleWatchMode}
                className={`w-14 h-8 rounded-full transition-colors relative ${watchMode ? 'bg-stone-900' : 'bg-stone-200'}`}
              >
                <motion.div 
                  animate={{ x: watchMode ? 24 : 4 }}
                  className="w-6 h-6 bg-white rounded-full absolute top-1"
                />
              </button>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-widest text-stone-400 px-4">Privacy & Data</h3>
          <div className="bg-white rounded-[2.5rem] border border-stone-100 overflow-hidden">
            <button 
              onClick={clearData}
              className="w-full p-6 flex items-center gap-4 hover:bg-rose-50 transition-colors text-left"
            >
              <div className="w-10 h-10 bg-rose-50 rounded-xl flex items-center justify-center text-rose-600">
                <Trash2 className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-stone-800">Clear All Data</h4>
                <p className="text-xs text-stone-500">Reset your progress and settings</p>
              </div>
            </button>
          </div>
        </section>

        <section className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-widest text-stone-400 px-4">About</h3>
          <div className="bg-white rounded-[2.5rem] border border-stone-100 p-6 space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-stone-50 rounded-xl flex items-center justify-center text-stone-600">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-stone-800">Privacy First</h4>
                <p className="text-xs text-stone-500">All your data stays on your device.</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-stone-50 rounded-xl flex items-center justify-center text-stone-600">
                <Info className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-stone-800">Version 2.0</h4>
                <p className="text-xs text-stone-500">Crafted with care for your well-being.</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
