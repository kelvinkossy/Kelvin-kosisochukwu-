import React, { useState } from 'react';
import { LOAN_OFFERS } from '../constants';
import { Banknote, TrendingUp, ShieldCheck, AlertCircle, CheckCircle } from 'lucide-react';

const Loans: React.FC = () => {
    const [selectedOffer, setSelectedOffer] = useState<string | null>(null);
    const creditScore = 720; // Mock score

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="flex flex-col md:flex-row gap-6">
                {/* Credit Score Card */}
                <div className="flex-1 bg-gradient-to-br from-indigo-900 to-purple-900 rounded-3xl p-8 text-white relative overflow-hidden">
                    <div className="relative z-10 text-center">
                        <p className="text-indigo-200 font-medium mb-4">Your Credit Score</p>
                        
                        <div className="relative w-40 h-40 mx-auto mb-4 flex items-center justify-center">
                            <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                                <path className="text-indigo-900" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" />
                                <path className="text-green-400" strokeDasharray="75, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" />
                            </svg>
                            <span className="absolute text-4xl font-bold">{creditScore}</span>
                        </div>

                        <p className="text-sm text-indigo-100 flex items-center justify-center gap-1">
                            <ShieldCheck size={16} /> Excellent
                        </p>
                    </div>
                </div>

                {/* Eligibility */}
                <div className="flex-1 bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800 flex flex-col justify-center">
                    <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-4">You are eligible for up to ₦100,000</h3>
                    <ul className="space-y-3 mb-6">
                        <li className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                            <CheckCircle size={16} className="text-green-500" /> No collateral required
                        </li>
                        <li className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                            <CheckCircle size={16} className="text-green-500" /> Instant disbursement
                        </li>
                        <li className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                            <CheckCircle size={16} className="text-green-500" /> Flexible repayment (Up to 60 days)
                        </li>
                    </ul>
                    <button className="w-full py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-colors">
                        Apply Now
                    </button>
                </div>
            </div>

            {/* Offers */}
            <div>
                <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4">Quick Loan Offers</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {LOAN_OFFERS.map(offer => (
                        <div 
                            key={offer.id}
                            onClick={() => setSelectedOffer(offer.id)}
                            className={`p-6 rounded-2xl border cursor-pointer transition-all relative ${selectedOffer === offer.id ? 'bg-indigo-50 dark:bg-indigo-900/20 border-indigo-500 shadow-md' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:border-indigo-300'}`}
                        >
                            {selectedOffer === offer.id && <div className="absolute top-4 right-4 text-indigo-600"><CheckCircle size={20} /></div>}
                            <div className="mb-4">
                                <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-1 rounded-full uppercase">
                                    {offer.duration} Days
                                </span>
                            </div>
                            <h4 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">₦{offer.amount.toLocaleString()}</h4>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">Interest: ₦{offer.interest.toLocaleString()}</p>
                            
                            <div className="pt-4 border-t border-slate-100 dark:border-slate-700">
                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-500 dark:text-slate-400">Repay</span>
                                    <span className="font-bold text-slate-900 dark:text-white">₦{offer.repaymentAmount.toLocaleString()}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="bg-orange-50 dark:bg-orange-900/20 p-4 rounded-xl flex gap-3 border border-orange-100 dark:border-orange-800">
                <AlertCircle className="text-orange-600 dark:text-orange-400 shrink-0" size={20} />
                <p className="text-xs text-orange-800 dark:text-orange-300 leading-relaxed">
                    Loans are powered by our partners (Carbon/FairMoney). Late repayment will affect your credit score and ability to borrow in the future.
                </p>
            </div>
        </div>
    );
};

export default Loans;