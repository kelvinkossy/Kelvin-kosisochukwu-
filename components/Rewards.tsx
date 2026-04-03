import React from 'react';
import { Trophy, Flame, Gift, Award, TrendingUp } from 'lucide-react';

const Rewards: React.FC = () => {
    const points = 4500;
    const streak = 12;

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Points Card */}
                <div className="bg-gradient-to-r from-yellow-500 to-orange-500 rounded-3xl p-8 text-white relative overflow-hidden shadow-lg">
                    <div className="relative z-10">
                        <p className="font-medium text-yellow-100 mb-1">Kosi Points</p>
                        <h2 className="text-5xl font-bold mb-6">{points.toLocaleString()}</h2>
                        <button className="px-6 py-2 bg-white text-orange-600 rounded-xl font-bold text-sm shadow-md hover:bg-orange-50 transition-colors">
                            Redeem Now
                        </button>
                    </div>
                    <Trophy className="absolute right-4 bottom-4 text-yellow-300 opacity-30" size={120} />
                </div>

                {/* Streak Card */}
                <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <div>
                        <p className="text-slate-500 dark:text-slate-400 font-medium mb-1">Daily Streak</p>
                        <h2 className="text-5xl font-bold text-slate-800 dark:text-white mb-2">{streak} <span className="text-lg font-normal text-slate-400">Days</span></h2>
                        <p className="text-xs text-green-600 font-bold">Keep it up to earn 2x points!</p>
                    </div>
                    <div className="w-24 h-24 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center text-orange-500">
                        <Flame size={48} />
                    </div>
                </div>
            </div>

            <h3 className="text-xl font-bold text-slate-800 dark:text-white">Rewards Marketplace</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                    { title: "₦500 Airtime", cost: 1000, icon: Gift, color: "text-blue-500" },
                    { title: "Free Transfer", cost: 200, icon: TrendingUp, color: "text-green-500" },
                    { title: "Cinema Ticket", cost: 5000, icon: Award, color: "text-purple-500" },
                ].map((item, i) => {
                    const Icon = item.icon;
                    return (
                        <div key={i} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 flex flex-col items-center text-center gap-4 hover:shadow-lg transition-all">
                            <div className={`w-12 h-12 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center ${item.color}`}>
                                <Icon size={24} />
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-800 dark:text-white">{item.title}</h4>
                                <p className="text-sm text-orange-500 font-bold">{item.cost} Points</p>
                            </div>
                            <button className="w-full py-2 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-lg text-sm font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                                Redeem
                            </button>
                        </div>
                    )
                })}
            </div>
        </div>
    );
};

export default Rewards;