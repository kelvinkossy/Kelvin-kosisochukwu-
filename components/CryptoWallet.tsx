import React, { useState } from 'react';
import { MOCK_CRYPTO } from '../constants';
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis } from 'recharts';
import { ArrowUpRight, ArrowDownLeft, RefreshCw, Bitcoin, TrendingUp } from 'lucide-react';

const CryptoWallet: React.FC = () => {
    const [activeAsset, setActiveAsset] = useState(MOCK_CRYPTO[0]);

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Kosi Crypto</h2>
                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">Live Market</span>
            </div>

            {/* Portfolio Value */}
            <div className="bg-slate-900 text-white p-8 rounded-3xl relative overflow-hidden">
                <div className="relative z-10">
                    <p className="text-slate-400 mb-1">Total Portfolio Value</p>
                    <h3 className="text-4xl font-bold mb-6">$485.20 <span className="text-sm font-normal text-green-400 ml-2">+2.4%</span></h3>
                    
                    <div className="flex gap-4">
                        <button className="flex-1 py-3 bg-white/10 hover:bg-white/20 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors">
                            <ArrowDownLeft size={18} /> Buy
                        </button>
                        <button className="flex-1 py-3 bg-white/10 hover:bg-white/20 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors">
                            <ArrowUpRight size={18} /> Sell
                        </button>
                        <button className="flex-1 py-3 bg-white/10 hover:bg-white/20 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors">
                            <RefreshCw size={18} /> Swap
                        </button>
                    </div>
                </div>
                <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-indigo-600 rounded-full blur-3xl opacity-30"></div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Asset List */}
                <div className="space-y-4">
                    {MOCK_CRYPTO.map(asset => (
                        <div 
                            key={asset.symbol} 
                            onClick={() => setActiveAsset(asset)}
                            className={`p-4 rounded-xl border cursor-pointer transition-all flex justify-between items-center ${activeAsset.symbol === asset.symbol ? 'bg-indigo-50 dark:bg-indigo-900/20 border-indigo-500' : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800 hover:border-indigo-300'}`}
                        >
                            <div className="flex items-center gap-3">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center bg-slate-100 dark:bg-slate-800 font-bold ${asset.color}`}>
                                    {asset.symbol[0]}
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-800 dark:text-white">{asset.name}</h4>
                                    <p className="text-xs text-slate-500 dark:text-slate-400">{asset.balance} {asset.symbol}</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="font-bold text-slate-800 dark:text-white">${asset.price.toLocaleString()}</p>
                                <p className={`text-xs font-medium ${asset.change24h >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                                    {asset.change24h > 0 ? '+' : ''}{asset.change24h}%
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Chart */}
                <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-100 dark:border-slate-800">
                    <div className="flex justify-between items-center mb-6">
                        <div className="flex items-center gap-2">
                            <h3 className="font-bold text-lg text-slate-800 dark:text-white">{activeAsset.name} Price</h3>
                            <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">{activeAsset.symbol}/USD</span>
                        </div>
                        <div className="flex gap-2">
                            <span className="px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs font-bold text-slate-600 dark:text-slate-300">1H</span>
                            <span className="px-2 py-1 bg-indigo-600 text-white rounded-lg text-xs font-bold">1D</span>
                            <span className="px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded-lg text-xs font-bold text-slate-600 dark:text-slate-300">1W</span>
                        </div>
                    </div>
                    
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={activeAsset.chartData}>
                                <defs>
                                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <XAxis dataKey="time" hide />
                                <YAxis domain={['auto', 'auto']} hide />
                                <Area type="monotone" dataKey="value" stroke="#6366f1" fillOpacity={1} fill="url(#colorValue)" strokeWidth={3} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CryptoWallet;