import React, { useState, useEffect } from 'react';
import { ArrowRightLeft, Globe, Loader2, Info, ChevronDown, CheckCircle2 } from 'lucide-react';
import { FX_RATES, BANKS, SAVED_BENEFICIARIES } from '../constants';

interface RemittanceFormProps {
  onSuccess: (amount: number, description: string) => void;
}

const RemittanceForm: React.FC<RemittanceFormProps> = ({ onSuccess }) => {
  const [tab, setTab] = useState<'LOCAL' | 'INTERNATIONAL'>('LOCAL');
  const [loading, setLoading] = useState(false);

  // Local State
  const [bank, setBank] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [accountName, setAccountName] = useState('');
  const [amount, setAmount] = useState('');
  const [resolving, setResolving] = useState(false);

  // International State
  const [sendCurrency, setSendCurrency] = useState('USD');
  const [sendAmount, setSendAmount] = useState('');
  const [receiveAmount, setReceiveAmount] = useState<number>(0);
  const [recipientEmail, setRecipientEmail] = useState('');
  
  // FX Calculation
  const currentRate = FX_RATES.find(r => r.pair === `${sendCurrency}/NGN`)?.rate || 1200;

  useEffect(() => {
    if (sendAmount) {
        const val = parseFloat(sendAmount);
        if (!isNaN(val)) {
            // 1% fee deduction from source or simple conversion? 
            // Usually remittance: User pays USD, receiver gets NGN. Fee added on top or deducted.
            // Let's say Fee is 1% added to send amount, or we just show conversion.
            setReceiveAmount(val * currentRate);
        }
    } else {
        setReceiveAmount(0);
    }
  }, [sendAmount, sendCurrency, currentRate]);

  // Simulate Name Resolve
  useEffect(() => {
    if (accountNumber.length === 10 && bank) {
        setResolving(true);
        setTimeout(() => {
            setAccountName("Emeka Okafor"); // Mock
            setResolving(false);
        }, 1500);
    } else {
        setAccountName('');
    }
  }, [accountNumber, bank]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
        setLoading(false);
        if (tab === 'LOCAL') {
            onSuccess(parseFloat(amount), `Transfer to ${accountName} (${bank})`);
        } else {
            onSuccess(parseFloat(sendAmount) * currentRate, `Remittance from ${sendCurrency} - ${recipientEmail}`);
        }
    }, 2000);
  };

  const InputClass = "w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:outline-none text-slate-900 transition-all";
  const LabelClass = "block text-sm font-medium text-slate-700 mb-1.5";

  return (
    <div className="max-w-xl mx-auto bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-6">Send Money</h2>

        {/* Tabs */}
        <div className="flex p-1 bg-slate-100 rounded-xl mb-8">
            <button 
                onClick={() => setTab('LOCAL')}
                className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all flex items-center justify-center gap-2 ${tab === 'LOCAL' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
                <ArrowRightLeft size={16} /> Local Transfer
            </button>
            <button 
                onClick={() => setTab('INTERNATIONAL')}
                className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all flex items-center justify-center gap-2 ${tab === 'INTERNATIONAL' ? 'bg-white text-green-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
                <Globe size={16} /> Diaspora / FX
            </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
            {tab === 'LOCAL' ? (
                <>
                    <div>
                        <label className={LabelClass}>Select Bank</label>
                        <div className="relative">
                            <select
                                value={bank}
                                onChange={e => setBank(e.target.value)}
                                className={`${InputClass} appearance-none cursor-pointer`}
                                required
                            >
                                <option value="">Choose a bank</option>
                                {BANKS.map(b => (
                                    <option key={b.id} value={b.name}>{b.name}</option>
                                ))}
                            </select>
                            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={20} />
                        </div>
                    </div>

                    <div>
                        <label className={LabelClass}>Account Number</label>
                        <input 
                            type="tel" 
                            value={accountNumber} 
                            onChange={e => setAccountNumber(e.target.value)}
                            maxLength={10}
                            className={InputClass} 
                            placeholder="0123456789"
                            required 
                        />
                        <div className="h-6 mt-1">
                            {resolving && (
                                <div className="flex items-center gap-2 text-xs text-green-600">
                                    <Loader2 size={12} className="animate-spin" /> Resolving account name...
                                </div>
                            )}
                            {accountName && (
                                <div className="flex items-center gap-2 text-xs text-green-600 font-medium">
                                    <CheckCircle2 size={12} /> {accountName}
                                </div>
                            )}
                        </div>
                    </div>

                    <div>
                        <label className={LabelClass}>Amount (₦)</label>
                        <input 
                            type="number" 
                            value={amount} 
                            onChange={e => setAmount(e.target.value)}
                            className={InputClass} 
                            placeholder="5000"
                            min="100"
                            required 
                        />
                    </div>
                </>
            ) : (
                <>
                     <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex items-start gap-3">
                        <Info className="text-blue-600 mt-0.5" size={18} />
                        <div>
                            <h4 className="font-semibold text-blue-900 text-sm">Real-time FX Rates</h4>
                            <p className="text-blue-700 text-xs mt-1">We use OpenExchangeRates to give you the best market value. Funds arrive in Naira instantly.</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className={LabelClass}>You Send</label>
                            <div className="relative">
                                <input 
                                    type="number" 
                                    value={sendAmount} 
                                    onChange={e => setSendAmount(e.target.value)}
                                    className={InputClass} 
                                    placeholder="100"
                                    required 
                                />
                                <select 
                                    value={sendCurrency} 
                                    onChange={e => setSendCurrency(e.target.value)}
                                    className="absolute right-2 top-2 bottom-2 bg-slate-100 rounded-lg text-xs font-bold px-2 outline-none"
                                >
                                    <option value="USD">USD</option>
                                    <option value="GBP">GBP</option>
                                    <option value="EUR">EUR</option>
                                </select>
                            </div>
                        </div>
                        <div>
                            <label className={LabelClass}>Recipient Gets (₦)</label>
                            <div className="w-full px-4 py-3 bg-slate-100 border border-slate-200 rounded-xl text-slate-500 font-mono">
                                {receiveAmount.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-between text-xs text-slate-500 px-1">
                        <span>Rate: 1 {sendCurrency} = ₦{currentRate.toLocaleString()}</span>
                        <span>Fee: ₦0.00 (Free)</span>
                    </div>

                    <div>
                        <label className={LabelClass}>Recipient Email / Phone</label>
                        <input 
                            type="text" 
                            value={recipientEmail} 
                            onChange={e => setRecipientEmail(e.target.value)}
                            className={InputClass} 
                            placeholder="receiver@example.com"
                            required 
                        />
                         <p className="text-[10px] text-slate-400 mt-1">They will receive a notification to claim the funds.</p>
                    </div>
                </>
            )}

            <button 
                type="submit" 
                disabled={loading || (tab === 'LOCAL' && !accountName) || (tab === 'INTERNATIONAL' && !sendAmount)}
                className="w-full py-3.5 bg-green-600 text-white font-bold rounded-xl hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-green-200 flex items-center justify-center gap-2"
            >
                {loading ? <Loader2 className="animate-spin" /> : (tab === 'LOCAL' ? 'Send Naira' : 'Send International')}
            </button>
        </form>
    </div>
  );
};

export default RemittanceForm;
