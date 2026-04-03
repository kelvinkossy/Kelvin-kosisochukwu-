import React, { useState } from 'react';
import { Transaction } from '../types';
import { Smartphone, Zap, Tv, ArrowUpRight, Gamepad2, ArrowRightLeft, CreditCard, Filter, Search, Globe, Download, CreditCard as CardIcon } from 'lucide-react';

interface TransactionListProps {
  transactions: Transaction[];
  limit?: number;
  onTransactionClick?: (txn: Transaction) => void;
}

const TransactionList: React.FC<TransactionListProps> = ({ transactions, limit, onTransactionClick }) => {
  const [filter, setFilter] = useState<'ALL' | 'IN' | 'OUT'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const getIcon = (type: string) => {
    switch (type) {
      case 'AIRTIME': return <Smartphone className="text-blue-500" size={18} />;
      case 'DATA': return <Smartphone className="text-purple-500" size={18} />;
      case 'ELECTRICITY': return <Zap className="text-yellow-500" size={18} />;
      case 'CABLE': return <Tv className="text-green-500" size={18} />;
      case 'BETTING': return <Gamepad2 className="text-orange-500" size={18} />;
      case 'TRANSFER': return <ArrowRightLeft className="text-indigo-500" size={18} />;
      case 'FUNDING': return <CreditCard className="text-teal-600" size={18} />;
      case 'REMITTANCE': return <Globe className="text-cyan-500" size={18} />;
      case 'CARD_FUND': return <CardIcon className="text-pink-500" size={18} />;
      default: return <ArrowUpRight className="text-gray-500" size={18} />;
    }
  };

  // 1. Filter by Type
  let filteredData = transactions.filter(txn => {
    if (filter === 'ALL') return true;
    if (filter === 'IN') return txn.type === 'FUNDING' || txn.type === 'REMITTANCE';
    if (filter === 'OUT') return txn.type !== 'FUNDING' && txn.type !== 'REMITTANCE';
    return true;
  });

  // 2. Filter by Search Query
  if (searchQuery) {
    const lowerQuery = searchQuery.toLowerCase();
    filteredData = filteredData.filter(txn => 
        txn.description.toLowerCase().includes(lowerQuery) || 
        txn.reference.toLowerCase().includes(lowerQuery) ||
        txn.amount.toString().includes(lowerQuery)
    );
  }

  const displayTransactions = limit ? filteredData.slice(0, limit) : filteredData;

  const handleDownloadStatement = () => {
    // Mock download logic
    alert("Statement for last 30 days has been sent to your email.");
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden flex flex-col h-full">
      <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <h3 className="font-semibold text-slate-800 dark:text-white">
                {limit ? 'Recent Activity' : 'Transaction History'}
            </h3>
            
            {/* Filter Tabs */}
            {!limit && (
                <div className="flex gap-2">
                     <div className="flex p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
                        <button 
                            onClick={() => setFilter('ALL')}
                            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${filter === 'ALL' ? 'bg-white dark:bg-slate-700 text-slate-800 dark:text-white shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
                        >
                            All
                        </button>
                        <button 
                            onClick={() => setFilter('IN')}
                            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${filter === 'IN' ? 'bg-white dark:bg-slate-700 text-teal-700 dark:text-teal-400 shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
                        >
                            In
                        </button>
                        <button 
                            onClick={() => setFilter('OUT')}
                            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${filter === 'OUT' ? 'bg-white dark:bg-slate-700 text-red-600 dark:text-red-400 shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
                        >
                            Out
                        </button>
                    </div>
                    <button 
                        onClick={handleDownloadStatement}
                        className="p-2 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                        title="Download Statement"
                    >
                        <Download size={16} />
                    </button>
                </div>
            )}

            {limit && (
            <button onClick={() => onTransactionClick && onTransactionClick({ type: 'VIEW_ALL' } as any)} className="text-sm text-indigo-600 dark:text-indigo-400 font-medium hover:text-indigo-700">View All</button>
            )}
        </div>

        {/* Search Bar (Only on full history view or if list is long) */}
        {!limit && (
            <div className="relative">
                <Search className="absolute left-3 top-2.5 text-slate-400" size={16} />
                <input 
                    type="text"
                    placeholder="Search by name, reference or amount..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-slate-900 dark:text-white"
                />
            </div>
        )}
      </div>

      <div className="divide-y divide-slate-50 dark:divide-slate-800 overflow-y-auto flex-1">
        {displayTransactions.map((txn) => (
          <div 
            key={txn.id} 
            onClick={() => onTransactionClick && onTransactionClick(txn)}
            className={`flex items-center justify-between px-6 py-4 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors ${onTransactionClick ? 'cursor-pointer group' : ''}`}
          >
            <div className="flex items-center gap-4">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center bg-slate-100 dark:bg-slate-800 group-hover:bg-white dark:group-hover:bg-slate-700 group-hover:shadow-sm transition-all border border-transparent group-hover:border-slate-100 dark:group-hover:border-slate-600`}>
                {getIcon(txn.type)}
              </div>
              <div>
                <p className="text-sm font-medium text-slate-900 dark:text-white line-clamp-1">{txn.description}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{new Date(txn.date).toLocaleDateString()} • {new Date(txn.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
              </div>
            </div>
            <div className="text-right whitespace-nowrap pl-2">
              <p className={`text-sm font-bold ${txn.type === 'FUNDING' || txn.type === 'REMITTANCE' ? 'text-teal-600 dark:text-teal-400' : 'text-slate-900 dark:text-white'}`}>
                {txn.type === 'FUNDING' || txn.type === 'REMITTANCE' ? '+' : '-'}₦{txn.amount.toLocaleString()}
              </p>
              <p className={`text-xs font-medium ${
                txn.status === 'SUCCESS' ? 'text-green-600 dark:text-green-400' : 
                txn.status === 'FAILED' ? 'text-red-500 dark:text-red-400' : 'text-yellow-600 dark:text-yellow-400'
              }`}>
                {txn.status}
              </p>
            </div>
          </div>
        ))}
        {displayTransactions.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12 text-slate-400 dark:text-slate-500">
            <Filter size={32} className="mb-2 opacity-50" />
            <p className="text-sm">No transactions found</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TransactionList;