import React, { useState } from 'react';
import { USSD_CODES } from '../constants';
import { Phone, Copy, Search } from 'lucide-react';

const USSDLibrary: React.FC = () => {
    const [search, setSearch] = useState('');

    const filteredCodes = USSD_CODES.filter(c => c.bank.toLowerCase().includes(search.toLowerCase()));

    const handleDial = (code: string) => {
        window.location.href = `tel:${code.replace('#', '%23')}`;
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800 dark:text-white">USSD Codes</h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Quick dial codes for all Nigerian banks (Offline Ready).</p>
                </div>
                <div className="relative w-full md:w-auto">
                    <Search className="absolute left-3 top-2.5 text-slate-400" size={16} />
                    <input 
                        type="text"
                        placeholder="Search bank..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full md:w-64 pl-9 pr-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:text-white"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {filteredCodes.map((item, idx) => (
                    <div key={idx} className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow">
                        <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-xs ${item.logo}`}>
                                {item.bank.slice(0, 2).toUpperCase()}
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-800 dark:text-white text-sm">{item.bank}</h4>
                                <p className="font-mono text-xs text-slate-500 dark:text-slate-400">{item.code}</p>
                            </div>
                        </div>
                        <button 
                            onClick={() => handleDial(item.code)}
                            className="p-2 bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/50 transition-colors"
                        >
                            <Phone size={18} />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default USSDLibrary;