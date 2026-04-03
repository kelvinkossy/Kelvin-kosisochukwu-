import React, { useState } from 'react';
import { Transaction } from '../types';
import { Check, Share2, X, Download, Loader2, FileCheck, Mail, AlertOctagon } from 'lucide-react';

interface ReceiptModalProps {
  transaction: Transaction | null;
  onClose: () => void;
}

const ReceiptModal: React.FC<ReceiptModalProps> = ({ transaction, onClose }) => {
  const [downloading, setDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [email, setEmail] = useState('');
  const [sendingEmail, setSendingEmail] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  if (!transaction) return null;

  const handleDownload = () => {
    setDownloading(true);
    // Simulate generation time
    setTimeout(() => {
        setDownloading(false);
        setDownloadSuccess(true);
        // Reset success state after a delay or close
        setTimeout(() => setDownloadSuccess(false), 3000);
    }, 1500);
  };

  const handleSendEmail = () => {
    if(!email) return;
    setSendingEmail(true);
    setTimeout(() => {
        setSendingEmail(false);
        setEmailSent(true);
        setTimeout(() => setEmailSent(false), 3000);
    }, 1500);
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="bg-white w-full max-w-md rounded-3xl overflow-hidden shadow-2xl animate-[scale-up_0.2s_ease-out] max-h-[90vh] overflow-y-auto">
        <div className="bg-emerald-500 p-6 text-center relative">
            <button 
                onClick={onClose}
                className="absolute top-4 right-4 p-2 bg-white/20 rounded-full text-white hover:bg-white/30 transition-colors"
            >
                <X size={20} />
            </button>
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Check size={32} className="text-emerald-500 stroke-[3]" />
            </div>
            <h2 className="text-white font-bold text-xl">Transaction Successful</h2>
            <p className="text-emerald-100 text-sm mt-1">Your transaction has been processed</p>
        </div>
        
        <div className="p-8">
            <div className="text-center mb-8">
                <p className="text-slate-500 text-sm mb-1">Amount</p>
                <h3 className="text-4xl font-bold text-slate-800">₦ {transaction.amount.toLocaleString()}</h3>
            </div>

            <div className="space-y-4 border-t border-slate-100 pt-6">
                <div className="flex justify-between items-center">
                    <span className="text-slate-500 text-sm">Recipient / Description</span>
                    <span className="text-slate-900 font-medium text-right max-w-[200px] truncate">{transaction.description}</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-slate-500 text-sm">Transaction Type</span>
                    <span className="text-slate-900 font-medium bg-slate-100 px-3 py-1 rounded-full text-xs">{transaction.type}</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-slate-500 text-sm">Reference</span>
                    <span className="text-slate-900 font-medium font-mono text-xs">{transaction.reference}</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-slate-500 text-sm">Date</span>
                    <span className="text-slate-900 font-medium">{new Date(transaction.date).toLocaleString()}</span>
                </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100">
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Send Receipt to Email</label>
                <div className="flex gap-2">
                    <input 
                        type="email" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="your@email.com"
                        className="flex-1 px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <button 
                        onClick={handleSendEmail}
                        disabled={sendingEmail || !email}
                        className="p-2 bg-slate-100 text-slate-600 rounded-xl hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                    >
                         {sendingEmail ? <Loader2 size={20} className="animate-spin" /> : emailSent ? <Check size={20} className="text-green-600"/> : <Mail size={20} />}
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-6">
                <button 
                    onClick={handleDownload}
                    disabled={downloading || downloadSuccess}
                    className={`flex items-center justify-center gap-2 py-3 border rounded-xl font-medium transition-all ${
                        downloadSuccess 
                        ? 'bg-emerald-50 text-emerald-600 border-emerald-200' 
                        : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                >
                    {downloading ? (
                        <Loader2 size={18} className="animate-spin" />
                    ) : downloadSuccess ? (
                        <>
                            <FileCheck size={18} /> Saved
                        </>
                    ) : (
                        <>
                            <Download size={18} /> Save PDF
                        </>
                    )}
                </button>
                <button onClick={onClose} className="flex items-center justify-center gap-2 py-3 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200">
                    <Share2 size={18} /> Share Receipt
                </button>
            </div>

            <div className="text-center mt-6">
                <button className="text-sm text-red-500 hover:text-red-700 flex items-center justify-center gap-1 mx-auto">
                    <AlertOctagon size={14} /> Report an issue with this transaction
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ReceiptModal;
