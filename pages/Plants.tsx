
import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { Factory, AlertTriangle, Save, Edit2 } from 'lucide-react';

export const Plants: React.FC = () => {
  const { plants, updateData } = useData();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [tempData, setTempData] = useState<any>({});

  const startEdit = (plant: any) => {
    setEditingId(plant.id);
    setTempData({ ...plant });
  };

  const saveEdit = () => {
    const updatedPlants = plants.map(p => p.id === editingId ? { ...p, ...tempData } : p);
    updateData({ plants: updatedPlants });
    setEditingId(null);
  };

  return (
    <div className="space-y-6">
       <div className="flex justify-between items-center">
        <div>
            <h1 className="text-2xl font-bold text-slate-900">Plant Demand</h1>
            <p className="text-slate-500 text-sm mt-1">Manage daily consumption rates and inventory priorities.</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 font-semibold text-slate-600">Plant Name</th>
              <th className="px-6 py-4 font-semibold text-slate-600">Region</th>
              <th className="px-6 py-4 font-semibold text-slate-600">Daily Consumption</th>
              <th className="px-6 py-4 font-semibold text-slate-600">Current Stock</th>
              <th className="px-6 py-4 font-semibold text-slate-600">Priority</th>
              <th className="px-6 py-4 font-semibold text-slate-600 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {plants.map((plant) => {
              const isLowStock = plant.currentStock < plant.minSafetyStock;
              const isEditing = editingId === plant.id;

              return (
                <tr key={plant.id} className="hover:bg-slate-50">
                   <td className="px-6 py-4 font-medium text-slate-900 flex items-center gap-2">
                    <div className="p-1.5 bg-slate-100 text-slate-600 rounded">
                        <Factory size={16} />
                    </div>
                    {plant.name}
                  </td>
                  <td className="px-6 py-4 text-slate-600">{plant.region}</td>
                  <td className="px-6 py-4">
                      {isEditing ? (
                          <input 
                            type="number" 
                            className="border rounded p-1 w-24 text-sm font-mono"
                            value={tempData.dailyConsumption}
                            onChange={(e) => setTempData({...tempData, dailyConsumption: parseInt(e.target.value)})}
                          />
                      ) : (
                        <span className="font-mono text-slate-600">{plant.dailyConsumption.toLocaleString()} MT</span>
                      )}
                  </td>
                  <td className="px-6 py-4">
                      {isEditing ? (
                          <input 
                            type="number" 
                            className="border rounded p-1 w-24 text-sm font-mono"
                            value={tempData.currentStock}
                            onChange={(e) => setTempData({...tempData, currentStock: parseInt(e.target.value)})}
                          />
                      ) : (
                         <div className="flex items-center gap-2">
                            <span className="font-mono text-slate-600">{plant.currentStock.toLocaleString()} MT</span>
                            {isLowStock && <AlertTriangle size={14} className="text-rose-500" />}
                         </div>
                      )}
                  </td>
                  <td className="px-6 py-4">
                    {isEditing ? (
                         <select 
                            className="border rounded p-1 text-xs"
                            value={tempData.priority}
                            onChange={(e) => setTempData({...tempData, priority: e.target.value})}
                         >
                             <option>Normal</option>
                             <option>High</option>
                             <option>Critical</option>
                         </select>
                    ) : (
                      <span className={`
                        px-2 py-1 rounded-full text-xs font-bold w-fit block text-center min-w-[70px]
                        ${plant.priority === 'Critical' ? 'bg-rose-100 text-rose-700' : 
                          plant.priority === 'High' ? 'bg-orange-100 text-orange-700' : 'bg-slate-100 text-slate-600'}
                      `}>
                        {plant.priority}
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                      {isEditing ? (
                          <button onClick={saveEdit} className="text-emerald-600 font-bold text-xs flex items-center justify-end gap-1 hover:underline">
                              <Save size={14}/> Save
                          </button>
                      ) : (
                          <button onClick={() => startEdit(plant)} className="text-blue-600 font-medium text-xs flex items-center justify-end gap-1 hover:underline">
                              <Edit2 size={14}/> Edit
                          </button>
                      )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
