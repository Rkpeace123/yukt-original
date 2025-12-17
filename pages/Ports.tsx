
import React from 'react';
import { useData } from '../context/DataContext';
import { Anchor, Sliders } from 'lucide-react';

export const Ports: React.FC = () => {
  const { ports, updateData } = useData();

  const handleCongestionChange = (id: string, level: string) => {
    // @ts-ignore
    const updatedPorts = ports.map(p => p.id === id ? { ...p, congestionLevel: level } : p);
    updateData({ ports: updatedPorts });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
            <h1 className="text-2xl font-bold text-slate-900">Port Operations</h1>
            <p className="text-slate-500 text-sm mt-1">Monitor throughput, yard stock, and congestion levels.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {ports.map((port) => (
          <div key={port.id} className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 group">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                  <Anchor size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">{port.name}</h3>
                  <p className="text-xs text-slate-400">Terminal ID: {port.id.toUpperCase()}</p>
                </div>
              </div>
               <div className="relative">
                 <select 
                    value={port.congestionLevel}
                    onChange={(e) => handleCongestionChange(port.id, e.target.value)}
                    className={`
                        appearance-none pl-3 pr-8 py-1 rounded-full text-xs font-bold border cursor-pointer outline-none focus:ring-2 focus:ring-offset-1 transition-all
                        ${port.congestionLevel === 'High' || port.congestionLevel === 'Critical' ? 'bg-rose-100 text-rose-700 border-rose-200 focus:ring-rose-500' : 
                          port.congestionLevel === 'Medium' ? 'bg-amber-100 text-amber-700 border-amber-200 focus:ring-amber-500' : 
                          'bg-emerald-100 text-emerald-700 border-emerald-200 focus:ring-emerald-500'}
                    `}
                 >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Critical">Critical</option>
                 </select>
                 <Sliders className="absolute right-2 top-1.5 pointer-events-none opacity-50" size={10} />
               </div>
            </div>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-500 font-medium">Stock Utilization</span>
                  <span className="font-bold text-slate-900">
                    {Math.round((port.currentStock / port.maxStock) * 100)}%
                  </span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all duration-500 ${
                      (port.currentStock / port.maxStock) > 0.8 ? 'bg-rose-500' : 'bg-orange-500'
                    }`}
                    style={{ width: `${(port.currentStock / port.maxStock) * 100}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-xs text-slate-400 mt-1">
                  <span>{port.currentStock.toLocaleString()} MT</span>
                  <span>Cap: {port.maxStock.toLocaleString()} MT</span>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-slate-400 font-medium uppercase">Discharge Rate</p>
                  <p className="font-mono font-bold text-slate-700 text-lg">{port.maxDailyDischarge.toLocaleString()} <span className="text-xs text-slate-400 font-normal">MT/Day</span></p>
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-medium uppercase">Coordinates</p>
                  <p className="font-mono text-sm text-slate-600 mt-1">{port.lat.toFixed(1)}°N, {port.lng.toFixed(1)}°E</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
