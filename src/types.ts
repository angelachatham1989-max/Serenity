export type Mode = 'home' | 'breathing' | 'cbt' | 'grounding' | 'pet' | 'emergency';

export type CBTMode = 'chat' | 'reframer' | 'library';

export interface Message {
  role: 'user' | 'model';
  text: string;
}

export interface CBTState {
  messages: Message[];
  isTyping: boolean;
}

declare global {
  interface Window {
    aistudio: {
      hasSelectedApiKey: () => Promise<boolean>;
      openSelectKey: () => Promise<void>;
    };
  }
}
