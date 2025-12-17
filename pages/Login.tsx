import React from 'react';
import { User } from '../types';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

interface LoginProps {
  onLogin: (user: User) => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const handleDemoLogin = () => {
    onLogin({
      id: 'u1',
      name: 'Aditya Kumar',
      email: 'aditya@yukt.logistics',
      role: 'planner',
      avatarUrl: ''
    });
  };

  const Logo = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="40" height="40" rx="12" fill="url(#grad-logo-login)"/>
      <path d="M12 13L20 21L28 13" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M20 21V29" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="12" cy="13" r="2" fill="white" fillOpacity="0.8"/>
      <circle cx="28" cy="13" r="2" fill="white" fillOpacity="0.8"/>
      <circle cx="20" cy="29" r="2" fill="white" fillOpacity="0.8"/>
      <defs>
        <linearGradient id="grad-logo-login" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#EA580C"/>
          <stop offset="1" stopColor="#C2410C"/>
        </linearGradient>
      </defs>
    </svg>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex">
        {/* Left Side: Brand Visual */}
        <div className="hidden lg:flex w-1/2 bg-slate-900 relative overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-br from-orange-900/40 to-slate-900 z-10"></div>
             {/* Abstract Network Background */}
             <div className="absolute inset-0 z-0 opacity-20" style={{ 
                 backgroundImage: 'radial-gradient(circle at 20% 50%, #f97316 0%, transparent 20%), radial-gradient(circle at 80% 20%, #3b82f6 0%, transparent 20%)',
                 backgroundSize: '100% 100%'
             }}></div>

             <div className="relative z-20 flex flex-col justify-between p-16 h-full text-white">
                <div>
                     <Logo className="w-14 h-14 mb-8 shadow-xl shadow-orange-900/50" />
                    <h1 className="text-5xl font-bold leading-tight mb-6">
                        Logistics Intelligence for the Modern Era.
                    </h1>
                    <p className="text-xl text-slate-300 max-w-md leading-relaxed">
                        Optimize your bulk commodity supply chain with YUKT's AI-driven port-to-plant dispatch engine.
                    </p>
                </div>

                <div className="space-y-4">
                    <div className="flex items-center gap-3">
                        <CheckCircle2 className="text-orange-500" />
                        <span className="text-slate-300 font-medium">Reduce demurrage by up to 20%</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <CheckCircle2 className="text-orange-500" />
                        <span className="text-slate-300 font-medium">Real-time port congestion monitoring</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <CheckCircle2 className="text-orange-500" />
                        <span className="text-slate-300 font-medium">Heuristic route optimization</span>
                    </div>
                </div>
             </div>
        </div>

        {/* Right Side: Login Form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
            <div className="max-w-md w-full bg-white rounded-3xl shadow-xl border border-slate-100 p-10">
                <div className="text-center mb-10">
                    <h2 className="text-3xl font-bold text-slate-900">Welcome Back</h2>
                    <p className="text-slate-500 mt-2">Sign in to access your planner dashboard</p>
                </div>

                <div className="space-y-6">
                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Work Email</label>
                        <input 
                            type="email" 
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all text-slate-900"
                            placeholder="name@company.com"
                        />
                    </div>
                    <div>
                         <div className="flex justify-between items-center mb-2">
                            <label className="block text-sm font-semibold text-slate-700">Password</label>
                            <a href="#" className="text-xs font-semibold text-orange-600 hover:text-orange-700">Forgot password?</a>
                        </div>
                        <input 
                            type="password" 
                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all"
                            placeholder="••••••••"
                        />
                    </div>

                    <button className="w-full bg-slate-900 text-white py-3.5 rounded-xl font-bold hover:bg-slate-800 transition-all transform active:scale-[0.98] shadow-lg shadow-slate-900/20">
                        Sign In
                    </button>

                    <div className="relative py-4">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-slate-200"></div>
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-white px-2 text-slate-400 tracking-wider font-semibold">Investor Demo Access</span>
                        </div>
                    </div>

                    <button 
                        onClick={handleDemoLogin}
                        className="w-full group bg-orange-50 text-orange-800 border-2 border-orange-100 py-3.5 rounded-xl font-bold hover:bg-orange-100 hover:border-orange-200 transition-all flex items-center justify-center gap-2"
                    >
                        Launch Demo Environment
                        <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                    </button>
                </div>
            </div>
        </div>
    </div>
  );
};