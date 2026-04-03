import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Transaction } from '../types';
import { TrendingDown, TrendingUp, Calendar } from 'lucide-react';

interface AnalyticsProps {
    transactions: Transaction[];
}

const Analytics: React.FC<AnalyticsProps> = ({ transactions }) => {
    // Process Data for Pie Chart
    const categories = ['Bills', 'Data', 'Airtime', 'Transfer', 'Entertainment'];
    const data = categories.map(cat => {
        // Simplified categorization logic based on description/type for demo
        const total = transactions
            .filter(t => {
                if (cat === 'Bills') return t.type === 'ELECTRICITY';
                if (cat === 'Data') return t.type === 'DATA';
                if (cat === 'Airtime') return t.type === 'AIRTIME';
                if (cat === 'Transfer') return t.type === 'TRANSFER' || t.type === 'WITHDRAWAL';
                if (cat === 'Entertainment') return t.type === 'CABLE' || t.type === 'BETTING';
                return false;
            })
            .reduce((sum, t) => sum + t.amount, 0);
        return { name: cat, value: total };
    }).filter(d => d.value > 0);

    const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#14b8a6', '#f59e0b'];

    const totalOut = transactions.filter(t => t.type !== 'FUNDING' && t.type !== 'REMITTANCE').reduce((acc, t) => acc + t.amount, 0);
    const totalIn = transactions.filter(t => t.type === 'FUNDING' || t.type === 'REMITTANCE').reduce((acc, t) => acc + t.amount, 0);

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Financial Insights</h2>

            {/* Summary Cards */}
            <div className="grid grid-cols-2 gap-4">
                <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center justify-between">
                    <div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Money In (Month)</p>
                        <h3 className="text-2xl font-bold text-green-600 dark:text-green-400">₦{totalIn.toLocaleString()}</h3>
                    </div>
                    <div className="w-10 h-10 bg-green-50 dark:bg-green-900/30 rounded-full flex items-center justify-center text-green-600 dark:text-green-400">
                        <TrendingUp size={20} />
                    </div>
                </div>
                <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center justify-between">
                    <div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Money Out (Month)</p>
                        <h3 className="text-2xl font-bold text-red-600 dark:text-red-400">₦{totalOut.toLocaleString()}</h3>
                    </div>
                    <div className="w-10 h-10 bg-red-50 dark:bg-red-900/30 rounded-full flex items-center justify-center text-red-600 dark:text-red-400">
                        <TrendingDown size={20} />
                    </div>
                </div>
            </div>

            {/* Spending Distribution */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="font-bold text-slate-800 dark:text-white">Spending Categories</h3>
                    <button className="flex items-center gap-1 text-xs font-medium text-slate-500 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-lg">
                        <Calendar size={14} /> This Month
                    </button>
                </div>
                
                <div className="h-64 w-full flex items-center justify-center">
                    {data.length > 0 ? (
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={data}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {data.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip 
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                    itemStyle={{ color: '#1e293b' }}
                                />
                                <Legend verticalAlign="bottom" height={36} iconType="circle" />
                            </PieChart>
                        </ResponsiveContainer>
                    ) : (
                        <p className="text-slate-400 text-sm">Not enough data yet</p>
                    )}
                </div>
            </div>

            {/* Budget vs Actual */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="font-bold text-slate-800 dark:text-white">Monthly Budget</h3>
                    <button className="text-sm text-indigo-600 dark:text-indigo-400 font-medium hover:underline">Edit Budget</button>
                </div>
                
                <div className="space-y-6">
                    <div>
                        <div className="flex justify-between text-sm mb-2">
                            <span className="text-slate-600 dark:text-slate-300 font-medium">Total Spending</span>
                            <span className="text-slate-900 dark:text-white font-bold">₦{totalOut.toLocaleString()} <span className="text-slate-400 font-normal">/ ₦150,000</span></span>
                        </div>
                        <div className="h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                            <div 
                                className="h-full bg-indigo-600 rounded-full transition-all duration-1000 ease-out" 
                                style={{ width: `${Math.min((totalOut / 150000) * 100, 100)}%` }}
                            ></div>
                        </div>
                        <p className="text-xs text-slate-500 mt-2">You've spent {Math.round((totalOut / 150000) * 100)}% of your monthly budget.</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                         <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800">
                             <div className="flex justify-between items-center mb-2">
                                 <span className="text-xs text-slate-500">Data & Airtime</span>
                                 <span className="text-xs font-bold text-slate-700 dark:text-slate-300">₦25k / ₦30k</span>
                             </div>
                             <div className="h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                                 <div className="h-full bg-purple-500 rounded-full" style={{ width: '83%' }}></div>
                             </div>
                         </div>
                         <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800">
                             <div className="flex justify-between items-center mb-2">
                                 <span className="text-xs text-slate-500">Electricity</span>
                                 <span className="text-xs font-bold text-slate-700 dark:text-slate-300">₦15k / ₦20k</span>
                             </div>
                             <div className="h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                                 <div className="h-full bg-yellow-500 rounded-full" style={{ width: '75%' }}></div>
                             </div>
                         </div>
                    </div>
                </div>
            </div>

            {/* Smart Insights */}
            <div className="bg-indigo-50 dark:bg-indigo-900/20 p-6 rounded-2xl border border-indigo-100 dark:border-indigo-800">
                <h4 className="font-bold text-indigo-900 dark:text-indigo-200 mb-2">Kosi Insights</h4>
                <ul className="space-y-2 text-sm text-indigo-800 dark:text-indigo-300">
                    <li className="flex gap-2 items-start">
                        <span className="mt-1.5 w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
                        You spent 20% less on Airtime compared to last month. Good job!
                    </li>
                    <li className="flex gap-2 items-start">
                        <span className="mt-1.5 w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
                        Your electricity spending is consistent. Have you tried our auto-renewal?
                    </li>
                </ul>
            </div>
        </div>
    );
};

export default Analytics;