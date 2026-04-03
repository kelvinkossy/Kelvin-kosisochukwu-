import React from 'react';
import { User, Transaction } from '../types';
import { CheckCircle2, XCircle, Search, Download } from 'lucide-react';

interface AdminPanelProps {
    users: User[];
    transactions: Transaction[];
}

const AdminPanel: React.FC<AdminPanelProps> = ({ users, transactions }) => {
    return (
        <div className="space-y-8">
            <h2 className="text-2xl font-bold text-slate-800">Admin Dashboard</h2>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                    <p className="text-slate-500 text-sm font-medium">Total Users</p>
                    <h3 className="text-3xl font-bold text-slate-900 mt-2">12,450</h3>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                    <p className="text-slate-500 text-sm font-medium">Total Transaction Volume</p>
                    <h3 className="text-3xl font-bold text-slate-900 mt-2">₦45.2M</h3>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                    <p className="text-slate-500 text-sm font-medium">Pending KYC</p>
                    <h3 className="text-3xl font-bold text-orange-600 mt-2">45</h3>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* KYC Approvals */}
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                    <div className="p-4 border-b border-slate-100 flex justify-between items-center">
                        <h3 className="font-bold text-slate-800">Recent KYC Requests</h3>
                        <button className="text-sm text-green-600 font-medium">View All</button>
                    </div>
                    <div className="divide-y divide-slate-50">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="p-4 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center font-bold text-slate-600">
                                        JD
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-slate-900">John Doe {i}</p>
                                        <p className="text-xs text-slate-500">BVN Verification • Port Harcourt</p>
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <button className="p-1.5 text-green-600 bg-green-50 rounded-lg hover:bg-green-100">
                                        <CheckCircle2 size={18} />
                                    </button>
                                    <button className="p-1.5 text-red-600 bg-red-50 rounded-lg hover:bg-red-100">
                                        <XCircle size={18} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                 {/* Recent Transactions */}
                 <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                    <div className="p-4 border-b border-slate-100 flex justify-between items-center">
                        <h3 className="font-bold text-slate-800">Recent Transactions</h3>
                        <button className="text-sm text-green-600 font-medium flex items-center gap-1">
                             <Download size={14} /> Report
                        </button>
                    </div>
                    <div className="divide-y divide-slate-50">
                        {transactions.slice(0, 5).map(txn => (
                            <div key={txn.id} className="p-4 flex justify-between items-center">
                                <div>
                                    <p className="text-sm font-medium text-slate-900">{txn.description}</p>
                                    <p className="text-xs text-slate-500">{new Date(txn.date).toLocaleDateString()}</p>
                                </div>
                                <span className={`text-sm font-bold ${txn.type === 'FUNDING' || txn.type === 'REMITTANCE' ? 'text-green-600' : 'text-slate-900'}`}>
                                    {txn.type === 'FUNDING' || txn.type === 'REMITTANCE' ? '+' : '-'}₦{txn.amount.toLocaleString()}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminPanel;
