import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Video, Sparkles, Loader2, Play, Download, AlertCircle, Key, Info } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { haptics } from '../utils/haptics';

export const VideoVisualizer: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [hasKey, setHasKey] = useState<boolean | null>(null);
  const [loadingStep, setLoadingStep] = useState(0);

  const loadingMessages = [
    "Gathering stardust for your visualizer...",
    "Painting with light and shadow...",
    "Infusing calm into every frame...",
    "Almost there, Lumi is putting on the final touches...",
    "Your personalized peace is arriving..."
  ];

  useEffect(() => {
    checkApiKey();
  }, []);

  useEffect(() => {
    let interval: any;
    if (isGenerating) {
      interval = setInterval(() => {
        setLoadingStep((prev) => (prev + 1) % loadingMessages.length);
      }, 4000);
    }
    return () => clearInterval(interval);
  }, [isGenerating]);

  const checkApiKey = async () => {
    if (window.aistudio?.hasSelectedApiKey) {
      const selected = await window.aistudio.hasSelectedApiKey();
      setHasKey(selected);
    } else {
      setHasKey(true); // Fallback for environments without the helper
    }
  };

  const handleSelectKey = async () => {
    if (window.aistudio?.openSelectKey) {
      await window.aistudio.openSelectKey();
      setHasKey(true);
    }
  };

  const generateVideo = async () => {
    if (!prompt.trim() || isGenerating) return;

    setIsGenerating(true);
    setError(null);
    setVideoUrl(null);
    haptics.medium();

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      let operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: `A calming, high-quality cinematic visualizer: ${prompt}. Soft lighting, slow movement, peaceful atmosphere, 4k, ethereal.`,
        config: {
          numberOfVideos: 1,
          resolution: '720p',
          aspectRatio: '16:9'
        }
      });

      // Poll for completion
      while (!operation.done) {
        await new Promise(resolve => setTimeout(resolve, 10000));
        operation = await ai.operations.getVideosOperation({ operation: operation });
      }

      const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
      
      if (downloadLink) {
        const response = await fetch(downloadLink, {
          method: 'GET',
          headers: {
            'x-goog-api-key': process.env.API_KEY || '',
          },
        });
        const blob = await response.blob();
        const url = URL.createObjectURL(blob);
        setVideoUrl(url);
        haptics.success();
      } else {
        throw new Error("Video generation failed to return a link.");
      }
    } catch (err: any) {
      console.error(err);
      if (err.message?.includes("Requested entity was not found")) {
        setHasKey(false);
        setError("API Key session expired. Please select your key again.");
      } else {
        setError("Lumi encountered a cloud in the dreamscape. Please try a different prompt or try again later.");
      }
    } finally {
      setIsGenerating(false);
    }
  };

  if (hasKey === false) {
    return (
      <div className="max-w-2xl mx-auto p-8 text-center space-y-8 bg-white rounded-[3rem] border border-stone-100 shadow-xl">
        <div className="w-20 h-20 bg-amber-50 rounded-full flex items-center justify-center mx-auto">
          <Key className="w-10 h-10 text-amber-500" />
        </div>
        <div className="space-y-4">
          <h2 className="text-3xl font-serif italic">Video Generation Requires a Key</h2>
          <p className="text-stone-500 font-serif leading-relaxed">
            To generate high-quality calming visualizers with Veo, you'll need to select a paid Google Cloud API key. 
            This ensures the best performance and quality for your personalized peace.
          </p>
          <div className="flex items-center justify-center gap-2 text-xs text-stone-400">
            <Info className="w-4 h-4" />
            <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noreferrer" className="underline">Learn about billing</a>
          </div>
        </div>
        <button 
          onClick={handleSelectKey}
          className="w-full py-5 bg-stone-900 text-white rounded-2xl font-bold shadow-xl hover:bg-stone-800 transition-all flex items-center justify-center gap-3"
        >
          Select API Key
          <Sparkles className="w-5 h-5" />
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 p-4">
      <div className="text-center space-y-4">
        <div className="w-16 h-16 bg-lavender-100 text-lavender-600 rounded-3xl flex items-center justify-center mx-auto shadow-sm">
          <Video className="w-8 h-8" />
        </div>
        <h2 className="text-4xl font-serif italic">Calm Visualizer</h2>
        <p className="text-stone-500 font-serif">Create a personalized window into peace.</p>
      </div>

      <div className="cozy-card space-y-6">
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-widest text-stone-400 px-2">What does peace look like to you?</label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., A gentle sunset over a lavender field with floating petals..."
            className="w-full p-6 bg-stone-50 border border-stone-100 rounded-[2rem] focus:outline-none focus:ring-2 focus:ring-lavender-200 text-stone-700 min-h-[120px] transition-all"
          />
        </div>

        <button
          onClick={generateVideo}
          disabled={!prompt.trim() || isGenerating}
          className="w-full py-5 bg-stone-900 text-white rounded-2xl font-bold shadow-xl hover:bg-stone-800 disabled:opacity-50 transition-all flex items-center justify-center gap-3 overflow-hidden relative"
        >
          {isGenerating ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Generating...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              <span>Manifest Visualizer</span>
            </>
          )}
        </button>

        {error && (
          <div className="p-4 bg-rose-50 border border-rose-100 rounded-2xl flex items-center gap-3 text-rose-600 text-sm">
            <AlertCircle className="w-5 h-5" />
            {error}
          </div>
        )}
      </div>

      <AnimatePresence>
        {isGenerating && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="cozy-card bg-lavender-50/30 border-lavender-100 flex flex-col items-center justify-center py-20 space-y-6 text-center"
          >
            <div className="relative">
              <div className="w-24 h-24 border-4 border-lavender-200 border-t-lavender-600 rounded-full animate-spin" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Sparkles className="w-8 h-8 text-lavender-400 animate-pulse" />
              </div>
            </div>
            <div className="space-y-2">
              <motion.p 
                key={loadingStep}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xl font-serif italic text-lavender-800"
              >
                {loadingMessages[loadingStep]}
              </motion.p>
              <p className="text-xs text-lavender-400 font-bold uppercase tracking-widest">This may take a minute or two</p>
            </div>
          </motion.div>
        )}

        {videoUrl && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-4"
          >
            <div className="rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white bg-white">
              <video 
                src={videoUrl} 
                controls 
                autoPlay 
                loop 
                className="w-full aspect-video object-cover"
              />
            </div>
            <div className="flex justify-center gap-4">
              <a 
                href={videoUrl} 
                download="serenity-visualizer.mp4"
                className="flex items-center gap-2 bg-white px-6 py-3 rounded-full border border-stone-100 shadow-sm hover:shadow-md transition-all text-sm font-bold text-stone-700"
              >
                <Download className="w-4 h-4" />
                Save to Device
              </a>
              <button 
                onClick={() => { setVideoUrl(null); setPrompt(''); }}
                className="flex items-center gap-2 bg-stone-900 px-6 py-3 rounded-full text-white shadow-lg hover:bg-stone-800 transition-all text-sm font-bold"
              >
                Create Another
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="bg-stone-50 p-8 rounded-[3rem] border border-stone-100 space-y-4">
        <h4 className="font-bold text-stone-800 flex items-center gap-2">
          <Info className="w-5 h-5 text-lavender-600" />
          About Visualizers
        </h4>
        <p className="text-sm text-stone-500 leading-relaxed">
          Our AI uses the latest Veo technology to transform your thoughts into high-definition cinematic experiences. 
          Use these visualizers for meditation, as a background for affirmations, or simply to find a moment of peace in a busy day.
          Each video is unique to your prompt.
        </p>
      </div>
    </div>
  );
};
