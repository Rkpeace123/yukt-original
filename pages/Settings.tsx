
import React from 'react';
import { useData } from '../context/DataContext';
import { Sliders, Save, DollarSign, Zap } from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const { settings, updateData } = useData();
  const [localSettings, setLocalSettings] = React.useState(settings);

  const handleSave = () => {
    updateData({ settings: localSettings });
    alert("System configuration updated successfully.");
  };

  return (
    <div className="space-y-6">
        <div className="flex justify-between items-center">
            <div>
                <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                    <Sliders className="text-slate-600"/> Platform Settings
                </h1>
                <p className="text-slate-500 text-sm mt-1">Configure global business rules, cost parameters, and user preferences.</p>
            </div>
            <button 
                onClick={handleSave}
                className="bg-slate-900 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-slate-800 transition-colors flex items-center gap-2 shadow-lg shadow-slate-900/20"
            >
                <Save size={18} /> Save Changes
            </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
                <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
                    <DollarSign size={20} className="text-orange-600"/> Financial Parameters
                </h3>
                
                <div className="space-y-6">
                    <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Base Demurrage Rate (Per Hour)</label>
                        <div className="relative">
                            <span className="absolute left-3 top-2.5 text-slate-400 font-bold">$</span>
                            <input 
                                type="number" 
                                value={localSettings.baseDemurrageRate}
                                onChange={(e) => setLocalSettings({...localSettings, baseDemurrageRate: parseInt(e.target.value)})}
                                className="w-full pl-8 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none font-mono"
                            />
                        </div>
                        <p className="text-xs text-slate-400 mt-1">Applied globally to all vessels unless overridden.</p>
                    </div>

                    <div>
                         <label className="block text-sm font-semibold text-slate-700 mb-2">System Currency</label>
                         <div className="flex gap-4">
                             <label className={`flex-1 border rounded-lg p-3 cursor-pointer transition-colors ${localSettings.currency === 'USD' ? 'bg-orange-50 border-orange-200 text-orange-700' : 'bg-slate-50 border-slate-200 text-slate-600'}`}>
                                 <input 
                                    type="radio" name="currency" value="USD" 
                                    checked={localSettings.currency === 'USD'}
                                    onChange={() => setLocalSettings({...localSettings, currency: 'USD'})}
                                    className="hidden"
                                 />
                                 <div className="font-bold text-center">USD ($)</div>
                             </label>
                             <label className={`flex-1 border rounded-lg p-3 cursor-pointer transition-colors ${localSettings.currency === 'INR' ? 'bg-orange-50 border-orange-200 text-orange-700' : 'bg-slate-50 border-slate-200 text-slate-600'}`}>
                                 <input 
                                    type="radio" name="currency" value="INR" 
                                    checked={localSettings.currency === 'INR'}
                                    onChange={() => setLocalSettings({...localSettings, currency: 'INR'})}
                                    className="hidden"
                                 />
                                 <div className="font-bold text-center">INR (₹)</div>
                             </label>
                         </div>
                    </div>
                </div>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
                <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
                    <Zap size={20} className="text-blue-600"/> Optimization Strategy
                </h3>
                
                <div className="space-y-6">
                     <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-2">Default Optimization Goal</label>
                        <select 
                            value={localSettings.optimizationGoal}
                            onChange={(e) => setLocalSettings({...localSettings, optimizationGoal: e.target.value as any})}
                            className="w-full p-2 border border-slate-300 rounded-lg outline-none focus:border-blue-500"
                        >
                            <option value="Cost">Minimize Total Cost (Landed)</option>
                            <option value="Speed">Minimize Delivery Time</option>
                        </select>
                        <p className="text-xs text-slate-400 mt-1">Defines the primary objective function for the Cortex Engine.</p>
                     </div>

                     <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                        <h4 className="text-sm font-bold text-slate-800 mb-2">System Info</h4>
                        <div className="flex justify-between text-xs text-slate-500 py-1 border-b border-slate-200">
                            <span>Version</span>
                            <span className="font-mono">v2.4.0 (Beta)</span>
                        </div>
                        <div className="flex justify-between text-xs text-slate-500 py-1 border-b border-slate-200">
                            <span>Environment</span>
                            <span className="font-mono">Production / Enterprise</span>
                        </div>
                        <div className="flex justify-between text-xs text-slate-500 py-1 pt-2">
                            <span>License</span>
                            <span className="font-mono">Active (Expires Dec 2025)</span>
                        </div>
                     </div>
                </div>
            </div>
        </div>
    </div>
  );
};
