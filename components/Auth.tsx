import React, { useState } from 'react';
import { Mail, Lock, User, Phone, ArrowRight, Loader2, ShieldCheck } from 'lucide-react';

interface AuthProps {
  onLogin: () => void;
}

const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [kycType, setKycType] = useState('BVN');
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate network request
    setTimeout(() => {
        setLoading(false);
        onLogin();
    }, 1500);
  };

  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Left Panel - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-slate-900 relative overflow-hidden items-center justify-center p-12">
        <div className="absolute inset-0 bg-gradient-to-br from-green-800/90 to-teal-800/90 z-10"></div>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-40"></div>
        
        <div className="relative z-20 text-white max-w-lg">
            <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mb-8 border border-white/20">
                <span className="font-bold text-3xl">K</span>
            </div>
            <h1 className="text-5xl font-bold mb-6 leading-tight">Send money to Nigeria instantly.</h1>
            <p className="text-xl text-green-100 mb-8 font-light">
                The most trusted wallet for Port Harcourt and Diaspora. Seamless remittances, bill payments, and transfers.
            </p>
            <div className="flex items-center gap-4 text-sm font-medium text-green-200">
                <div className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-full backdrop-blur-sm">
                    <ShieldCheck size={16} /> Licensed by CBN
                </div>
                <p>Secured by Paystack</p>
            </div>
        </div>
      </div>

      {/* Right Panel - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 lg:p-24 overflow-y-auto">
        <div className="w-full max-w-md space-y-8 my-auto">
            <div className="text-center lg:text-left">
                <h2 className="text-3xl font-bold text-slate-900">{isLogin ? 'Welcome back' : 'Create Wallet'}</h2>
                <p className="mt-2 text-slate-500">
                    {isLogin ? 'Enter your details to access your funds.' : 'Join thousands of users in Port Harcourt.'}
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                {!isLogin && (
                    <div className="space-y-4">
                        <div className="relative">
                            <label className="text-sm font-medium text-slate-700 mb-1 block">Full Name (As per Bank)</label>
                            <div className="relative">
                                <input type="text" className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:outline-none transition-all" placeholder="John Doe" required />
                                <User className="absolute left-3 top-3.5 text-slate-400" size={20} />
                            </div>
                        </div>
                        <div className="relative">
                            <label className="text-sm font-medium text-slate-700 mb-1 block">Phone Number</label>
                            <div className="relative">
                                <input type="tel" className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:outline-none transition-all" placeholder="08012345678" required />
                                <Phone className="absolute left-3 top-3.5 text-slate-400" size={20} />
                            </div>
                        </div>
                        
                        {/* KYC Section */}
                        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                            <label className="text-xs font-bold text-slate-500 uppercase mb-2 block">Identity Verification (KYC)</label>
                            <div className="flex gap-4 mb-3">
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input type="radio" name="kyc" checked={kycType === 'BVN'} onChange={() => setKycType('BVN')} className="text-green-600 focus:ring-green-500" />
                                    <span className="text-sm font-medium text-slate-700">BVN</span>
                                </label>
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input type="radio" name="kyc" checked={kycType === 'NIN'} onChange={() => setKycType('NIN')} className="text-green-600 focus:ring-green-500" />
                                    <span className="text-sm font-medium text-slate-700">NIN</span>
                                </label>
                            </div>
                            <input 
                                type="text" 
                                className="w-full px-4 py-2 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none transition-all text-sm" 
                                placeholder={`Enter your 11-digit ${kycType}`} 
                                maxLength={11}
                                required 
                            />
                            <p className="text-[10px] text-slate-400 mt-2">Your ID is encrypted and verified securely via Paystack.</p>
                        </div>
                    </div>
                )}

                <div>
                    <label className="text-sm font-medium text-slate-700 mb-1 block">Email Address</label>
                    <div className="relative">
                        <input 
                            type="email" 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:outline-none transition-all" 
                            placeholder="john@example.com" 
                            required 
                        />
                        <Mail className="absolute left-3 top-3.5 text-slate-400" size={20} />
                    </div>
                </div>

                <div>
                    <label className="text-sm font-medium text-slate-700 mb-1 block">Password</label>
                    <div className="relative">
                        <input 
                            type="password" 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:outline-none transition-all" 
                            placeholder="••••••••" 
                            required 
                        />
                        <Lock className="absolute left-3 top-3.5 text-slate-400" size={20} />
                    </div>
                    {isLogin && (
                        <div className="flex justify-end mt-2">
                            <button type="button" className="text-sm font-medium text-green-600 hover:text-green-700">Forgot password?</button>
                        </div>
                    )}
                </div>

                <button 
                    type="submit" 
                    disabled={loading}
                    className="w-full py-4 bg-green-600 text-white font-bold rounded-xl hover:bg-green-700 shadow-lg shadow-green-200 flex items-center justify-center gap-2 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                >
                    {loading ? (
                        <Loader2 className="animate-spin" />
                    ) : (
                        <>
                            {isLogin ? 'Sign In' : 'Create Wallet'}
                            <ArrowRight size={20} />
                        </>
                    )}
                </button>
            </form>

            <div className="text-center">
                <p className="text-slate-500">
                    {isLogin ? "Don't have a wallet? " : "Already have a wallet? "}
                    <button 
                        onClick={() => setIsLogin(!isLogin)}
                        className="font-bold text-green-600 hover:text-green-700"
                    >
                        {isLogin ? 'Sign Up' : 'Sign In'}
                    </button>
                </p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
