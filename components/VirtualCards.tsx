import React, { useState } from 'react';
import { CreditCard, Plus, Lock, Unlock, Eye, EyeOff, Copy, AlertCircle, Shield } from 'lucide-react';
import { VirtualCard } from '../types';
import { MOCK_CARDS } from '../constants';

const VirtualCards: React.FC = () => {
  const [cards, setCards] = useState<VirtualCard[]>(MOCK_CARDS);
  const [showDetails, setShowDetails] = useState<Record<string, boolean>>({});
  const [creating, setCreating] = useState(false);

  const toggleDetails = (id: string) => {
    setShowDetails(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleFreeze = (id: string) => {
    setCards(cards.map(c => 
      c.id === id ? { ...c, status: c.status === 'ACTIVE' ? 'FROZEN' : 'ACTIVE' } : c
    ));
  };

  const createCard = (type: 'USD' | 'NGN') => {
    setCreating(true);
    setTimeout(() => {
        const newCard: VirtualCard = {
            id: `vc_${Date.now()}`,
            type: type === 'USD' ? 'VISA' : 'VERVE',
            currency: type,
            pan: '4000 1234 5678 9010',
            expiry: '12/28',
            cvv: '999',
            balance: 0,
            status: 'ACTIVE',
            nameOnCard: 'JOHN OKEKE',
            color: type === 'USD' ? 'from-slate-900 to-slate-700' : 'from-green-600 to-teal-500'
        };
        setCards([...cards, newCard]);
        setCreating(false);
    }, 2000);
  };

  if (creating) {
      return (
          <div className="flex flex-col items-center justify-center h-64 text-center">
              <div className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mb-4"></div>
              <h3 className="font-bold text-slate-800 text-lg">Creating your Virtual Card...</h3>
              <p className="text-slate-500 text-sm">Securing card details with Paystack</p>
          </div>
      )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Virtual Cards</h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm">Create USD & NGN cards for online payments.</p>
        </div>
        <div className="flex gap-2">
            <button onClick={() => createCard('NGN')} className="px-4 py-2 bg-green-100 text-green-700 hover:bg-green-200 rounded-xl text-sm font-bold flex items-center gap-2 transition-colors">
                <Plus size={16} /> New NGN Card
            </button>
            <button onClick={() => createCard('USD')} className="px-4 py-2 bg-slate-900 text-white hover:bg-slate-800 rounded-xl text-sm font-bold flex items-center gap-2 transition-colors shadow-lg shadow-slate-200">
                <Plus size={16} /> New USD Card
            </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {cards.map(card => (
            <div key={card.id} className="space-y-4">
                {/* Card Visual */}
                <div className={`relative aspect-[1.586] rounded-2xl p-6 text-white shadow-xl transition-all ${card.status === 'FROZEN' ? 'grayscale opacity-80' : ''} bg-gradient-to-br ${card.color}`}>
                    <div className="flex justify-between items-start mb-8">
                        <span className="font-mono text-xs opacity-70">{card.type} Virtual</span>
                        {card.currency === 'USD' ? <Shield size={20} className="opacity-80" /> : <div className="font-bold text-sm tracking-widest italic">verve</div>}
                    </div>
                    
                    <div className="mb-6 text-center">
                        <p className="font-mono text-2xl tracking-widest drop-shadow-md">
                            {showDetails[card.id] ? card.pan : `•••• •••• •••• ${card.pan.slice(-4)}`}
                        </p>
                    </div>

                    <div className="flex justify-between items-end">
                        <div>
                            <p className="text-[10px] uppercase opacity-70 mb-1">Card Holder</p>
                            <p className="font-medium tracking-wide text-sm">{card.nameOnCard}</p>
                        </div>
                        <div className="text-right">
                             <p className="text-[10px] uppercase opacity-70 mb-1">Expires</p>
                             <p className="font-medium tracking-wide text-sm">{card.expiry}</p>
                        </div>
                    </div>
                </div>

                {/* Card Controls */}
                <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl p-4 shadow-sm">
                    <div className="flex justify-between items-center mb-4 pb-4 border-b border-slate-50 dark:border-slate-800">
                        <div>
                            <p className="text-xs text-slate-500 dark:text-slate-400">Card Balance</p>
                            <h3 className="font-bold text-xl text-slate-800 dark:text-white">
                                {card.currency === 'USD' ? '$' : '₦'}{card.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                            </h3>
                        </div>
                        <button className="px-3 py-1.5 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-xs font-bold rounded-lg hover:bg-indigo-100 transition-colors">
                            Fund Card
                        </button>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                        <button 
                            onClick={() => toggleDetails(card.id)}
                            className="flex items-center justify-center gap-2 py-2.5 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 transition-colors"
                        >
                            {showDetails[card.id] ? <EyeOff size={16} /> : <Eye size={16} />}
                            {showDetails[card.id] ? 'Hide Details' : 'Show Details'}
                        </button>
                        <button 
                            onClick={() => toggleFreeze(card.id)}
                            className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                                card.status === 'ACTIVE' 
                                ? 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 hover:bg-red-100' 
                                : 'bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 hover:bg-green-100'
                            }`}
                        >
                            {card.status === 'ACTIVE' ? <Lock size={16} /> : <Unlock size={16} />}
                            {card.status === 'ACTIVE' ? 'Freeze Card' : 'Unfreeze'}
                        </button>
                    </div>
                </div>
            </div>
        ))}
      </div>

      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 rounded-xl p-4 flex gap-3">
          <AlertCircle className="text-blue-600 dark:text-blue-400 shrink-0" size={20} />
          <div className="text-sm text-blue-800 dark:text-blue-300">
              <p className="font-bold mb-1">Usage Limits</p>
              <p>Your USD card has a monthly limit of $1,000. NGN cards have a daily limit of ₦500,000. You can increase these limits by upgrading your KYC tier in settings.</p>
          </div>
      </div>
    </div>
  );
};

export default VirtualCards;