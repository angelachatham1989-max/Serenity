import React from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Phone, Heart, Shield, Globe } from 'lucide-react';
import { LumiAvatar } from './Pet/LumiAvatar';

interface Resource {
  title: string;
  description: string;
  link: string;
  type: 'hotline' | 'website' | 'app';
  icon: React.ReactNode;
}

const resources: Resource[] = [
  {
    title: "988 Suicide & Crisis Lifeline",
    description: "Available 24/7 in English and Spanish. Call or text 988.",
    link: "tel:988",
    type: 'hotline',
    icon: <Phone className="w-5 h-5" />
  },
  {
    title: "Crisis Text Line",
    description: "Text HOME to 741741 to connect with a Crisis Counselor.",
    link: "sms:741741",
    type: 'hotline',
    icon: <Shield className="w-5 h-5" />
  },
  {
    title: "The Trevor Project",
    description: "Crisis intervention and suicide prevention for LGBTQ youth.",
    link: "https://www.thetrevorproject.org",
    type: 'website',
    icon: <Heart className="w-5 h-5" />
  },
  {
    title: "NAMI",
    description: "National Alliance on Mental Illness. Education and support.",
    link: "https://www.nami.org",
    type: 'website',
    icon: <Globe className="w-5 h-5" />
  },
  {
    title: "Headspace",
    description: "Guided meditation and mindfulness for everyday life.",
    link: "https://www.headspace.com",
    type: 'app',
    icon: <ExternalLink className="w-5 h-5" />
  }
];

export const Resources: React.FC = () => {
  return (
    <div className="max-w-2xl mx-auto space-y-8 p-4">
      <div className="text-center space-y-4">
        <LumiAvatar size="lg" state="happy" />
        <h2 className="text-4xl font-serif italic">Support Resources</h2>
        <p className="text-stone-500 font-serif max-w-md mx-auto">
          You are never alone. Here are some trusted resources if you need extra support today.
        </p>
      </div>

      <div className="grid gap-4">
        {resources.map((resource, index) => (
          <motion.a
            key={resource.title}
            href={resource.link}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="group p-6 bg-white rounded-[2.5rem] border border-stone-100 shadow-sm hover:shadow-md hover:border-stone-200 transition-all flex items-center justify-between"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-stone-50 rounded-2xl flex items-center justify-center text-stone-600 group-hover:bg-stone-900 group-hover:text-white transition-colors">
                {resource.icon}
              </div>
              <div>
                <h3 className="text-lg font-bold text-stone-800">{resource.title}</h3>
                <p className="text-sm text-stone-500">{resource.description}</p>
              </div>
            </div>
            <ExternalLink className="w-5 h-5 text-stone-300 group-hover:text-stone-900 transition-colors" />
          </motion.a>
        ))}
      </div>

      <div className="p-8 bg-stone-900 text-white rounded-[3rem] text-center space-y-4">
        <h3 className="text-2xl font-serif italic">Emergency?</h3>
        <p className="text-stone-400 text-sm">
          If you are in immediate danger, please call your local emergency services (911 in the US) or go to the nearest emergency room.
        </p>
      </div>
    </div>
  );
};
