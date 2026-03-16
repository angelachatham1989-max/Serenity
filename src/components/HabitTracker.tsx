import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Plus, Trash2, Calendar, Trophy, Flame } from 'lucide-react';
import { haptics } from '../utils/haptics';
import { LumiAvatar } from './Pet/LumiAvatar';

interface Habit {
  id: string;
  name: string;
  streak: number;
  completedToday: boolean;
  lastCompleted: string | null;
}

export const HabitTracker: React.FC = () => {
  const [habits, setHabits] = useState<Habit[]>(() => {
    const saved = localStorage.getItem('serenity_habits');
    return saved ? JSON.parse(saved) : [
      { id: '1', name: 'Drink Water', streak: 0, completedToday: false, lastCompleted: null },
      { id: '2', name: 'Meditate', streak: 0, completedToday: false, lastCompleted: null },
      { id: '3', name: 'Journal', streak: 0, completedToday: false, lastCompleted: null }
    ];
  });
  const [newHabitName, setNewHabitName] = useState('');
  const [showAdd, setShowAdd] = useState(false);

  useEffect(() => {
    localStorage.setItem('serenity_habits', JSON.stringify(habits));
  }, [habits]);

  const toggleHabit = (id: string) => {
    haptics.medium();
    setHabits(prev => prev.map(habit => {
      if (habit.id === id) {
        const completed = !habit.completedToday;
        return {
          ...habit,
          completedToday: completed,
          streak: completed ? habit.streak + 1 : Math.max(0, habit.streak - 1),
          lastCompleted: completed ? new Date().toISOString() : habit.lastCompleted
        };
      }
      return habit;
    }));
  };

  const addHabit = () => {
    if (!newHabitName.trim()) return;
    haptics.success();
    const newHabit: Habit = {
      id: Date.now().toString(),
      name: newHabitName,
      streak: 0,
      completedToday: false,
      lastCompleted: null
    };
    setHabits([...habits, newHabit]);
    setNewHabitName('');
    setShowAdd(false);
  };

  const deleteHabit = (id: string) => {
    haptics.light();
    setHabits(habits.filter(h => h.id !== id));
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <LumiAvatar size="md" state="happy" />
          <div>
            <h2 className="text-3xl font-serif italic">Habit Tracker</h2>
            <p className="text-stone-500 font-serif">Small steps lead to big changes.</p>
          </div>
        </div>
        <button 
          onClick={() => setShowAdd(!showAdd)}
          className="p-3 bg-stone-900 text-white rounded-full shadow-lg hover:scale-110 transition-transform"
        >
          <Plus className="w-6 h-6" />
        </button>
      </div>

      <AnimatePresence>
        {showAdd && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-white p-6 rounded-[2rem] border border-stone-100 shadow-sm space-y-4"
          >
            <input 
              type="text" 
              value={newHabitName}
              onChange={(e) => setNewHabitName(e.target.value)}
              placeholder="What habit would you like to start?"
              className="w-full p-4 bg-stone-50 border border-stone-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-stone-200"
            />
            <div className="flex gap-2">
              <button 
                onClick={() => setShowAdd(false)}
                className="flex-1 py-3 bg-stone-100 text-stone-600 rounded-xl font-bold"
              >
                Cancel
              </button>
              <button 
                onClick={addHabit}
                className="flex-[2] py-3 bg-stone-900 text-white rounded-xl font-bold"
              >
                Add Habit
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid gap-4">
        {habits.map(habit => (
          <motion.div 
            key={habit.id}
            layout
            className={`p-6 rounded-[2.5rem] border transition-all flex items-center justify-between ${habit.completedToday ? 'bg-emerald-50 border-emerald-100' : 'bg-white border-stone-100'}`}
          >
            <div className="flex items-center gap-4">
              <button 
                onClick={() => toggleHabit(habit.id)}
                className={`w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all ${habit.completedToday ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-stone-200 text-transparent'}`}
              >
                <Check className="w-6 h-6" />
              </button>
              <div>
                <h3 className={`text-lg font-bold ${habit.completedToday ? 'text-emerald-900 line-through opacity-50' : 'text-stone-800'}`}>
                  {habit.name}
                </h3>
                <div className="flex items-center gap-2 text-xs text-stone-400 font-bold uppercase tracking-widest">
                  <Flame className={`w-3 h-3 ${habit.streak > 0 ? 'text-orange-500' : ''}`} />
                  {habit.streak} Day Streak
                </div>
              </div>
            </div>
            <button 
              onClick={() => deleteHabit(habit.id)}
              className="p-2 text-stone-300 hover:text-rose-500 transition-colors"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          </motion.div>
        ))}
      </div>

      {habits.length === 0 && (
        <div className="text-center py-12 space-y-4">
          <LumiAvatar size="lg" state="thinking" />
          <p className="text-stone-400 italic font-serif">No habits yet. Let's start something new today!</p>
        </div>
      )}
    </div>
  );
};
