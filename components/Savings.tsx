import React, { useState } from 'react';
import { SavingsPlan } from '../types';
import { MOCK_SAVINGS } from '../constants';
import { PiggyBank, Lock, TrendingUp, Plus, ChevronRight, Car, Home, Umbrella, Plane, Gift } from 'lucide-react';

const Savings: React.FC = () => {
    const [plans, setPlans] = useState<SavingsPlan[]>(MOCK_SAVINGS);

    const getIcon = (iconName: string) => {
        switch(iconName) {
            case 'Car': return <Car size={24} className="text-white" />;
            case 'Home': return <Home size={24} className="text-white" />;
            case 'Umbrella': return <Umbrella size={24} className="text-white" />;
            default: return <PiggyBank size={24} className="text-white" />;
        }
    };

    const totalSaved = plans.reduce((acc, curr) => acc + curr.savedAmount, 0);

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-900 to-indigo-900 rounded-3xl p-8 text-white relative overflow-hidden shadow-xl">
                 <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
                 <div className="relative z-10">
                    <p className="text-indigo-200 text-sm font-medium mb-1">Total Savings Balance</p>
                    <h2 className="text-4xl font-bold mb-6">₦ {totalSaved.toLocaleString()}</h2>
                    
                    <div className="flex flex-wrap gap-4">
                        <button className="flex items-center gap-2 px-4 py-2 bg-white text-indigo-900 rounded-xl font-bold text-sm hover:bg-indigo-50 transition-colors">
                            <Plus size={16} /> New Plan
                        </button>
                        <div className="px-4 py-2 bg-indigo-800/50 rounded-xl border border-indigo-700/50 text-xs font-medium flex items-center gap-2">
                            <TrendingUp size={14} className="text-green-400" />
                            <span>You earned ₦450 interest today</span>
                        </div>
                    </div>
                 </div>
            </div>

            {/* Plans Grid */}
            <div>
                <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4">Your Savings Plans</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {plans.map(plan => (
                        <div key={plan.id} className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow group cursor-pointer">
                            <div className="flex justify-between items-start mb-4">
                                <div className={`w-12 h-12 rounded-xl ${plan.color} flex items-center justify-center shadow-lg shadow-indigo-100 dark:shadow-none`}>
                                    {getIcon(plan.icon)}
                                </div>
                                <span className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wide">
                                    {plan.type}
                                </span>
                            </div>
                            
                            <h4 className="font-bold text-slate-800 dark:text-white mb-1">{plan.name}</h4>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">{plan.interestRate}% Interest p.a</p>
                            
                            <div className="space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-600 dark:text-slate-300 font-medium">₦{plan.savedAmount.toLocaleString()}</span>
                                    {plan.targetAmount && <span className="text-slate-400">/ ₦{plan.targetAmount.toLocaleString()}</span>}
                                </div>
                                {plan.targetAmount && (
                                    <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                        <div 
                                            className={`h-full ${plan.color}`} 
                                            style={{ width: `${(plan.savedAmount / plan.targetAmount) * 100}%` }}
                                        ></div>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}

                    {/* Add New Card */}
                    <button className="border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-2xl p-5 flex flex-col items-center justify-center gap-3 text-slate-400 hover:text-indigo-600 hover:border-indigo-200 hover:bg-indigo-50/50 transition-all group">
                        <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 group-hover:bg-indigo-100 flex items-center justify-center transition-colors">
                            <Plus size={24} />
                        </div>
                        <span className="font-semibold text-sm">Create New Plan</span>
                    </button>
                </div>
            </div>

            {/* Educational Section */}
            <div className="bg-orange-50 dark:bg-orange-900/20 rounded-2xl p-6 border border-orange-100 dark:border-orange-800/50 flex gap-4">
                <div className="shrink-0 w-10 h-10 bg-orange-100 dark:bg-orange-800 rounded-full flex items-center justify-center text-orange-600 dark:text-orange-300">
                    <Lock size={20} />
                </div>
                <div>
                    <h4 className="font-bold text-orange-900 dark:text-orange-200 text-sm">Why use SafeLock?</h4>
                    <p className="text-orange-800 dark:text-orange-300 text-xs mt-1 leading-relaxed">
                        Locking funds away for a fixed period (1-6 months) helps you avoid temptation and earns you higher interest rates (up to 15% p.a). It's perfect for rent, school fees, or big purchases.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Savings;