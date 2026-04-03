import React, { useState } from 'react';
import { ArrowDownLeft, Users, Loader2, Link2, Copy, Check } from 'lucide-react';

const RequestMoney: React.FC = () => {
    const [amount, setAmount] = useState('');
    const [note, setNote] = useState('');
    const [linkCreated, setLinkCreated] = useState('');
    const [loading, setLoading] = useState(false);
    const [mode, setMode] = useState<'SINGLE' | 'SPLIT'>('SINGLE');

    const handleCreateLink = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setLinkCreated(`https://kosi.app/pay/req_${Date.now()}`);
        }, 1500);
    };

    return (
        <div className="max-w-xl mx-auto bg-white dark:bg-slate-900 p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800">
            <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-6">Request Money</h2>

             {/* Tabs */}
             <div className="flex p-1 bg-slate-100 dark:bg-slate-800 rounded-xl mb-6">
                <button 
                    onClick={() => setMode('SINGLE')}
                    className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all flex items-center justify-center gap-2 ${mode === 'SINGLE' ? 'bg-white dark:bg-slate-700 text-slate-800 dark:text-white shadow-sm' : 'text-slate-500 dark:text-slate-400'}`}
                >
                    <ArrowDownLeft size={16} /> Request
                </button>
                <button 
                    onClick={() => setMode('SPLIT')}
                    className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all flex items-center justify-center gap-2 ${mode === 'SPLIT' ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-sm' : 'text-slate-500 dark:text-slate-400'}`}
                >
                    <Users size={16} /> Split Bill
                </button>
            </div>

            {linkCreated ? (
                <div className="text-center animate-[scale-up_0.2s_ease-out]">
                    <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600 dark:text-green-400">
                        <Link2 size={32} />
                    </div>
                    <h3 className="font-bold text-lg text-slate-800 dark:text-white mb-2">Payment Link Created!</h3>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">Share this link to get paid instantly.</p>
                    
                    <div className="bg-slate-50 dark:bg-slate-800 p-3 rounded-xl flex items-center justify-between border border-slate-200 dark:border-slate-700 mb-6">
                        <span className="text-sm text-slate-600 dark:text-slate-300 truncate max-w-[200px]">{linkCreated}</span>
                        <button className="text-indigo-600 dark:text-indigo-400 font-bold text-sm flex items-center gap-1">
                            <Copy size={14} /> Copy
                        </button>
                    </div>

                    <button 
                        onClick={() => { setLinkCreated(''); setAmount(''); }}
                        className="w-full py-3 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold rounded-xl hover:bg-slate-200 dark:hover:bg-slate-700"
                    >
                        Create Another
                    </button>
                </div>
            ) : (
                <form onSubmit={handleCreateLink} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">{mode === 'SPLIT' ? 'Total Amount' : 'Amount'} (₦)</label>
                        <input 
                            type="number"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none text-slate-900 dark:text-white"
                            placeholder="5000"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Description</label>
                        <input 
                            type="text"
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                            className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none text-slate-900 dark:text-white"
                            placeholder="Dinner with friends..."
                        />
                    </div>

                    <button 
                        type="submit" 
                        disabled={loading || !amount}
                        className="w-full py-3.5 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg flex items-center justify-center gap-2"
                    >
                        {loading ? <Loader2 className="animate-spin" /> : 'Generate Link'}
                    </button>
                </form>
            )}
        </div>
    );
};

export default RequestMoney;