
import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { Ship, Calendar, MapPin, Plus, Trash2, Save, X } from 'lucide-react';

export const Vessels: React.FC = () => {
  const { vessels, updateData } = useData();
  const [isEditing, setIsEditing] = useState<string | null>(null);
  const [editValues, setEditValues] = useState<any>({});
  const [isAdding, setIsAdding] = useState(false);
  const [newVessel, setNewVessel] = useState({
    name: '',
    commodity: 'Thermal Coal',
    quantityTons: 50000,
    originPort: '',
    status: 'Incoming',
    eta: new Date().toISOString().slice(0, 16)
  });

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'Incoming': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'At Anchorage': return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Berthing': return 'bg-indigo-50 text-indigo-700 border-indigo-200';
      case 'Discharging': return 'bg-orange-50 text-orange-700 border-orange-200';
      default: return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  const startEdit = (vessel: any) => {
    setIsEditing(vessel.id);
    setEditValues({ ...vessel });
  };

  const saveEdit = () => {
    const updatedVessels = vessels.map(v => v.id === isEditing ? { ...v, ...editValues } : v);
    updateData({ vessels: updatedVessels });
    setIsEditing(null);
  };

  const deleteVessel = (id: string) => {
    if (window.confirm("Are you sure you want to remove this vessel from the schedule?")) {
        updateData({ vessels: vessels.filter(v => v.id !== id) });
    }
  };

  const saveNewVessel = () => {
    const id = `v${Date.now()}`;
    // @ts-ignore - status type matching
    updateData({ vessels: [...vessels, { id, ...newVessel }] });
    setIsAdding(false);
    setNewVessel({
        name: '',
        commodity: 'Thermal Coal',
        quantityTons: 50000,
        originPort: '',
        status: 'Incoming',
        eta: new Date().toISOString().slice(0, 16)
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
            <h1 className="text-2xl font-bold text-slate-900">Fleet Management</h1>
            <p className="text-slate-500 text-sm mt-1">Manage incoming shipments and maintain fleet data.</p>
        </div>
        <button 
            onClick={() => setIsAdding(true)}
            className="bg-slate-900 text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-slate-800 transition-colors flex items-center gap-2 shadow-lg shadow-slate-900/20"
        >
          <Plus size={16} />
          Add Vessel
        </button>
      </div>

      {isAdding && (
        <div className="bg-orange-50 border border-orange-100 p-4 rounded-xl animate-in slide-in-from-top-2">
            <h3 className="font-bold text-orange-800 mb-3 text-sm">New Vessel Entry</h3>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                <input 
                    placeholder="Vessel Name" 
                    className="p-2 rounded border border-slate-300 text-sm"
                    value={newVessel.name} 
                    onChange={e => setNewVessel({...newVessel, name: e.target.value})}
                />
                <input 
                    placeholder="Cargo Type" 
                    className="p-2 rounded border border-slate-300 text-sm"
                    value={newVessel.commodity} 
                    onChange={e => setNewVessel({...newVessel, commodity: e.target.value})}
                />
                <input 
                    type="number"
                    placeholder="Qty (MT)" 
                    className="p-2 rounded border border-slate-300 text-sm"
                    value={newVessel.quantityTons} 
                    onChange={e => setNewVessel({...newVessel, quantityTons: parseInt(e.target.value)})}
                />
                <input 
                    placeholder="Origin" 
                    className="p-2 rounded border border-slate-300 text-sm"
                    value={newVessel.originPort} 
                    onChange={e => setNewVessel({...newVessel, originPort: e.target.value})}
                />
                 <div className="flex gap-2">
                    <button onClick={saveNewVessel} className="flex-1 bg-orange-600 text-white rounded text-sm font-bold">Save</button>
                    <button onClick={() => setIsAdding(false)} className="px-3 bg-slate-200 text-slate-600 rounded"><X size={16}/></button>
                 </div>
            </div>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50/80 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 font-semibold text-slate-500 uppercase tracking-wider text-xs">Vessel Details</th>
                <th className="px-6 py-4 font-semibold text-slate-500 uppercase tracking-wider text-xs">Cargo</th>
                <th className="px-6 py-4 font-semibold text-slate-500 uppercase tracking-wider text-xs">Quantity</th>
                <th className="px-6 py-4 font-semibold text-slate-500 uppercase tracking-wider text-xs">Origin & ETA</th>
                <th className="px-6 py-4 font-semibold text-slate-500 uppercase tracking-wider text-xs">Status</th>
                <th className="px-6 py-4 font-semibold text-slate-500 uppercase tracking-wider text-xs text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {vessels.map((vessel) => (
                <tr key={vessel.id} className="hover:bg-slate-50/80 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100">
                            <Ship size={20} />
                        </div>
                        {isEditing === vessel.id ? (
                            <input 
                                className="border rounded p-1 text-sm font-bold w-full" 
                                value={editValues.name} 
                                onChange={(e) => setEditValues({...editValues, name: e.target.value})}
                            />
                        ) : (
                            <div>
                                <div className="font-bold text-slate-900">{vessel.name}</div>
                                <div className="text-xs text-slate-400 font-mono">ID: {vessel.id.toUpperCase()}</div>
                            </div>
                        )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                      {isEditing === vessel.id ? (
                           <input 
                                className="border rounded p-1 text-sm w-full" 
                                value={editValues.commodity} 
                                onChange={(e) => setEditValues({...editValues, commodity: e.target.value})}
                            />
                      ) : (
                        <span className="text-slate-700 font-medium">{vessel.commodity}</span>
                      )}
                  </td>
                  <td className="px-6 py-4">
                       {isEditing === vessel.id ? (
                           <input 
                                type="number"
                                className="border rounded p-1 text-sm w-24 font-mono" 
                                value={editValues.quantityTons} 
                                onChange={(e) => setEditValues({...editValues, quantityTons: parseInt(e.target.value)})}
                            />
                      ) : (
                        <div className="font-mono font-medium text-slate-700">{vessel.quantityTons.toLocaleString()} <span className="text-slate-400 text-xs">MT</span></div>
                      )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                        <div className="flex items-center gap-1.5 text-slate-600">
                             <MapPin size={14} className="text-slate-400" />
                             {vessel.originPort}
                        </div>
                        <div className="flex items-center gap-1.5 text-slate-500 text-xs">
                             <Calendar size={12} />
                             {new Date(vessel.eta).toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                        </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                     {isEditing === vessel.id ? (
                           <select 
                                className="border rounded p-1 text-xs" 
                                value={editValues.status} 
                                onChange={(e) => setEditValues({...editValues, status: e.target.value})}
                            >
                                <option>Incoming</option>
                                <option>At Anchorage</option>
                                <option>Berthing</option>
                                <option>Discharging</option>
                            </select>
                      ) : (
                        <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${getStatusStyle(vessel.status)}`}>
                        {vessel.status}
                        </span>
                      )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                        {isEditing === vessel.id ? (
                            <button onClick={saveEdit} className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg">
                                <Save size={18} />
                            </button>
                        ) : (
                            <button onClick={() => startEdit(vessel)} className="text-xs text-blue-600 hover:underline font-medium">
                                Edit
                            </button>
                        )}
                        <button onClick={() => deleteVessel(vessel.id)} className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors">
                            <Trash2 size={16} />
                        </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
