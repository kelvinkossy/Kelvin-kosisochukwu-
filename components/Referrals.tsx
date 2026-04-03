import React from 'react';
import { User } from '../types';
import { Gift, Copy, Share2, Users, TrendingUp, DollarSign } from 'lucide-react';

interface ReferralsProps {
  user: User;
  onCopy: (text: string, label: string) => void;
}

const Referrals: React.FC<ReferralsProps> = ({ user, onCopy }) => {
  const referralCode = user.referralCode || 'KOSI-JOHN';
  const earnings = user.referralEarnings || 1500;

  return (
    <div className="max-w-2xl mx-auto space-y-8">
        <div className="text-center space-y-2">
            <div className="w-16 h-16 bg-pink-100 dark:bg-pink-900/30 rounded-full flex items-center justify-center mx-auto text-pink-600 dark:text-pink-400 mb-4">
                <Gift size={32} />
            </div>
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Refer & Earn</h2>
            <p className="text-slate-500 dark:text-slate-400">Invite your friends to Kosi Bills and earn ₦500 for every friend who completes their first transaction.</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4">
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm text-center">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Total Earnings</p>
                <h3 className="text-3xl font-bold text-green-600">₦{earnings.toLocaleString()}</h3>
            </div>
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm text-center">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Friends Invited</p>
                <h3 className="text-3xl font-bold text-slate-800 dark:text-white">3</h3>
            </div>
        </div>

        {/* Code Card */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-8 text-white shadow-xl shadow-indigo-200 dark:shadow-none text-center relative overflow-hidden">
            <div className="relative z-10">
                <p className="text-indigo-100 font-medium mb-4">Your Unique Referral Code</p>
                <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-xl p-4 flex items-center justify-between max-w-sm mx-auto mb-6">
                    <span className="font-mono text-2xl font-bold tracking-wider">{referralCode}</span>
                    <button 
                        onClick={() => onCopy(referralCode, 'Referral Code')}
                        className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                    >
                        <Copy size={20} />
                    </button>
                </div>
                <button className="px-6 py-3 bg-white text-indigo-600 font-bold rounded-xl hover:bg-indigo-50 transition-colors flex items-center justify-center gap-2 mx-auto shadow-lg">
                    <Share2 size={18} /> Share Link
                </button>
            </div>
            {/* Decor */}
            <div className="absolute top-0 left-0 w-32 h-32 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-2xl"></div>
            <div className="absolute bottom-0 right-0 w-48 h-48 bg-purple-500/30 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl"></div>
        </div>

        {/* How it works */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-100 dark:border-slate-800">
            <h4 className="font-bold text-slate-800 dark:text-white mb-4">How it works</h4>
            <div className="space-y-6 relative">
                <div className="absolute left-3.5 top-2 bottom-2 w-0.5 bg-slate-100 dark:bg-slate-800"></div>
                {[
                    { title: "Invite Friends", desc: "Share your code via WhatsApp, Twitter, or SMS.", icon: Share2 },
                    { title: "They Sign Up", desc: "Your friend creates a wallet using your code.", icon: Users },
                    { title: "You Earn", desc: "Get ₦500 instantly when they make a transaction of ₦1000+.", icon: DollarSign },
                ].map((step, idx) => {
                    const Icon = step.icon;
                    return (
                        <div key={idx} className="flex gap-4 relative">
                            <div className="w-8 h-8 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-full flex items-center justify-center z-10 shrink-0 border-4 border-white dark:border-slate-900">
                                <Icon size={14} />
                            </div>
                            <div>
                                <h5 className="font-semibold text-slate-800 dark:text-slate-200">{step.title}</h5>
                                <p className="text-sm text-slate-500 dark:text-slate-400">{step.desc}</p>
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    </div>
  );
};

export default Referrals;