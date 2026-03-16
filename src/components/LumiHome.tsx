import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Send, Sparkles, Wind, Brain, Heart, ShieldAlert, History, CheckCircle2, LifeBuoy, ShoppingBag } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { LumiAvatar } from './Pet/LumiAvatar';
import { haptics } from '../utils/haptics';

interface Message {
  role: 'user' | 'model';
  content: string;
}

interface LumiHomeProps {
  onNavigate: (view: any) => void;
}

export const LumiHome: React.FC<LumiHomeProps> = ({ onNavigate }) => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', content: "Hello! I'm Lumi. How are you feeling today? Tell me what's on your mind, or try one of my suggestions below." }
  ]);
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [mood, setMood] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const moods = [
    { id: 'calm', label: 'Calm', emoji: '😌', color: 'bg-emerald-50 text-emerald-600' },
    { id: 'anxious', label: 'Anxious', emoji: '😰', color: 'bg-amber-50 text-amber-600' },
    { id: 'sad', label: 'Sad', emoji: '😔', color: 'bg-blue-50 text-blue-600' },
    { id: 'angry', label: 'Angry', emoji: '😤', color: 'bg-rose-50 text-rose-600' },
    { id: 'happy', label: 'Happy', emoji: '😊', color: 'bg-yellow-50 text-yellow-600' },
  ];

  const suggestions = [
    { id: 'therapy', label: 'Talk it out', icon: MessageSquare, color: 'bg-lavender-50 text-lavender-600' },
    { id: 'breathing', label: 'Breathe', icon: Wind, color: 'bg-sage-50 text-sage-600' },
    { id: 'mediator', label: 'Conflict', icon: Heart, color: 'bg-rose-50 text-rose-600' },
    { id: 'habits', label: 'Habits', icon: CheckCircle2, color: 'bg-amber-50 text-amber-600' },
  ];

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleMoodSelect = (selectedMood: string) => {
    setMood(selectedMood);
    haptics.light();
    const moodObj = moods.find(m => m.id === selectedMood);
    const moodMsg = `I'm feeling ${moodObj?.label.toLowerCase()} right now.`;
    setInput(moodMsg);
    // Auto-send mood message for better flow
    setTimeout(() => handleSend(moodMsg), 100);
  };

  const handleSend = async (overrideInput?: string) => {
    const textToSend = overrideInput || input;
    if (!textToSend.trim() || isProcessing) return;

    const userMsg = textToSend.trim();
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setInput('');
    setIsProcessing(true);
    haptics.light();

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [...messages, { role: 'user', content: userMsg }].map(m => ({
          role: m.role,
          parts: [{ text: m.content }]
        })),
        config: {
          systemInstruction: `You are Lumi, a gentle and supportive AI companion. 
          Your goal is to listen and suggest the right tool in the app.
          Available tools:
          - 'therapy' (CBT/Chat)
          - 'grounding' (Sensory exercises)
          - 'breathing' (Box breathing)
          - 'mediator' (Conflict resolution)
          - 'habits' (Habit tracking)
          - 'store' (Buy coins)
          - 'history' (Past sessions)
          
          If the user seems anxious, suggest 'breathing' or 'grounding'.
          If they have a problem, suggest 'therapy' or 'mediator'.
          Keep responses very short, warm, and empathetic.`,
        }
      });

      setMessages(prev => [...prev, { role: 'model', content: response.text || "I'm here for you. What else is on your mind?" }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', content: "I'm here for you. Sometimes I have trouble connecting, but I'm always listening." }]);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto h-[80vh] flex flex-col space-y-6">
      {/* Lumi Header */}
      <div className="flex flex-col items-center space-y-4 pt-2">
        <LumiAvatar size="lg" state={isProcessing ? 'thinking' : 'happy'} />
        <div className="text-center">
          <h2 className="text-3xl font-serif italic">Hello, Friend</h2>
          <p className="text-stone-500 font-serif">How is your heart today?</p>
        </div>
      </div>

      {/* Mood Selector */}
      <div className="flex justify-center gap-3 px-4 overflow-x-auto no-scrollbar py-2">
        {moods.map((m) => (
          <button
            key={m.id}
            onClick={() => handleMoodSelect(m.id)}
            className={`flex flex-col items-center gap-1 min-w-[70px] p-3 rounded-3xl transition-all hover:scale-105 active:scale-95 border ${
              mood === m.id ? `${m.color} border-current shadow-sm` : 'bg-white border-stone-100 text-stone-400'
            }`}
          >
            <span className="text-2xl">{m.emoji}</span>
            <span className="text-[10px] font-bold uppercase tracking-widest">{m.label}</span>
          </button>
        ))}
      </div>

      {/* Chat Area */}
      <div className="flex-1 bg-white/60 backdrop-blur-xl rounded-[3.5rem] border border-white/40 shadow-sm overflow-hidden flex flex-col relative">
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-8 space-y-6">
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[85%] p-5 rounded-[2.2rem] ${
                msg.role === 'user' 
                  ? 'bg-stone-900 text-white rounded-tr-none' 
                  : 'bg-white/80 text-stone-800 rounded-tl-none border border-stone-100 shadow-sm'
              }`}>
                <p className="text-sm leading-relaxed">{msg.content}</p>
              </div>
            </motion.div>
          ))}
          {isProcessing && (
            <div className="flex justify-start">
              <div className="bg-white/80 p-4 rounded-full border border-stone-50 flex gap-1">
                <span className="w-1.5 h-1.5 bg-stone-300 rounded-full animate-bounce" />
                <span className="w-1.5 h-1.5 bg-stone-300 rounded-full animate-bounce [animation-delay:0.2s]" />
                <span className="w-1.5 h-1.5 bg-stone-300 rounded-full animate-bounce [animation-delay:0.4s]" />
              </div>
            </div>
          )}
        </div>

        {/* Suggestions Overlay */}
        <div className="px-8 pb-4">
          <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
            {suggestions.map((s) => (
              <button
                key={s.id}
                onClick={() => onNavigate(s.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-widest whitespace-nowrap transition-all hover:scale-105 active:scale-95 shadow-sm ${s.color}`}
              >
                <s.icon className="w-3.5 h-3.5" />
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* Input Area */}
        <div className="p-6 bg-white/40 border-t border-white/20">
          <div className="flex gap-3">
            <input 
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Tell Lumi what's on your mind..."
              className="flex-1 p-5 bg-white/80 border border-stone-100 rounded-[2rem] focus:outline-none focus:ring-2 focus:ring-sage-200 text-sm transition-all shadow-inner"
            />
            <button 
              onClick={() => handleSend()}
              disabled={!input.trim() || isProcessing}
              className="w-16 h-16 bg-stone-900 text-white rounded-[2rem] flex items-center justify-center shadow-xl hover:bg-stone-800 disabled:opacity-50 transition-all active:scale-95 shrink-0"
            >
              <Send className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
