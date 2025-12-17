import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, ArrowRight, Anchor, Factory, BarChart3, AlertTriangle, Zap, CheckCircle2, ChevronRight, Menu, X, Globe, Box } from 'lucide-react';

export const LandingPage: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  const Logo = () => (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 5L33 12.5V27.5L20 35L7 27.5V12.5L20 5Z" fill="#EA580C" />
      <path d="M20 20L33 12.5" stroke="white" strokeWidth="2" strokeLinecap="round"/>
      <path d="M20 20L7 12.5" stroke="white" strokeWidth="2" strokeLinecap="round"/>
      <path d="M20 20V35" stroke="white" strokeWidth="2" strokeLinecap="round"/>
      <circle cx="20" cy="20" r="3" fill="white"/>
    </svg>
  );

  return (
    <div className="min-h-screen bg-white font-sans text-slate-800 overflow-x-hidden flex flex-col">
      
      {/* --- HERO SECTION --- */}
      <div className="relative bg-[#BEE3F8] pb-24 lg:pb-48 overflow-hidden">
        
        {/* Background Image (Abstract Map) */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
            <svg className="w-full h-full" viewBox="0 0 1440 800" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M-100 600 C 200 600, 400 300, 700 400 S 1200 200, 1600 300" stroke="#0ea5e9" strokeWidth="2" strokeDasharray="10 10" fill="none"/>
                <path d="M-100 400 C 100 400, 300 700, 600 600 S 1100 500, 1500 600" stroke="#f97316" strokeWidth="2" strokeDasharray="10 10" fill="none"/>
                <circle cx="700" cy="400" r="4" fill="#0ea5e9" />
                <circle cx="600" cy="600" r="4" fill="#f97316" />
                <circle cx="1200" cy="250" r="4" fill="#0ea5e9" />
                {/* World Map Dots Pattern */}
                <pattern id="dots" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                    <circle cx="2" cy="2" r="1" fill="#1e293b" fillOpacity="0.2"/>
                </pattern>
                <rect width="100%" height="100%" fill="url(#dots)" />
            </svg>
             <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-white/40 rounded-full blur-3xl"></div>
             <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl"></div>
        </div>

        {/* Navbar */}
        <nav className="relative z-50 w-full px-6 py-6 max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Logo />
            <div className="text-2xl font-bold tracking-tight text-slate-900">YUKT</div>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-700">
              <button onClick={() => scrollToSection('problem')} className="hover:text-slate-900 transition-colors">The Problem</button>
              <button onClick={() => scrollToSection('solution')} className="hover:text-slate-900 transition-colors">Our Solution</button>
              <button onClick={() => scrollToSection('impact')} className="hover:text-slate-900 transition-colors">Impact</button>
          </div>

          <div className="hidden md:flex items-center gap-4">
             <Link to="/login" className="px-6 py-2.5 border-2 border-slate-900 rounded-full font-bold hover:bg-slate-900 hover:text-white transition-all text-sm">
                Login
             </Link>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-slate-900" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </nav>

        {/* Mobile Nav Menu */}
        {mobileMenuOpen && (
             <div className="absolute top-20 left-0 right-0 bg-white shadow-xl z-40 p-6 flex flex-col gap-4 md:hidden border-b border-slate-200">
                  <button onClick={() => scrollToSection('problem')} className="text-left font-semibold text-slate-700 py-2">The Problem</button>
                  <button onClick={() => scrollToSection('solution')} className="text-left font-semibold text-slate-700 py-2">Our Solution</button>
                  <button onClick={() => scrollToSection('impact')} className="text-left font-semibold text-slate-700 py-2">Impact</button>
                  <Link to="/login" className="text-center bg-slate-900 text-white py-3 rounded-xl font-bold mt-2">Login</Link>
             </div>
        )}

        {/* Hero Content */}
        <div className="relative z-20 max-w-7xl mx-auto px-6 pt-8 lg:pt-20 grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Left: Copy */}
            <div className="lg:col-span-7 relative z-20 text-center lg:text-left">
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-[1.1] text-slate-900 mb-6 tracking-tight">
                    Your Logistics <br className="hidden md:block"/>
                    Intelligence Partner
                </h1>
                <p className="text-slate-700 text-lg md:text-xl mb-10 max-w-lg mx-auto lg:mx-0 leading-relaxed font-medium">
                    Optimizing bulk commodity supply chains from port to plant. We replace guesswork with AI-driven precision to eliminate demurrage.
                </p>

                {/* Trust Badges */}
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 opacity-70 grayscale transition-all hover:grayscale-0">
                    <div className="flex items-center gap-2 font-bold text-slate-600"><Globe size={20}/> Global Reach</div>
                    <div className="h-4 w-px bg-slate-400"></div>
                    <div className="flex items-center gap-2 font-bold text-slate-600"><Box size={20}/> Bulk Cargo</div>
                    <div className="h-4 w-px bg-slate-400"></div>
                    <div className="flex items-center gap-2 font-bold text-slate-600"><Zap size={20}/> Real-time AI</div>
                </div>
            </div>

            {/* Right: Widget Card */}
            <div className="lg:col-span-5 relative z-30 w-full">
                <div className="bg-white rounded-[32px] p-6 md:p-8 shadow-2xl shadow-blue-900/10 max-w-md mx-auto lg:ml-auto border border-white/50 backdrop-blur-sm">
                    {/* Widget Tabs */}
                    <div className="flex border-b border-slate-100 mb-6">
                        <button className="pb-3 border-b-[3px] border-orange-500 font-bold text-slate-900 px-2 mr-6 text-sm flex items-center gap-2">
                            <Zap size={16} className="text-orange-500"/> Plan Dispatch
                        </button>
                        <button className="pb-3 border-b-[3px] border-transparent text-slate-400 font-medium px-2 text-sm hover:text-slate-600 transition-colors">
                            Track Voyage
                        </button>
                    </div>

                    <div className="space-y-4">
                        {/* Origin Input */}
                        <div className="space-y-1.5">
                             <label className="text-xs font-bold text-slate-500 uppercase tracking-wide ml-1">From (Origin Port)</label>
                             <div className="relative group">
                                <Anchor className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-orange-500 transition-colors" size={20} />
                                <input 
                                    type="text" 
                                    placeholder="e.g. Richards Bay, SA" 
                                    className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-slate-200 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none transition-all placeholder:text-slate-300 text-slate-900 font-medium bg-slate-50 focus:bg-white"
                                />
                            </div>
                        </div>

                        {/* Destination Input */}
                         <div className="space-y-1.5">
                             <label className="text-xs font-bold text-slate-500 uppercase tracking-wide ml-1">To (Destination Plant)</label>
                             <div className="relative group">
                                <Factory className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-orange-500 transition-colors" size={20} />
                                <input 
                                    type="text" 
                                    placeholder="e.g. Angul Steel Plant" 
                                    className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-slate-200 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none transition-all placeholder:text-slate-300 text-slate-900 font-medium bg-slate-50 focus:bg-white"
                                />
                            </div>
                        </div>

                        {/* Date / Time */}
                        <div className="space-y-1.5 pb-2">
                             <label className="text-xs font-bold text-slate-500 uppercase tracking-wide ml-1">Commodity Type</label>
                             <select className="w-full px-4 py-3.5 rounded-xl border border-slate-200 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none transition-all text-slate-700 font-medium bg-slate-50 focus:bg-white appearance-none cursor-pointer">
                                 <option>Coking Coal</option>
                                 <option>Iron Ore Fines</option>
                                 <option>Limestone</option>
                             </select>
                        </div>
                    </div>

                    <Link to="/login" className="flex items-center justify-center w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-orange-500/20 transition-all text-lg gap-2 mt-2">
                        Optimise Supply Chain <ArrowRight size={20} />
                    </Link>
                    
                    <div className="mt-6 text-center">
                         <p className="text-xs text-slate-400">
                             AI-powered analysis of <span className="font-bold text-slate-600">20,000+</span> potential routes.
                         </p>
                    </div>
                </div>
            </div>
        </div>

        {/* Abstract Cityscape Bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-24 md:h-48 z-10 pointer-events-none flex items-end opacity-50 px-4 md:px-0 overflow-hidden space-x-1">
           <div className="w-8 md:w-16 h-12 md:h-24 bg-[#90CDF4] rounded-t-lg transform translate-y-4"></div>
           <div className="w-6 md:w-12 h-20 md:h-40 bg-[#76BEEB] rounded-t-lg"></div>
           <div className="w-12 md:w-24 h-8 md:h-16 bg-[#A3D9F8] rounded-t-lg transform translate-y-2"></div>
           <div className="w-14 md:w-28 h-28 md:h-56 bg-[#63B3ED] rounded-t-lg -ml-2 md:-ml-4 z-10"></div>
           
           <div className="flex-1"></div>
           
           <div className="w-16 md:w-32 h-16 md:h-32 bg-[#63B3ED] rounded-t-lg z-10"></div>
           <div className="w-8 md:w-16 h-10 md:h-20 bg-[#76BEEB] rounded-t-lg"></div>
        </div>
      </div>

      {/* --- PROBLEM SECTION --- */}
      <section id="problem" className="py-20 md:py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
                <span className="text-orange-600 font-bold uppercase tracking-widest text-sm">The Challenge</span>
                <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-2 mb-4">Why Logistics is Bleeding Money</h2>
                <p className="text-slate-500 text-lg">Managing bulk commodities involves high stakes. A single delayed vessel can cost millions in demurrage and plant shutdowns.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                <div className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:shadow-xl transition-shadow duration-300">
                    <div className="w-14 h-14 bg-rose-100 rounded-2xl flex items-center justify-center text-rose-600 mb-6">
                        <AlertTriangle size={32} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3">Demurrage Penalties</h3>
                    <p className="text-slate-600 leading-relaxed">
                        Unpredicted delays at ports lead to massive fines. Manufacturers lose $1500+ per hour for every vessel waiting at anchorage.
                    </p>
                </div>
                <div className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:shadow-xl transition-shadow duration-300">
                    <div className="w-14 h-14 bg-amber-100 rounded-2xl flex items-center justify-center text-amber-600 mb-6">
                        <Anchor size={32} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3">Port Congestion</h3>
                    <p className="text-slate-600 leading-relaxed">
                        Lack of real-time visibility into berth availability causes clumping of vessels, overwhelming discharge rates.
                    </p>
                </div>
                <div className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:shadow-xl transition-shadow duration-300">
                    <div className="w-14 h-14 bg-indigo-100 rounded-2xl flex items-center justify-center text-indigo-600 mb-6">
                        <Factory size={32} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3">Supply Shocks</h3>
                    <p className="text-slate-600 leading-relaxed">
                        When logistics fail, plants run dry. Safety stocks plummet, risking critical blast furnace shutdowns.
                    </p>
                </div>
            </div>
        </div>
      </section>

      {/* --- HOW IT WORKS / SOLUTION --- */}
      <section id="solution" className="py-20 md:py-24 bg-slate-900 text-white overflow-hidden relative">
        {/* Background Gradients */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
             <div className="absolute -top-[20%] -right-[10%] w-[600px] h-[600px] rounded-full bg-orange-600 blur-[120px]"></div>
             <div className="absolute top-[40%] -left-[10%] w-[500px] h-[500px] rounded-full bg-blue-600 blur-[100px]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="mb-20">
                <span className="text-orange-400 font-bold uppercase tracking-widest text-sm">Our Solution</span>
                <h2 className="text-3xl md:text-5xl font-extrabold mt-2">The Cortex™ Engine</h2>
                <p className="text-slate-300 text-lg md:text-xl mt-4 max-w-2xl">A digital twin of your entire supply chain that predicts, plans, and optimizes flows in real-time.</p>
            </div>

            <div className="grid lg:grid-cols-2 gap-16 items-center">
                <div className="space-y-12">
                    <div className="flex gap-6">
                        <div className="flex-shrink-0 w-12 h-12 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-orange-500 font-bold text-xl">1</div>
                        <div>
                            <h3 className="text-2xl font-bold mb-2">Ingest & Digitize</h3>
                            <p className="text-slate-400 text-lg">We ingest unstructured data (manifests, emails) and AIS satellite feeds to create a live map of every vessel and port.</p>
                        </div>
                    </div>
                    <div className="flex gap-6">
                         <div className="flex-shrink-0 w-12 h-12 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-orange-500 font-bold text-xl">2</div>
                        <div>
                            <h3 className="text-2xl font-bold mb-2">Predictive Heuristics</h3>
                            <p className="text-slate-400 text-lg">Our AI forecasts congestion risks days in advance, allowing you to slow steam or re-route before the jam happens.</p>
                        </div>
                    </div>
                    <div className="flex gap-6">
                         <div className="flex-shrink-0 w-12 h-12 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-orange-500 font-bold text-xl">3</div>
                        <div>
                            <h3 className="text-2xl font-bold mb-2">Optimal Dispatch</h3>
                            <p className="text-slate-400 text-lg">The engine mathematically solves for the lowest landed cost, balancing rail freight, handling fees, and demurrage penalties.</p>
                        </div>
                    </div>
                    
                    <Link to="/login" className="inline-flex items-center gap-2 text-orange-400 font-bold hover:text-orange-300 transition-colors mt-4">
                        See how it works <ChevronRight size={20} />
                    </Link>
                </div>

                {/* Visual Representation of Dashboard */}
                <div className="relative hidden lg:block">
                    <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-blue-500 rounded-2xl transform rotate-3 opacity-20 blur-lg"></div>
                    <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 shadow-2xl relative">
                        {/* Mock Dashboard UI */}
                        <div className="flex justify-between items-center mb-6 border-b border-slate-700 pb-4">
                            <div className="flex gap-2">
                                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                            </div>
                            <div className="h-2 w-20 bg-slate-600 rounded-full"></div>
                        </div>
                        <div className="flex gap-4 mb-6">
                            <div className="flex-1 bg-slate-900/50 p-4 rounded-xl border border-slate-700">
                                <div className="text-slate-400 text-xs">Total Savings</div>
                                <div className="text-emerald-400 font-bold text-2xl">$245k</div>
                            </div>
                            <div className="flex-1 bg-slate-900/50 p-4 rounded-xl border border-slate-700">
                                <div className="text-slate-400 text-xs">Risk Level</div>
                                <div className="text-orange-400 font-bold text-2xl">Medium</div>
                            </div>
                        </div>
                        <div className="space-y-3">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="h-12 w-full bg-slate-700/50 rounded-lg animate-pulse"></div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* --- IMPACT SECTION --- */}
      <section id="impact" className="py-20 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                  <div>
                      <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6">Measurable Financial Impact</h2>
                      <p className="text-slate-600 text-lg mb-8 leading-relaxed">
                          YUKT isn't just a dashboard; it's a decision engine. Our pilot partners have seen drastic reductions in operational waste within the first quarter of deployment.
                      </p>
                      
                      <div className="space-y-6">
                          <div className="flex items-start gap-4">
                              <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg mt-1">
                                  <BarChart3 size={24} />
                              </div>
                              <div>
                                  <h4 className="text-xl font-bold text-slate-900">20% Reduction in Demurrage</h4>
                                  <p className="text-slate-500">Direct bottom-line savings by avoiding peak congestion windows.</p>
                              </div>
                          </div>
                          <div className="flex items-start gap-4">
                              <div className="p-2 bg-blue-100 text-blue-600 rounded-lg mt-1">
                                  <Zap size={24} />
                              </div>
                              <div>
                                  <h4 className="text-xl font-bold text-slate-900">30% Faster Turnaround</h4>
                                  <p className="text-slate-500">Optimized discharge planning clears berths faster.</p>
                              </div>
                          </div>
                          <div className="flex items-start gap-4">
                              <div className="p-2 bg-orange-100 text-orange-600 rounded-lg mt-1">
                                  <CheckCircle2 size={24} />
                              </div>
                              <div>
                                  <h4 className="text-xl font-bold text-slate-900">100% Data Integrity</h4>
                                  <p className="text-slate-500">Single source of truth for planners, plant managers, and procurement.</p>
                              </div>
                          </div>
                      </div>
                  </div>
                  
                  <div className="relative">
                       <div className="absolute inset-0 bg-[#BEE3F8] rounded-full filter blur-3xl opacity-30"></div>
                       <div className="relative bg-white border border-slate-100 shadow-2xl rounded-3xl p-8 lg:p-12 text-center">
                           <h3 className="text-5xl md:text-6xl font-extrabold text-slate-900 mb-2">12M+</h3>
                           <p className="text-slate-500 font-medium mb-8">Metric Tons Optimized Annually</p>
                           <div className="w-full h-px bg-slate-100 mb-8"></div>
                           <h3 className="text-5xl md:text-6xl font-extrabold text-slate-900 mb-2">$4.2M</h3>
                           <p className="text-slate-500 font-medium">Potential Savings Identified</p>
                       </div>
                  </div>
              </div>
          </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-slate-50 border-t border-slate-200 py-12">
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-8">
              <div className="col-span-1 md:col-span-2">
                  <div className="flex items-center gap-2 mb-4">
                    <Logo />
                    <span className="font-bold text-xl text-slate-900">YUKT</span>
                  </div>
                  <p className="text-slate-500 text-sm max-w-sm">
                      The Logistics Intelligence Engine for the modern bulk commodity enterprise. Predict, Plan, Profit.
                  </p>
              </div>
              <div>
                  <h4 className="font-bold text-slate-900 mb-4">Platform</h4>
                  <ul className="space-y-2 text-sm text-slate-500">
                      <li><a href="#" className="hover:text-orange-600">Overview</a></li>
                      <li><a href="#" className="hover:text-orange-600">Features</a></li>
                      <li><a href="#" className="hover:text-orange-600">Security</a></li>
                  </ul>
              </div>
              <div>
                  <h4 className="font-bold text-slate-900 mb-4">Company</h4>
                  <ul className="space-y-2 text-sm text-slate-500">
                      <li><a href="#" className="hover:text-orange-600">About Us</a></li>
                      <li><a href="#" className="hover:text-orange-600">Contact</a></li>
                      <li><Link to="/login" className="hover:text-orange-600">Investor Login</Link></li>
                  </ul>
              </div>
          </div>
          <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-slate-200 text-center text-slate-400 text-sm">
              &copy; {new Date().getFullYear()} YUKT Logistics Intelligence. All rights reserved.
          </div>
      </footer>
    </div>
  );
};
