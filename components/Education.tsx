import React, { useState } from 'react';
import { GraduationCap, BookOpen, School, CheckCircle, Loader2 } from 'lucide-react';

const Education: React.FC = () => {
    const [service, setService] = useState<'JAMB' | 'WAEC' | 'TUITION'>('JAMB');
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setTimeout(() => setLoading(false), 2000);
    }

    return (
        <div className="max-w-2xl mx-auto space-y-8">
             <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600 dark:text-blue-400">
                    <GraduationCap size={32} />
                </div>
                <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Education Payments</h2>
                <p className="text-slate-500 dark:text-slate-400">Exam PINs and School Fees made easy.</p>
            </div>

            <div className="grid grid-cols-3 gap-4">
                {[
                    { id: 'JAMB', label: 'JAMB PIN', icon: BookOpen },
                    { id: 'WAEC', label: 'WAEC PIN', icon: CheckCircle },
                    { id: 'TUITION', label: 'School Fees', icon: School }
                ].map(item => {
                    const Icon = item.icon;
                    return (
                        <button
                            key={item.id}
                            onClick={() => setService(item.id as any)}
                            className={`p-4 rounded-2xl border flex flex-col items-center gap-2 transition-all ${service === item.id ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-500' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700'}`}
                        >
                            <Icon className={service === item.id ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400'} />
                            <span className={`text-sm font-bold ${service === item.id ? 'text-blue-900 dark:text-blue-200' : 'text-slate-600 dark:text-slate-400'}`}>{item.label}</span>
                        </button>
                    )
                })}
            </div>

            <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-900 p-6 md:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
                <h3 className="font-bold text-lg text-slate-800 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-2">
                    Purchase {service === 'TUITION' ? 'School Fees' : service}
                </h3>
                
                {service === 'TUITION' && (
                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Select Institution</label>
                        <select className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-slate-900 dark:text-white">
                            <option>University of Lagos (UNILAG)</option>
                            <option>University of Port Harcourt (UNIPORT)</option>
                            <option>Rivers State University (RSU)</option>
                            <option>Covenant University</option>
                        </select>
                    </div>
                )}

                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                        {service === 'TUITION' ? 'Matric Number' : 'Candidate Profile Code / Phone'}
                    </label>
                    <input type="text" className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-slate-900 dark:text-white" placeholder="Enter ID..." required />
                </div>

                <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl flex justify-between items-center">
                    <span className="text-sm text-slate-600 dark:text-slate-300">Total Cost</span>
                    <span className="text-xl font-bold text-slate-900 dark:text-white">
                        {service === 'JAMB' ? '₦4,700' : service === 'WAEC' ? '₦3,500' : '₦0.00'}
                    </span>
                </div>

                <button 
                    disabled={loading}
                    className="w-full py-3.5 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                >
                    {loading ? <Loader2 className="animate-spin" /> : 'Pay Securely'}
                </button>
            </form>
        </div>
    );
};

export default Education;