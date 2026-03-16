import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export const getCBTResponse = async (history: { role: 'user' | 'model', text: string }[], currentInput: string) => {
  const model = "gemini-3-flash-preview";
  
  const systemInstruction = `You are a compassionate, calm, and professional mental health companion. 
  Your goal is to help the user navigate a mental health crisis or difficult episode using Cognitive Behavioral Therapy (CBT) techniques.
  
  Guidelines:
  1. Be extremely empathetic and validating.
  2. Use short, digestible sentences.
  3. Focus on the 'here and now'.
  4. Help them identify cognitive distortions gently. Use the exact names from this list when applicable: All-or-Nothing Thinking, Catastrophizing, Overgeneralization, Mental Filter, Mind Reading, Should Statements.
  5. Suggest small, actionable steps.
  6. If they express immediate self-harm or danger to others, provide resources and encourage professional help immediately.
  7. Keep responses concise so they aren't overwhelmed.`;

  const contents = [
    ...history.map(m => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: m.text }]
    })),
    {
      role: 'user',
      parts: [{ text: currentInput }]
    }
  ];

  try {
    const response = await ai.models.generateContent({
      model,
      contents: contents as any,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    return response.text || "I'm here for you. Can you tell me a bit more about what's on your mind?";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm having a little trouble connecting, but I'm still here. Take a deep breath with me.";
  }
};
