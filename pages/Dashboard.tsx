import React from 'react';
import { useData } from '../context/DataContext';
import { StatCard } from '../components/StatCard';
import { Ship, Anchor, Factory, DollarSign, Activity, TrendingUp, MoreHorizontal } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, AreaChart, Area } from 'recharts';

export const Dashboard: React.FC = () => {
  const { vessels, ports, plants, settings } = useData();

  const incomingVessels = vessels.filter(v => v.status === 'Incoming' || v.status === 'At Anchorage').length;
  const totalStock = ports.reduce((acc, p) => acc + p.currentStock, 0) + plants.reduce((acc, p) => acc + p.currentStock, 0);
  const criticalPorts = ports.filter(p => p.congestionLevel === 'High' || p.congestionLevel === 'Critical');

  const currencySymbol = settings.currency === 'USD' ? '$' : '₹';
  
  const chartData = [
    { name: 'Baseline', cost: 100, fill: '#cbd5e1' }, 
    { name: 'Optimized', cost: 82, fill: '#f97316' }, 
  ];

  return (
    <div className="space-y-8">
      {/* KPI Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Active Records" 
          value={incomingVessels} 
          trend="up"
          trendValue="18%"
          icon={Ship}
          color="blue"
        />
        <StatCard 
          title="Pending Approvals" 
          value={42} 
          trend="up"
          trendValue="5%"
          icon={Anchor}
          color="amber"
        />
        <StatCard 
          title="Compliance Rate" 
          value="87%" 
          trend="up"
          trendValue="6%"
          icon={Factory}
          color="indigo"
        />
        <StatCard 
          title="Avg. Duration" 
          value="3d 4h" 
          trend="down"
          trendValue="12%"
          icon={DollarSign}
          color="orange"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart Area */}
        <div className="lg:col-span-2 bg-white p-8 rounded-[24px] shadow-[0_2px_10px_-4px_rgba(6,81,237,0.1)] border border-slate-100 flex flex-col">
          <div className="flex justify-between items-center mb-8">
            <div>
                 <h3 className="text-xl font-bold text-slate-900">Cost Efficiency Model</h3>
                 <p className="text-sm text-slate-400 mt-1">Comparing baseline vs optimized spend over the last 7 days</p>
            </div>
             <div className="flex items-center gap-2">
                 <button className="text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-lg hover:bg-slate-200 transition-colors">Last 7 days</button>
             </div>
          </div>
          
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={chartData}
                layout="vertical"
                margin={{ top: 0, right: 30, left: 20, bottom: 0 }}
                barSize={48}
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" width={100} tick={{fontSize: 14, fontWeight: 600, fill: '#64748b'}} axisLine={false} tickLine={false} />
                <Tooltip cursor={{fill: 'transparent'}} contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)'}} />
                <Bar dataKey="cost" radius={[0, 8, 8, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          
           <div className="mt-6 flex items-center gap-4">
              <div className="flex-1 bg-slate-50 rounded-2xl p-4 flex items-center gap-4">
                  <div className="p-3 bg-emerald-100 text-emerald-600 rounded-xl">
                    <TrendingUp size={24} />
                  </div>
                  <div>
                      <p className="text-sm font-bold text-slate-900">Optimization Insight</p>
                      <p className="text-xs text-slate-500 mt-0.5">
                          Re-routing <span className="font-semibold text-slate-700">MV Titan</span> saved {currencySymbol}72k.
                      </p>
                  </div>
              </div>
          </div>
        </div>

        {/* Side Panel / Product Catalog Style */}
        <div className="bg-white p-8 rounded-[24px] shadow-[0_2px_10px_-4px_rgba(6,81,237,0.1)] border border-slate-100 flex flex-col h-full">
          <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-slate-900">Network Alerts</h3>
              <button className="text-slate-400 hover:text-slate-600">
                  <MoreHorizontal size={20} />
              </button>
          </div>
          
          <div className="flex-1 overflow-y-auto space-y-4 custom-scrollbar pr-2">
            {criticalPorts.map(p => (
               <div key={p.id} className="flex items-center justify-between p-4 bg-[#F8F9FC] rounded-2xl group hover:bg-white hover:shadow-md transition-all cursor-pointer border border-transparent hover:border-slate-100">
                    <div className="flex items-center gap-4">
                         <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center font-bold">
                             !
                         </div>
                         <div>
                             <p className="text-sm font-bold text-slate-900">{p.name}</p>
                             <p className="text-xs text-slate-500 mt-0.5">High Congestion</p>
                         </div>
                    </div>
                    <span className="text-xs font-bold text-rose-500 bg-white px-2 py-1 rounded-lg shadow-sm">Critical</span>
                </div> 
            ))}
            {vessels.filter(v => v.status === 'At Anchorage').map(v => (
                 <div key={v.id} className="flex items-center justify-between p-4 bg-[#F8F9FC] rounded-2xl group hover:bg-white hover:shadow-md transition-all cursor-pointer border border-transparent hover:border-slate-100">
                     <div className="flex items-center gap-4">
                         <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center">
                             <Anchor size={18} />
                         </div>
                         <div>
                             <p className="text-sm font-bold text-slate-900">{v.name}</p>
                             <p className="text-xs text-slate-500 mt-0.5">Waiting for Berth</p>
                         </div>
                    </div>
                     <span className="text-xs font-bold text-amber-600 bg-white px-2 py-1 rounded-lg shadow-sm">Hold</span>
                </div>
            ))}
             <div className="flex items-center justify-between p-4 bg-[#F8F9FC] rounded-2xl opacity-60">
                 <div className="flex items-center gap-4">
                     <div className="w-10 h-10 rounded-xl bg-slate-200 text-slate-500 flex items-center justify-center">
                         <Ship size={18} />
                     </div>
                     <div>
                         <p className="text-sm font-bold text-slate-900">MV Ocean Giant</p>
                         <p className="text-xs text-slate-500 mt-0.5">Incoming • On Time</p>
                     </div>
                 </div>
                 <span className="text-xs font-bold text-emerald-600 bg-white px-2 py-1 rounded-lg shadow-sm">Active</span>
             </div>
          </div>
          
          <button className="w-full mt-6 py-3 rounded-xl border border-slate-200 text-sm font-bold text-slate-600 hover:bg-slate-50 transition-colors">
              View Full Report
          </button>
        </div>
      </div>
    </div>
  );
};