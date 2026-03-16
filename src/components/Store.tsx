import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Coins, Sparkles, CreditCard, ArrowRight, Star, Heart, ShieldCheck } from 'lucide-react';
import { haptics } from '../utils/haptics';
import { addCoins, getCoins } from '../utils/coins';
import { LumiAvatar } from './Pet/LumiAvatar';

export const Store: React.FC = () => {
  const [balance, setBalance] = useState(getCoins());

  const packages = [
    { id: 'small', amount: 100, price: '$0.99', icon: Heart, color: 'text-rose-400', bg: 'bg-rose-50' },
    { id: 'medium', amount: 500, price: '$3.99', icon: Sparkles, color: 'text-emerald-400', bg: 'bg-emerald-50', popular: true },
    { id: 'large', amount: 1500, price: '$9.99', icon: Star, color: 'text-amber-400', bg: 'bg-amber-50' },
  ];

  const handlePurchase = (amount: number) => {
    haptics.success();
    addCoins(amount);
    setBalance(getCoins());
    alert(`Successfully purchased ${amount} Calm Coins!`);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <LumiAvatar size="md" state="happy" />
          <div>
            <h2 className="text-3xl font-serif italic">Calm Store</h2>
            <p className="text-stone-500 font-serif">Support your journey.</p>
          </div>
        </div>
        <div className="bg-white px-6 py-3 rounded-2xl border border-stone-100 shadow-sm flex items-center gap-3">
          <Coins className="w-5 h-5 text-amber-500" />
          <span className="font-bold text-stone-800">{balance}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {packages.map((pkg) => (
          <motion.button
            key={pkg.id}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            onClick={() => handlePurchase(pkg.amount)}
            className={`p-6 rounded-[2.5rem] border text-left flex items-center justify-between group transition-all relative overflow-hidden ${
              pkg.popular ? 'bg-stone-900 text-white border-stone-900 shadow-xl' : 'bg-white border-stone-100 text-stone-800'
            }`}
          >
            {pkg.popular && (
              <div className="absolute top-0 right-0 bg-emerald-500 text-[10px] font-bold px-3 py-1 rounded-bl-xl uppercase tracking-widest">
                Most Popular
              </div>
            )}
            <div className="flex items-center gap-6">
              <div className={`w-16 h-16 rounded-3xl flex items-center justify-center ${pkg.bg} ${pkg.color}`}>
                <pkg.icon className="w-8 h-8" />
              </div>
              <div>
                <div className="text-2xl font-bold">{pkg.amount} Coins</div>
                <div className={`text-sm ${pkg.popular ? 'text-stone-400' : 'text-stone-500'}`}>
                  Unlock premium features & items
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className={`text-xl font-bold ${pkg.popular ? 'text-emerald-400' : 'text-stone-900'}`}>
                {pkg.price}
              </div>
              <ArrowRight className={`w-5 h-5 ${pkg.popular ? 'text-stone-700' : 'text-stone-200'} group-hover:translate-x-1 transition-transform`} />
            </div>
          </motion.button>
        ))}
      </div>

      <div className="bg-stone-50 p-8 rounded-[3rem] border border-stone-100 space-y-4">
        <div className="flex items-center gap-3 text-stone-800 font-bold">
          <ShieldCheck className="w-6 h-6 text-emerald-600" />
          Secure Checkout
        </div>
        <p className="text-sm text-stone-500 leading-relaxed">
          Your purchases support the ongoing development of Serenity. All transactions are encrypted and secure. Calm Coins can be used to unlock new Lumi accessories, premium meditation tracks, and extended AI mediation sessions.
        </p>
      </div>
    </div>
  );
};
