import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { History, Calendar, ArrowRight, Brain, Wind, Heart } from 'lucide-react';
import { LumiAvatar } from './Pet/LumiAvatar';

interface Session {
  id: string;
  type: 'cbt' | 'grounding' | 'breathing' | 'journal';
  date: string;
  summary: string;
  mood?: string;
}

export const SessionHistory: React.FC = () => {
  const [sessions, setSessions] = useState<Session[]>(() => {
    const saved = localStorage.getItem('serenity_sessions');
    return saved ? JSON.parse(saved) : [];
  });

  const getIcon = (type: string) => {
    switch (type) {
      case 'cbt': return <Brain className="w-5 h-5" />;
      case 'grounding': return <Wind className="w-5 h-5" />;
      case 'breathing': return <Wind className="w-5 h-5" />;
      case 'journal': return <Heart className="w-5 h-5" />;
      default: return <History className="w-5 h-5" />;
    }
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 p-4">
      <div className="flex items-center gap-4">
        <LumiAvatar size="md" state="thinking" />
        <div>
          <h2 className="text-3xl font-serif italic">Session History</h2>
          <p className="text-stone-500 font-serif">Reflecting on your journey.</p>
        </div>
      </div>

      <div className="space-y-4">
        {sessions.length > 0 ? (
          sessions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).map((session, index) => (
            <motion.div
              key={session.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="p-6 bg-white rounded-[2.5rem] border border-stone-100 shadow-sm flex items-center justify-between group"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-stone-50 rounded-2xl flex items-center justify-center text-stone-600">
                  {getIcon(session.type)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-stone-800 capitalize">{session.type} Session</h3>
                    <span className="text-[10px] uppercase tracking-widest text-stone-400 font-bold">
                      {formatDate(session.date)}
                    </span>
                  </div>
                  <p className="text-sm text-stone-500 line-clamp-1">{session.summary}</p>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-stone-200 group-hover:text-stone-900 group-hover:translate-x-1 transition-all" />
            </motion.div>
          ))
        ) : (
          <div className="text-center py-20 bg-white rounded-[3rem] border border-dashed border-stone-200">
            <p className="text-stone-400 italic font-serif">No sessions recorded yet. Your journey starts here.</p>
          </div>
        )}
      </div>
    </div>
  );
};

// Helper to save sessions from other components
export const saveSession = (session: Omit<Session, 'id' | 'date'>) => {
  const saved = localStorage.getItem('serenity_sessions');
  const sessions: Session[] = saved ? JSON.parse(saved) : [];
  const newSession: Session = {
    ...session,
    id: Date.now().toString(),
    date: new Date().toISOString()
  };
  localStorage.setItem('serenity_sessions', JSON.stringify([newSession, ...sessions]));
};
