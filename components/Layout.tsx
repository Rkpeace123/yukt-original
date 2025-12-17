import React from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Ship, 
  Anchor, 
  Factory, 
  BrainCircuit, 
  Settings2, 
  Network, 
  LogOut,
  Menu,
  X,
  Bell,
  Search,
  Database,
  Sliders,
  ChevronDown
} from 'lucide-react';
import { User } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  user: User | null;
  onLogout: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, user, onLogout }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  if (!user) {
    return <>{children}</>;
  }

  // Exact Order specified in Master Build Prompt
  const navItems = [
    { path: '/app', label: 'Overview', icon: LayoutDashboard },
    { path: '/app/vessels', label: 'Fleet Management', icon: Ship },
    { path: '/app/ports', label: 'Port Operations', icon: Anchor },
    { path: '/app/plants', label: 'Plant Demand', icon: Factory },
    { path: '/app/predictions', label: 'Risk Analysis', icon: BrainCircuit },
    { path: '/app/optimization', label: 'Optimizer', icon: Settings2 },
    { path: '/app/digital-twin', label: 'Network Twin', icon: Network },
    { path: '/app/data-input', label: 'Data Ingest', icon: Database },
    { path: '/app/settings', label: 'Settings', icon: Sliders },
  ];

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  const Logo = ({ className, idSuffix = "" }: { className?: string, idSuffix?: string }) => (
    <svg className={className} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="40" height="40" rx="12" fill={`url(#grad-logo-${idSuffix})`}/>
      <path d="M12 13L20 21L28 13" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M20 21V29" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="12" cy="13" r="2" fill="white" fillOpacity="0.8"/>
      <circle cx="28" cy="13" r="2" fill="white" fillOpacity="0.8"/>
      <circle cx="20" cy="29" r="2" fill="white" fillOpacity="0.8"/>
      <defs>
        <linearGradient id={`grad-logo-${idSuffix}`} x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#EA580C"/> {/* Orange 600 */}
          <stop offset="1" stopColor="#C2410C"/> {/* Orange 700 */}
        </linearGradient>
      </defs>
    </svg>
  );

  return (
    <div className="min-h-screen bg-[#F8F9FC] flex flex-col md:flex-row font-sans text-slate-900">
      {/* Mobile Header */}
      <div className="md:hidden bg-white text-slate-900 p-4 flex justify-between items-center z-50 relative shadow-sm border-b border-slate-100">
        <div className="flex items-center gap-3">
            <Logo className="w-8 h-8" idSuffix="mobile" />
            <span className="font-bold text-xl tracking-tight text-slate-900">YUKT</span>
        </div>
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-slate-500 hover:text-slate-900 transition-colors">
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar - Path Style: White, Clean, Border Right */}
      <aside className={`
        fixed inset-y-0 left-0 z-40 w-72 bg-white border-r border-slate-100 transition-transform duration-300 ease-out
        md:relative md:translate-x-0 flex flex-col
        ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        
        {/* Brand Area */}
        <div className="p-8 pb-6">
          <Link to="/" className="flex items-center gap-3 group">
            <Logo className="w-10 h-10 shadow-lg shadow-orange-500/20 group-hover:scale-105 transition-transform duration-300" idSuffix="sidebar" />
            <div>
              <h1 className="text-2xl font-bold text-slate-900 tracking-tight leading-none">YUKT</h1>
            </div>
          </Link>
        </div>

        {/* Navigation */}
        <div className="flex-1 px-4 py-2 overflow-y-auto space-y-1 custom-scrollbar">
            <p className="px-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-4 mt-2">Main Menu</p>
          {navItems.map((item) => {
            const isActive = location.pathname === item.path || (item.path !== '/app' && location.pathname.startsWith(item.path));
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`
                  group flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all duration-200
                  ${isActive 
                    ? 'bg-slate-900 text-white shadow-lg shadow-slate-900/20' 
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'}
                `}
              >
                <Icon size={20} className={`transition-colors ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-600'}`} />
                <span className="font-semibold text-sm tracking-wide">{item.label}</span>
              </Link>
            );
          })}
        </div>

        {/* User Profile - Path Style: Simple, Clean */}
        <div className="p-6 border-t border-slate-100">
          <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-100">
            <div className="w-10 h-10 rounded-full bg-slate-200 border-2 border-white flex items-center justify-center text-slate-600 font-bold text-sm shadow-sm">
              {user.name.charAt(0)}
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-bold text-slate-900 truncate">{user.name}</p>
              <p className="text-xs text-slate-500 capitalize">{user.role}</p>
            </div>
            <button 
                onClick={handleLogout}
                className="text-slate-400 hover:text-rose-500 transition-colors p-1.5" 
                title="Sign Out"
            >
                <LogOut size={18} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-[calc(100vh-56px)] md:h-screen overflow-hidden bg-[#F8F9FC] relative">
        {/* Top Header - Path Style: Minimal, White, Floating */}
        <header className="bg-transparent h-20 flex items-center justify-between px-8 sticky top-0 z-30">
          <div className="flex items-center gap-4">
             <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                {navItems.find(i => i.path === location.pathname)?.label || 'Overview'}
            </h2>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-3 px-4 py-2.5 bg-white rounded-full border border-slate-200 text-slate-500 text-sm w-80 focus-within:border-orange-500 focus-within:ring-2 focus-within:ring-orange-500/10 transition-all shadow-sm">
                <Search size={18} className="text-slate-400" />
                <input type="text" placeholder="Search..." className="bg-transparent border-none outline-none text-slate-700 w-full placeholder:text-slate-400 text-sm font-medium" />
            </div>

            <div className="flex items-center gap-4">
                <button className="relative p-2.5 bg-white text-slate-500 hover:text-orange-600 rounded-full border border-slate-200 shadow-sm transition-colors hover:shadow-md">
                    <Bell size={20} />
                    <span className="absolute top-2 right-2.5 w-2 h-2 bg-orange-500 rounded-full border border-white"></span>
                </button>
                
                <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-slate-200 shadow-sm cursor-pointer hover:shadow-md transition-all">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                    <span className="text-xs font-bold text-slate-700 uppercase tracking-wide">Enterprise</span>
                    <ChevronDown size={14} className="text-slate-400 ml-1"/>
                </div>
            </div>
          </div>
        </header>

        {/* Scrollable Area */}
        <div className="flex-1 overflow-y-auto px-8 pb-8 scroll-smooth custom-scrollbar">
          <div className="max-w-7xl mx-auto animate-in fade-in duration-500">
            {children}
          </div>
        </div>
      </main>

      {/* Mobile Overlay */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-30 md:hidden transition-opacity"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
    </div>
  );
};