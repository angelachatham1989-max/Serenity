import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Mic, Phone, Users, Shield, Star, Lock, ArrowRight, X, Play, Pause, Sparkles } from 'lucide-react';
import { GoogleGenAI, Modality } from "@google/genai";
import { LumiAvatar } from './Pet/LumiAvatar';
import { haptics } from '../utils/haptics';

interface Message {
  role: 'user' | 'model' | 'system';
  content: string;
  side?: 'Side A' | 'Side B';
}

export const Mediator: React.FC = () => {
  const [step, setStep] = useState<'intro' | 'setup' | 'mediating' | 'paywall'>('intro');
  const [mode, setMode] = useState<'in-person' | 'text' | 'phone'>('text');
  const [isVoiceMode, setIsVoiceMode] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [currentSide, setCurrentSide] = useState<'Side A' | 'Side B'>('Side A');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isRephrasing, setIsRephrasing] = useState(false);
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const [freeUses, setFreeUses] = useState(() => {
    const saved = localStorage.getItem('serenity_mediator_uses');
    return saved ? parseInt(saved) : 0;
  });

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const startMediation = () => {
    if (freeUses >= 1) {
      setStep('paywall');
      return;
    }
    haptics.success();
    setStep('mediating');
    setMessages([
      { 
        role: 'model', 
        content: "Hello. I'm Lumi, your mediator. I'm here to listen to both of you without judgment. Who would like to start by sharing their perspective?" 
      }
    ]);
  };

  const handleSend = async () => {
    if (!input.trim() || isProcessing) return;

    const userMessage: Message = { role: 'user', content: input, side: currentSide };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');
    setIsProcessing(true);
    haptics.light();

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: newMessages.map(m => ({
          role: m.role,
          parts: [{ text: m.content }]
        })),
        config: {
          systemInstruction: `You are Lumi, a peaceful and empathetic AI mediator. 
          Your goal is to help two people resolve a conflict. 
          Rules:
          1. Be neutral. Do not take sides.
          2. Use "I" statements and encourage the users to do the same.
          3. Summarize what you hear to ensure both sides feel understood.
          4. Ask clarifying questions.
          5. Suggest compromises or peaceful next steps.
          6. Keep responses concise and supportive.
          7. If it's Side A's turn, after they speak, acknowledge them and then invite Side B to respond or share their view.
          8. If a user is struggling to express themselves or is being aggressive, gently offer a suggestion on how they could rephrase their thought to be more constructive.`,
        }
      });

      const modelContent = response.text || "I'm listening. Please continue.";
      setMessages(prev => [...prev, { role: 'model', content: modelContent }]);
      
      // Toggle side if the AI suggests it or just as a helper
      if (modelContent.toLowerCase().includes('side b') || modelContent.toLowerCase().includes('other person')) {
        setCurrentSide('Side B');
      } else if (modelContent.toLowerCase().includes('side a')) {
        setCurrentSide('Side A');
      }

      // Increment use count if this is the first message exchange of a new session
      if (newMessages.length === 2) {
        const newCount = freeUses + 1;
        setFreeUses(newCount);
        localStorage.setItem('serenity_mediator_uses', newCount.toString());
      }
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', content: "I'm sorry, I'm having trouble connecting. Let's try again in a moment." }]);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleRephrase = async () => {
    if (!input.trim() || isRephrasing) return;
    setIsRephrasing(true);
    haptics.light();

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [{ role: 'user', parts: [{ text: `Rephrase this thought to be more peaceful, clear, and focused on "I" statements for a conflict resolution session: "${input}"` }] }],
        config: {
          systemInstruction: "You are a helpful assistant that rephrases difficult thoughts into peaceful, non-confrontational 'I' statements. Keep it concise.",
        }
      });
      setSuggestion(response.text || null);
    } catch (error) {
      console.error(error);
    } finally {
      setIsRephrasing(false);
    }
  };

  if (step === 'intro') {
    return (
      <div className="max-w-2xl mx-auto p-4 space-y-8">
        <div className="text-center space-y-6">
          <LumiAvatar size="xl" state="happy" />
          <h2 className="text-4xl font-serif italic">Conflict Mediator</h2>
          <p className="text-stone-500 font-serif max-w-md mx-auto">
            Conflict is natural, but resolution is a choice. Let Lumi help you navigate difficult conversations with empathy and neutrality.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <ModeCard 
            icon={Users} 
            title="In Person" 
            desc="Lumi sits between you both." 
            active={mode === 'in-person'} 
            onClick={() => setMode('in-person')} 
          />
          <ModeCard 
            icon={MessageSquare} 
            title="Via Text" 
            desc="Pass the phone or chat." 
            active={mode === 'text'} 
            onClick={() => setMode('text')} 
          />
          <ModeCard 
            icon={Phone} 
            title="Phone Call" 
            desc="Voice-activated mediation." 
            active={mode === 'phone'} 
            onClick={() => setMode('phone')} 
          />
        </div>

        <div className="bg-emerald-50 p-6 rounded-[2.5rem] border border-emerald-100 flex items-start gap-4">
          <Shield className="w-6 h-6 text-emerald-600 shrink-0 mt-1" />
          <div className="text-sm text-emerald-900 leading-relaxed">
            <strong>Safe Space:</strong> Lumi is a neutral third party. Everything shared here is private and stays on your device.
          </div>
        </div>

        <button 
          onClick={() => setStep('setup')}
          className="w-full py-5 bg-stone-900 text-white rounded-[2rem] font-bold shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-3"
        >
          Start Resolution Session
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    );
  }

  if (step === 'setup') {
    return (
      <div className="max-w-xl mx-auto p-8 bg-white rounded-[3rem] border border-stone-100 shadow-xl space-y-8">
        <div className="text-center">
          <LumiAvatar size="lg" state="thinking" />
          <h3 className="text-2xl font-serif italic mt-4">Session Setup</h3>
        </div>

        <div className="space-y-6">
          <div className="space-y-3">
            <label className="text-xs font-bold uppercase tracking-widest text-stone-400 px-2">Interaction Mode</label>
            <div className="flex gap-2">
              <button 
                onClick={() => setIsVoiceMode(false)}
                className={`flex-1 p-4 rounded-2xl border font-bold transition-all ${!isVoiceMode ? 'bg-stone-900 text-white border-stone-900' : 'bg-stone-50 text-stone-500 border-stone-100'}`}
              >
                Text Mode
              </button>
              <button 
                onClick={() => setIsVoiceMode(true)}
                className={`flex-1 p-4 rounded-2xl border font-bold transition-all ${isVoiceMode ? 'bg-stone-900 text-white border-stone-900' : 'bg-stone-50 text-stone-500 border-stone-100'}`}
              >
                Voice Mode
              </button>
            </div>
          </div>

          <div className="p-6 bg-amber-50 rounded-2xl border border-amber-100 space-y-2">
            <div className="flex items-center gap-2 text-amber-800 font-bold">
              <Star className="w-4 h-4" />
              Free Session Available
            </div>
            <p className="text-xs text-amber-700">You have 1 free mediation session remaining. After this, a subscription is required for unlimited peace.</p>
          </div>
        </div>

        <button 
          onClick={startMediation}
          className="w-full py-5 bg-emerald-600 text-white rounded-2xl font-bold shadow-lg hover:bg-emerald-700 transition-all"
        >
          Begin Session
        </button>
      </div>
    );
  }

  if (step === 'paywall') {
    return (
      <div className="max-w-xl mx-auto p-12 bg-stone-900 text-white rounded-[3rem] shadow-2xl text-center space-y-8 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <LumiAvatar size="xl" className="absolute -top-20 -left-20 rotate-12" />
          <LumiAvatar size="xl" className="absolute -bottom-20 -right-20 -rotate-12" />
        </div>

        <div className="relative z-10 space-y-6">
          <div className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg shadow-emerald-500/20">
            <Lock className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-4xl font-serif italic">Unlimited Peace</h2>
          <p className="text-stone-400 font-serif">
            You've used your free mediation session. Subscribe to Serenity Plus for unlimited conflict resolution and premium features.
          </p>

          <div className="space-y-4 py-8">
            <div className="p-6 bg-white/5 rounded-3xl border border-white/10 flex items-center justify-between">
              <div className="text-left">
                <div className="font-bold">Monthly Plan</div>
                <div className="text-xs text-stone-500">Cancel anytime</div>
              </div>
              <div className="text-2xl font-bold">$9.99<span className="text-sm font-normal text-stone-500">/mo</span></div>
            </div>
            <div className="p-6 bg-emerald-500/10 rounded-3xl border border-emerald-500/50 flex items-center justify-between relative">
              <div className="absolute -top-3 right-6 bg-emerald-500 text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-widest">Best Value</div>
              <div className="text-left">
                <div className="font-bold">Annual Plan</div>
                <div className="text-xs text-stone-500">Save 40%</div>
              </div>
              <div className="text-2xl font-bold">$59.99<span className="text-sm font-normal text-stone-500">/yr</span></div>
            </div>
          </div>

          <button className="w-full py-5 bg-emerald-500 text-white rounded-2xl font-bold shadow-xl hover:bg-emerald-400 transition-all">
            Subscribe Now
          </button>
          
          <button 
            onClick={() => setStep('intro')}
            className="text-stone-500 text-sm hover:text-white transition-colors"
          >
            Maybe later
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto h-[70vh] flex flex-col bg-white rounded-[3rem] border border-stone-100 shadow-2xl overflow-hidden">
      {/* Chat Header */}
      <div className="p-6 bg-stone-50 border-b border-stone-100 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <LumiAvatar size="sm" state={isProcessing ? 'thinking' : 'happy'} />
          <div>
            <h3 className="font-bold text-stone-800">Lumi Mediator</h3>
            <div className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${isProcessing ? 'bg-amber-500 animate-pulse' : 'bg-emerald-500'}`} />
              <span className="text-[10px] uppercase font-bold text-stone-400 tracking-widest">
                {isProcessing ? 'Lumi is thinking...' : 'Active Session'}
              </span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setCurrentSide(currentSide === 'Side A' ? 'Side B' : 'Side A')}
            className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all ${currentSide === 'Side A' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'}`}
          >
            Speaking: {currentSide}
          </button>
          <button onClick={() => setStep('intro')} className="p-2 text-stone-400 hover:text-stone-900">
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 bg-stone-50/30">
        {messages.map((msg, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[80%] p-4 rounded-3xl shadow-sm ${
              msg.role === 'user' 
                ? (msg.side === 'Side A' ? 'bg-blue-600 text-white rounded-tr-none' : 'bg-purple-600 text-white rounded-tr-none')
                : 'bg-white text-stone-800 rounded-tl-none border border-stone-100'
            }`}>
              {msg.role === 'user' && (
                <div className="text-[10px] font-bold uppercase tracking-widest opacity-60 mb-1">{msg.side}</div>
              )}
              <p className="text-sm leading-relaxed">{msg.content}</p>
            </div>
          </motion.div>
        ))}
        {isProcessing && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
            <div className="bg-white p-4 rounded-3xl rounded-tl-none border border-stone-100 flex gap-1">
              <span className="w-1.5 h-1.5 bg-stone-300 rounded-full animate-bounce" />
              <span className="w-1.5 h-1.5 bg-stone-300 rounded-full animate-bounce [animation-delay:0.2s]" />
              <span className="w-1.5 h-1.5 bg-stone-300 rounded-full animate-bounce [animation-delay:0.4s]" />
            </div>
          </motion.div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-6 bg-white border-t border-stone-100">
        {isVoiceMode ? (
          <div className="flex flex-col items-center space-y-4">
            <motion.button
              whileTap={{ scale: 0.9 }}
              className="w-20 h-20 bg-emerald-500 text-white rounded-full shadow-xl flex items-center justify-center relative"
            >
              <motion.div 
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 bg-emerald-500 rounded-full opacity-20"
              />
              <Mic className="w-10 h-10" />
            </motion.button>
            <p className="text-xs text-stone-400 font-bold uppercase tracking-widest">Hold to speak as {currentSide}</p>
            <button onClick={() => setIsVoiceMode(false)} className="text-xs text-stone-500 underline">Switch to Text</button>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            <AnimatePresence>
              {suggestion && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl mb-2 relative group"
                >
                  <div className="text-[10px] font-bold uppercase tracking-widest text-emerald-600 mb-1 flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    Lumi's Suggestion
                  </div>
                  <p className="text-sm text-emerald-900 italic">"{suggestion}"</p>
                  <div className="flex gap-2 mt-3">
                    <button 
                      onClick={() => { setInput(suggestion); setSuggestion(null); haptics.success(); }}
                      className="text-xs font-bold bg-emerald-600 text-white px-3 py-1 rounded-lg shadow-sm"
                    >
                      Use this
                    </button>
                    <button 
                      onClick={() => setSuggestion(null)}
                      className="text-xs font-bold text-stone-400 hover:text-stone-600"
                    >
                      Dismiss
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            <div className="flex gap-2">
              <div className="flex-1 relative">
                <input 
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder={`Type message for ${currentSide}...`}
                  className="w-full p-4 bg-stone-50 border border-stone-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-stone-200 text-sm pr-12"
                />
                <button 
                  onClick={handleRephrase}
                  disabled={!input.trim() || isRephrasing}
                  className={`absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-xl transition-all ${isRephrasing ? 'animate-spin text-emerald-500' : 'text-stone-300 hover:text-emerald-500 hover:bg-emerald-50'}`}
                  title="Help me rephrase"
                >
                  <Sparkles className="w-4 h-4" />
                </button>
              </div>
              <button 
                onClick={handleSend}
                disabled={!input.trim() || isProcessing}
                className="p-4 bg-stone-900 text-white rounded-2xl shadow-lg disabled:opacity-50 transition-all active:scale-95"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

function ModeCard({ icon: Icon, title, desc, active, onClick }: any) {
  return (
    <button 
      onClick={onClick}
      className={`p-6 rounded-[2.5rem] border text-left transition-all ${active ? 'bg-stone-900 text-white border-stone-900 shadow-xl' : 'bg-white border-stone-100 text-stone-800 hover:border-stone-200'}`}
    >
      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ${active ? 'bg-white/10 text-white' : 'bg-stone-50 text-stone-600'}`}>
        <Icon className="w-6 h-6" />
      </div>
      <h4 className="font-bold mb-1">{title}</h4>
      <p className={`text-xs leading-relaxed ${active ? 'text-stone-400' : 'text-stone-500'}`}>{desc}</p>
    </button>
  );
}
