import React, { useState } from 'react';
import { Smartphone, RefreshCw, AlertCircle, Loader2 } from 'lucide-react';
import { PROVIDERS } from '../constants';

interface AirtimeToCashProps {
    onSuccess: (amount: number, description: string) => void;
}

const AirtimeToCash: React.FC<AirtimeToCashProps> = ({ onSuccess }) => {
    const [network, setNetwork] = useState('');
    const [amount, setAmount] = useState('');
    const [phone, setPhone] = useState('');
    const [loading, setLoading] = useState(false);

    // Mock rates
    const RATES: Record<string, number> = {
        'mtn': 0.85, // 85%
        'glo': 0.80,
        'airtel': 0.80,
        '9mobile': 0.75
    };

    const rate = network ? RATES[network] : 0;
    const receiveAmount = amount ? parseFloat(amount) * rate : 0;

    const handleConvert = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            onSuccess(receiveAmount, `Airtime Conversion (${network.toUpperCase()} ₦${amount})`);
        }, 2000);
    };

    return (
        <div className="max-w-xl mx-auto bg-white dark:bg-slate-900 p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                    <RefreshCw size={20} />
                </div>
                <div>
                    <h2 className="text-xl font-bold text-slate-800 dark:text-white">Airtime to Cash</h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Convert excess airtime to wallet funds instantly.</p>
                </div>
            </div>

            <form onSubmit={handleConvert} className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Select Network</label>
                    <div className="grid grid-cols-4 gap-2">
                        {PROVIDERS.map((p) => (
                            <button
                                key={p.id}
                                type="button"
                                onClick={() => setNetwork(p.id)}
                                className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-2 transition-all ${
                                    network === p.id 
                                    ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-900/30 ring-1 ring-indigo-500' 
                                    : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                                }`}
                            >
                                <div className={`w-4 h-4 rounded-full ${p.logo}`}></div>
                                <span className="text-[10px] font-bold text-slate-600 dark:text-slate-300">{p.name}</span>
                            </button>
                        ))}
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Phone Number</label>
                    <input 
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none text-slate-900 dark:text-white"
                        placeholder="08012345678"
                        required
                    />
                    <p className="text-[10px] text-slate-400 mt-1">Funds must be sent from this number.</p>
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Amount to Convert (₦)</label>
                    <input 
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none text-slate-900 dark:text-white"
                        placeholder="1000"
                        min="500"
                        required
                    />
                </div>

                {/* Conversion Summary */}
                <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-4 border border-slate-100 dark:border-slate-700">
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-xs text-slate-500 dark:text-slate-400">Exchange Rate</span>
                        <span className="text-xs font-bold text-slate-700 dark:text-slate-300">{rate ? `${rate * 100}%` : '-'}</span>
                    </div>
                     <div className="flex justify-between items-center pt-2 border-t border-slate-200 dark:border-slate-700">
                        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">You Receive</span>
                        <span className="text-lg font-bold text-green-600 dark:text-green-400">₦{receiveAmount.toLocaleString()}</span>
                    </div>
                </div>

                <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg flex gap-2">
                    <AlertCircle className="text-blue-600 dark:text-blue-400 shrink-0" size={16} />
                    <p className="text-xs text-blue-700 dark:text-blue-300 leading-tight">
                        Instructions will be sent to the phone number provided. You will need to transfer the airtime to our designated number.
                    </p>
                </div>

                <button 
                    type="submit" 
                    disabled={loading || !network || !amount || !phone}
                    className="w-full py-3.5 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg flex items-center justify-center gap-2"
                >
                    {loading ? <Loader2 className="animate-spin" /> : 'Proceed to Conversion'}
                </button>
            </form>
        </div>
    );
};

export default AirtimeToCash;