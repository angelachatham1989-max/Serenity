import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Sparkles, User, BookOpen, ArrowRight } from 'lucide-react';
import { getCBTResponse } from '../services/gemini';
import { Message } from '../types';
import { distortions } from './CBT/DistortionLibrary';
import { haptics } from '../utils/haptics';

interface CBTAssistantProps {
  onNavigateToLibrary?: () => void;
}

export const CBTAssistant: React.FC<CBTAssistantProps> = ({ onNavigateToLibrary }) => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: "I'm here with you. It sounds like things are feeling heavy right now. Can you tell me what's happening, or perhaps what thought is feeling the loudest?" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const checkForDistortions = (text: string) => {
    return distortions.some(d => 
      text.toLowerCase().includes(d.name.toLowerCase()) || 
      text.toLowerCase().includes('cognitive distortion') ||
      text.toLowerCase().includes('thinking pattern')
    );
  };

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMsg: Message = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    const responseText = await getCBTResponse(messages, input);
    
    setMessages(prev => [...prev, { role: 'model', text: responseText }]);
    setIsTyping(false);
  };

  return (
    <div className="flex flex-col h-[60vh] max-w-2xl mx-auto bg-white/50 backdrop-blur-md rounded-3xl border border-stone-200 shadow-xl overflow-hidden">
      <div className="p-4 border-b border-stone-100 bg-stone-50/50 flex items-center gap-2">
        <Sparkles className="w-4 h-4 text-emerald-600" />
        <span className="text-sm font-medium text-stone-600 uppercase tracking-wider">CBT Companion</span>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth">
        {messages.map((msg, i) => {
          const hasDistortion = msg.role === 'model' && checkForDistortions(msg.text);
          
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex flex-col gap-2 max-w-[85%] ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                <div className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-stone-200' : 'bg-emerald-100'}`}>
                    {msg.role === 'user' ? <User className="w-4 h-4 text-stone-600" /> : <Sparkles className="w-4 h-4 text-emerald-600" />}
                  </div>
                  <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-stone-800 text-white rounded-tr-none' 
                      : 'bg-white border border-stone-100 text-stone-800 rounded-tl-none shadow-sm'
                  }`}>
                    {msg.text}
                  </div>
                </div>
                
                {hasDistortion && onNavigateToLibrary && (
                  <motion.button
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    onClick={() => {
                      haptics.light();
                      onNavigateToLibrary();
                    }}
                    className="ml-11 flex items-center gap-2 px-3 py-1.5 bg-amber-50 text-amber-700 text-[10px] font-bold uppercase tracking-wider rounded-lg border border-amber-100 hover:bg-amber-100 transition-colors"
                  >
                    <BookOpen className="w-3 h-3" />
                    View Distortion Library
                    <ArrowRight className="w-3 h-3" />
                  </motion.button>
                )}
              </div>
            </motion.div>
          );
        })}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white border border-stone-100 p-4 rounded-2xl rounded-tl-none shadow-sm">
              <div className="flex gap-1">
                <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1 }} className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
                <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
                <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-stone-50/50 border-t border-stone-100">
        <div className="relative flex items-center">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Share what's on your mind..."
            className="w-full p-4 pr-12 bg-white border border-stone-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-sm"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            className="absolute right-2 p-2 text-emerald-600 hover:bg-emerald-50 rounded-xl transition-colors disabled:opacity-50"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
