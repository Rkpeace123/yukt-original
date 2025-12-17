import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BrainCircuit, Activity, Network, ChevronRight, BarChart3, ShieldCheck, Zap, Database } from 'lucide-react';

export const LandingPage: React.FC = () => {

  const Logo = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="40" height="40" rx="12" fill="url(#grad-logo-lp)"/>
      <path d="M12 13L20 21L28 13" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M20 21V29" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="12" cy="13" r="2" fill="white" fillOpacity="0.8"/>
      <circle cx="28" cy="13" r="2" fill="white" fillOpacity="0.8"/>
      <circle cx="20" cy="29" r="2" fill="white" fillOpacity="0.8"/>
      <defs>
        <linearGradient id="grad-logo-lp" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#EA580C"/>
          <stop offset="1" stopColor="#C2410C"/>
        </linearGradient>
      </defs>
    </svg>
  );

  return (
    <div className="min-h-screen bg-slate-900 text-white font-sans selection:bg-orange-500 selection:text-white">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
             <Logo className="w-10 h-10 shadow-lg shadow-orange-500/20" />
            <span className="font-bold text-xl tracking-wide">YUKT</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#problem" className="hover:text-white transition-colors">The Problem</a>
            <a href="#solution" className="hover:text-white transition-colors">Platform</a>
            <a href="#how-it-works" className="hover:text-white transition-colors">How it Works</a>
          </div>
          <div className="flex items-center gap-4">
             <Link to="/login" className="hidden md:block text-slate-300 font-medium hover:text-white transition-colors">Login</Link>
             <Link to="/login" className="bg-orange-600 hover:bg-orange-500 text-white px-5 py-2.5 rounded-lg font-bold text-sm transition-all shadow-lg shadow-orange-900/20 flex items-center gap-2">
                Live Demo <ArrowRight size={16} />
             </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 overflow-hidden">
        {/* Abstract Background */}
        <div className="absolute inset-0 z-0 pointer-events-none">
            <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-orange-600/10 rounded-full blur-[120px]"></div>
            <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px]"></div>
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/50 border border-slate-700 text-orange-400 text-xs font-bold uppercase tracking-wider mb-6 hover:bg-slate-800 transition-colors cursor-default">
                <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></span>
                Now Live for Enterprise
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight mb-6">
                The Intelligence Layer for <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-orange-500 to-red-500">Industrial Logistics</span>
            </h1>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
                YUKT predicts delays, optimizes port-to-plant flows, and cuts millions in avoidable demurrage costs for bulk industries.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/login" className="w-full sm:w-auto px-8 py-4 bg-white text-slate-900 rounded-xl font-bold text-lg hover:bg-orange-50 transition-all flex items-center justify-center gap-2 shadow-xl shadow-white/5">
                    View Live Demo
                </Link>
                <button className="w-full sm:w-auto px-8 py-4 bg-slate-800/50 text-white border border-slate-700 rounded-xl font-bold text-lg hover:bg-slate-800 transition-all flex items-center justify-center gap-2">
                    Talk to Sales
                </button>
            </div>
            
            {/* Hero Visual */}
            <div className="mt-16 mx-auto max-w-5xl rounded-2xl border border-slate-800 bg-slate-900/50 shadow-2xl overflow-hidden relative group backdrop-blur-sm">
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent z-20"></div>
                {/* Simulated Dashboard UI */}
                <div className="p-4 border-b border-slate-800 bg-slate-900 flex items-center gap-4">
                    <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-slate-700"></div>
                        <div className="w-3 h-3 rounded-full bg-slate-700"></div>
                        <div className="w-3 h-3 rounded-full bg-slate-700"></div>
                    </div>
                    <div className="h-2 w-32 bg-slate-800 rounded-full"></div>
                </div>
                <div className="grid grid-cols-12 gap-1 p-1 h-[400px] bg-slate-950/80">
                    <div className="col-span-2 bg-slate-900/50 border-r border-slate-800"></div>
                    <div className="col-span-10 p-8 flex flex-col items-center justify-center">
                        <div className="w-full h-full border border-dashed border-slate-800 rounded-xl flex items-center justify-center relative">
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="text-center">
                                    <div className="w-20 h-20 bg-orange-500/10 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse border border-orange-500/20">
                                        <Activity className="text-orange-500" size={40} />
                                    </div>
                                    <p className="text-slate-500 font-mono text-sm tracking-wide">Initializing YUKT Cortex Engine...</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </header>

      {/* Problem Section */}
      <section id="problem" className="py-24 bg-slate-950 relative border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-16 items-center">
                <div>
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">The Hidden Cost of <br />Logistics Uncertainty</h2>
                    <ul className="space-y-6">
                        <li className="flex items-start gap-4">
                            <div className="mt-1 p-2 bg-rose-500/10 rounded-lg text-rose-500">
                                <BarChart3 size={20} />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg text-white">Reactive Planning</h3>
                                <p className="text-slate-400 leading-relaxed">Logistics teams rely on stale Excel data and experience, leading to sub-optimal decisions.</p>
                            </div>
                        </li>
                         <li className="flex items-start gap-4">
                            <div className="mt-1 p-2 bg-rose-500/10 rounded-lg text-rose-500">
                                <ShieldCheck size={20} />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg text-white">Unpredictable Demurrage</h3>
                                <p className="text-slate-400 leading-relaxed">Port congestion and weather delays are invisible until it's too late, costing millions in penalties.</p>
                            </div>
                        </li>
                        <li className="flex items-start gap-4">
                            <div className="mt-1 p-2 bg-orange-500/10 rounded-lg text-orange-500">
                                <Network size={20} />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg text-white">Siloed Operations</h3>
                                <p className="text-slate-400 leading-relaxed">Vessel chartering, port ops, and plant logistics operate in disconnect, causing flow bottlenecks.</p>
                            </div>
                        </li>
                    </ul>
                </div>
                <div className="relative">
                    <div className="absolute -inset-4 bg-gradient-to-r from-orange-500/20 to-rose-500/20 rounded-3xl blur-2xl opacity-50"></div>
                    <div className="relative bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl">
                        <div className="space-y-4 font-mono text-sm text-slate-400">
                            <div className="flex justify-between p-3 bg-slate-800/50 rounded border border-slate-700">
                                <span>Demurrage_Cost_Q3.xlsx</span>
                                <span className="text-rose-400 font-bold">$2.4M ALERT</span>
                            </div>
                             <div className="flex justify-between p-3 bg-slate-800/50 rounded border border-slate-700">
                                <span>Port_Congestion_Log.csv</span>
                                <span className="text-orange-400 font-bold">Unknown Delay</span>
                            </div>
                             <div className="flex justify-between p-3 bg-slate-800/50 rounded border border-slate-700">
                                <span>Plant_Stockout_Risk.pdf</span>
                                <span className="text-rose-400 font-bold">CRITICAL</span>
                            </div>
                        </div>
                        <div className="mt-6 pt-6 border-t border-slate-800 text-center">
                            <p className="text-white font-bold tracking-wide">The Old Way: Blind & Costly</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* Solution Section */}
      <section id="solution" className="py-24 bg-slate-900 relative">
        <div className="max-w-7xl mx-auto px-6 text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Meet YUKT Cortex™</h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
                An end-to-end intelligence platform that unifies your supply chain data to predict, optimize, and simulate flow.
            </p>
        </div>

        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">
            <div className="bg-slate-800/50 border border-slate-700 p-8 rounded-2xl hover:bg-slate-800 transition-all group hover:-translate-y-1 duration-300">
                <div className="w-12 h-12 bg-blue-500/10 border border-blue-500/30 text-blue-400 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <BrainCircuit size={24} />
                </div>
                <h3 className="text-xl font-bold mb-3">Predictive AI</h3>
                <p className="text-slate-400 leading-relaxed">Forecast port congestion and vessel delays days in advance using historical data and live satellite feeds.</p>
            </div>
            <div className="bg-slate-800/50 border border-slate-700 p-8 rounded-2xl hover:bg-slate-800 transition-all group hover:-translate-y-1 duration-300">
                <div className="w-12 h-12 bg-orange-500/10 border border-orange-500/30 text-orange-400 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Zap size={24} />
                </div>
                <h3 className="text-xl font-bold mb-3">Cost Optimization</h3>
                <p className="text-slate-400 leading-relaxed">Our heuristic engine calculates the cheapest path for every ton of cargo, balancing rail, handling, and demurrage costs.</p>
            </div>
            <div className="bg-slate-800/50 border border-slate-700 p-8 rounded-2xl hover:bg-slate-800 transition-all group hover:-translate-y-1 duration-300">
                <div className="w-12 h-12 bg-purple-500/10 border border-purple-500/30 text-purple-400 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Network size={24} />
                </div>
                <h3 className="text-xl font-bold mb-3">Digital Twin</h3>
                <p className="text-slate-400 leading-relaxed">Simulate "what-if" scenarios. Adjust demand or congestion levels to see the financial impact instantly.</p>
            </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 bg-slate-950 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-3xl font-bold text-center mb-16">From Chaos to Control</h2>
            <div className="relative">
                {/* Connector Line */}
                <div className="hidden md:block absolute top-12 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500/20 via-orange-500/20 to-purple-500/20"></div>
                
                <div className="grid md:grid-cols-4 gap-8">
                    <div className="relative text-center group">
                        <div className="w-24 h-24 mx-auto bg-slate-950 border-2 border-blue-500/50 rounded-full flex items-center justify-center relative z-10 mb-6 group-hover:border-blue-400 transition-colors shadow-[0_0_20px_rgba(59,130,246,0.2)]">
                            <Database size={32} className="text-blue-500" />
                        </div>
                        <h4 className="font-bold text-lg mb-2">1. Ingest</h4>
                        <p className="text-sm text-slate-400">Connect ERPs, vessel manifests, and live port data streams.</p>
                    </div>
                    <div className="relative text-center group">
                        <div className="w-24 h-24 mx-auto bg-slate-950 border-2 border-orange-500/50 rounded-full flex items-center justify-center relative z-10 mb-6 group-hover:border-orange-400 transition-colors shadow-[0_0_20px_rgba(249,115,22,0.2)]">
                            <BrainCircuit size={32} className="text-orange-500" />
                        </div>
                        <h4 className="font-bold text-lg mb-2">2. Predict</h4>
                        <p className="text-sm text-slate-400">AI models forecast delays and identify risks before they happen.</p>
                    </div>
                    <div className="relative text-center group">
                        <div className="w-24 h-24 mx-auto bg-slate-950 border-2 border-amber-500/50 rounded-full flex items-center justify-center relative z-10 mb-6 group-hover:border-amber-400 transition-colors shadow-[0_0_20px_rgba(245,158,11,0.2)]">
                            <Zap size={32} className="text-amber-500" />
                        </div>
                        <h4 className="font-bold text-lg mb-2">3. Optimize</h4>
                        <p className="text-sm text-slate-400">Engine runs 1000s of permutations to find the lowest landed cost.</p>
                    </div>
                    <div className="relative text-center group">
                        <div className="w-24 h-24 mx-auto bg-slate-950 border-2 border-purple-500/50 rounded-full flex items-center justify-center relative z-10 mb-6 group-hover:border-purple-400 transition-colors shadow-[0_0_20px_rgba(168,85,247,0.2)]">
                            <BarChart3 size={32} className="text-purple-500" />
                        </div>
                        <h4 className="font-bold text-lg mb-2">4. Execute</h4>
                        <p className="text-sm text-slate-400">Planners receive a clear, actionable dispatch plan.</p>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* CTA Footer */}
      <footer className="py-20 bg-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-orange-900/10"></div>
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
            <h2 className="text-4xl font-bold mb-6">Ready to optimize your flow?</h2>
            <p className="text-slate-400 mb-10 text-lg">
                Join the leading industrial players using YUKT to secure their supply chain.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link to="/login" className="px-8 py-4 bg-orange-600 hover:bg-orange-500 text-white rounded-xl font-bold text-lg transition-all shadow-xl shadow-orange-900/30 w-full sm:w-auto">
                    Start Dashboard Trial
                </Link>
                <button className="px-8 py-4 bg-slate-800 text-white border border-slate-700 hover:bg-slate-700 rounded-xl font-bold text-lg transition-all w-full sm:w-auto">
                    Contact Sales
                </button>
            </div>
            <div className="mt-16 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center text-slate-500 text-sm">
                <p>&copy; 2024 YUKT Inc. All rights reserved.</p>
                <div className="flex gap-6 mt-4 md:mt-0">
                    <a href="#" className="hover:text-white">Privacy</a>
                    <a href="#" className="hover:text-white">Terms</a>
                    <a href="#" className="hover:text-white">Security</a>
                </div>
            </div>
        </div>
      </footer>
    </div>
  );
};