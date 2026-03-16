import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Pill, 
  Users, 
  Heart, 
  Plus, 
  Trash2, 
  CheckCircle2, 
  Clock,
  Bell,
  Calendar
} from 'lucide-react';
import { haptics } from '../utils/haptics';

interface Reminder {
  id: string;
  type: 'med' | 'social' | 'self';
  title: string;
  time: string;
  completed: boolean;
}

export const CareHub: React.FC = () => {
  const [reminders, setReminders] = useState<Reminder[]>(() => {
    const saved = localStorage.getItem('serenity_reminders');
    return saved ? JSON.parse(saved) : [
      { id: '1', type: 'med', title: 'Morning Vitamins', time: '08:00', completed: false },
      { id: '2', type: 'social', title: 'Check in with Mom', time: '18:00', completed: false },
      { id: '3', type: 'self', title: '10 min Meditation', time: '20:00', completed: false },
    ];
  });

  const [showAdd, setShowAdd] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newType, setNewType] = useState<'med' | 'social' | 'self'>('med');
  const [newTime, setNewTime] = useState('12:00');

  useEffect(() => {
    localStorage.setItem('serenity_reminders', JSON.stringify(reminders));
  }, [reminders]);

  const toggleComplete = (id: string) => {
    haptics.light();
    setReminders(prev => prev.map(r => r.id === id ? { ...r, completed: !r.completed } : r));
  };

  const deleteReminder = (id: string) => {
    haptics.medium();
    setReminders(prev => prev.filter(r => r.id !== id));
  };

  const addReminder = () => {
    if (!newTitle.trim()) return;
    haptics.success();
    const reminder: Reminder = {
      id: Date.now().toString(),
      type: newType,
      title: newTitle,
      time: newTime,
      completed: false
    };
    setReminders(prev => [...prev, reminder]);
    setNewTitle('');
    setShowAdd(false);
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'med': return Pill;
      case 'social': return Users;
      case 'self': return Heart;
      default: return Bell;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'med': return 'text-blue-500 bg-blue-50';
      case 'social': return 'text-purple-500 bg-purple-50';
      case 'self': return 'text-rose-500 bg-rose-50';
      default: return 'text-stone-500 bg-stone-50';
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 p-4">
      <div className="text-center space-y-2">
        <h2 className="text-3xl italic">Care Circle</h2>
        <p className="text-stone-500 font-serif">Gentle nudges to help you stay well and connected.</p>
      </div>

      <div className="space-y-4">
        <AnimatePresence mode="popLayout">
          {reminders.map(reminder => {
            const Icon = getTypeIcon(reminder.type);
            const colorClass = getTypeColor(reminder.type);
            
            return (
              <motion.div
                key={reminder.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className={`cozy-card flex items-center gap-4 p-4 ${reminder.completed ? 'opacity-50' : ''}`}
              >
                <button 
                  onClick={() => toggleComplete(reminder.id)}
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${reminder.completed ? 'bg-emerald-500 text-white' : colorClass}`}
                >
                  {reminder.completed ? <CheckCircle2 className="w-6 h-6" /> : <Icon className="w-6 h-6" />}
                </button>

                <div className="flex-1">
                  <h4 className={`font-bold text-stone-800 ${reminder.completed ? 'line-through' : ''}`}>
                    {reminder.title}
                  </h4>
                  <div className="flex items-center gap-1 text-xs text-stone-400">
                    <Clock className="w-3 h-3" />
                    {reminder.time}
                  </div>
                </div>

                <button 
                  onClick={() => deleteReminder(reminder.id)}
                  className="p-2 text-stone-300 hover:text-rose-500 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {!showAdd ? (
          <button
            onClick={() => setShowAdd(true)}
            className="w-full py-4 border-2 border-dashed border-stone-200 rounded-[2rem] text-stone-400 font-bold flex items-center justify-center gap-2 hover:border-stone-300 hover:text-stone-600 transition-all"
          >
            <Plus className="w-5 h-5" />
            Add a Reminder
          </button>
        ) : (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="cozy-card space-y-6"
          >
            <div className="space-y-4">
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="What should I remind you about?"
                className="w-full p-4 bg-stone-50 border border-stone-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-stone-800/5 transition-all"
              />
              
              <div className="flex gap-2">
                {(['med', 'social', 'self'] as const).map(type => (
                  <button
                    key={type}
                    onClick={() => setNewType(type)}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${
                      newType === type ? 'bg-stone-900 text-white' : 'bg-stone-50 text-stone-400'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>

              <input
                type="time"
                value={newTime}
                onChange={(e) => setNewTime(e.target.value)}
                className="w-full p-4 bg-stone-50 border border-stone-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-stone-800/5 transition-all"
              />
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setShowAdd(false)}
                className="flex-1 py-3 bg-stone-100 text-stone-600 rounded-xl font-bold text-sm"
              >
                Cancel
              </button>
              <button
                onClick={addReminder}
                className="flex-[2] py-3 bg-stone-900 text-white rounded-xl font-bold text-sm"
              >
                Save Reminder
              </button>
            </div>
          </motion.div>
        )}
      </div>

      <div className="cozy-card bg-emerald-50/30 border-emerald-100">
        <h4 className="font-serif italic text-emerald-800 mb-2">Self-Care Tip</h4>
        <p className="text-sm text-emerald-700 leading-relaxed">
          "Hydration is a form of self-respect. Take a moment to drink a glass of water and feel the refreshment."
        </p>
      </div>
    </div>
  );
};
