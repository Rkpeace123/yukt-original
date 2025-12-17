import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { generateRiskAssessment } from '../services/ai';
import { Prediction } from '../types';
import { BrainCircuit, Loader2, Info, ShieldCheck, AlertOctagon } from 'lucide-react';

export const Predictions: React.FC = () => {
  const { vessels, ports } = useData();
  const [loading, setLoading] = useState(false);
  const [predictions, setPredictions] = useState<Prediction[] | null>(null);

  const handleRunPrediction = async () => {
    setLoading(true);
    try {
      const results = await generateRiskAssessment(vessels, ports);
      setPredictions(results);
    } catch (e) {
      console.error(e);
      alert('Analysis failed. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <BrainCircuit className="text-orange-600" />
            Predictive Risk Analysis
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            YUKT Cortex™ analyzes historical patterns, weather data, and port congestion to forecast operational risks.
          </p>
        </div>
        <button 
          onClick={handleRunPrediction}
          disabled={loading}
          className="bg-slate-900 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-slate-800 transition-colors shadow-lg shadow-slate-900/20 disabled:opacity-70 flex items-center gap-2"
        >
          {loading ? <Loader2 className="animate-spin" size={20} /> : <BrainCircuit size={20} />}
          {loading ? 'Running Cortex Engine...' : 'Run Risk Assessment'}
        </button>
      </div>

      {!predictions && !loading && (
        <div className="bg-white rounded-xl border border-dashed border-slate-300 p-12 flex flex-col items-center justify-center text-center">
          <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
            <BrainCircuit size={32} className="text-slate-400" />
          </div>
          <h3 className="text-lg font-medium text-slate-900">Awaiting Analysis</h3>
          <p className="text-slate-500 max-w-md mt-2">
            Initiate the deep-learning model to evaluate the current fleet against {ports.length} port terminals.
          </p>
        </div>
      )}

      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => (
             <div key={i} className="h-40 bg-white rounded-xl border border-slate-200 animate-pulse p-6">
               <div className="h-4 w-1/3 bg-slate-200 rounded mb-4"></div>
               <div className="h-8 w-1/2 bg-slate-200 rounded mb-2"></div>
               <div className="h-4 w-2/3 bg-slate-200 rounded"></div>
             </div>
          ))}
        </div>
      )}

      {predictions && (
        <div className="space-y-6 animate-in fade-in duration-500">
           <div className="flex gap-4">
              <div className="flex-1 bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
                  <div className="p-3 bg-orange-50 text-orange-600 rounded-lg">
                      <ShieldCheck size={24} />
                  </div>
                  <div>
                      <p className="text-sm text-slate-500">Low Risk Voyages</p>
                      <p className="text-xl font-bold text-slate-900">{predictions.filter(p => p.riskLevel === 'Low').length}</p>
                  </div>
              </div>
              <div className="flex-1 bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
                  <div className="p-3 bg-rose-50 text-rose-600 rounded-lg">
                      <AlertOctagon size={24} />
                  </div>
                  <div>
                      <p className="text-sm text-slate-500">Critical Risks Detected</p>
                      <p className="text-xl font-bold text-slate-900">{predictions.filter(p => p.riskLevel === 'High').length}</p>
                  </div>
              </div>
           </div>

            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center gap-2 text-slate-700 text-sm font-semibold">
                <Info size={16} className="text-orange-600" />
                <span>Cortex Analysis Report - Generated {new Date().toLocaleTimeString()}</span>
            </div>
            <table className="w-full text-left text-sm">
                <thead className="bg-white border-b border-slate-200">
                <tr>
                    <th className="px-6 py-4 font-semibold text-slate-600">Vessel</th>
                    <th className="px-6 py-4 font-semibold text-slate-600">Target Port</th>
                    <th className="px-6 py-4 font-semibold text-slate-600">Predicted Delay</th>
                    <th className="px-6 py-4 font-semibold text-slate-600">Risk Profile</th>
                    <th className="px-6 py-4 font-semibold text-slate-600">AI Reasoning</th>
                </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                {predictions.map((pred, idx) => {
                    const vessel = vessels.find(v => v.id === pred.vesselId);
                    const port = ports.find(p => p.id === pred.portId);
                    return (
                        <tr key={idx} className="hover:bg-slate-50">
                        <td className="px-6 py-4 font-medium text-slate-900">{vessel?.name}</td>
                        <td className="px-6 py-4 text-slate-600">{port?.name}</td>
                        <td className="px-6 py-4 font-mono text-slate-700">
                            {pred.predictedDelayHours > 0 ? `+${pred.predictedDelayHours} hrs` : 'On Time'}
                        </td>
                        <td className="px-6 py-4">
                            <span className={`px-2.5 py-1 rounded-full text-xs font-bold border
                            ${pred.riskLevel === 'High' ? 'bg-rose-50 text-rose-700 border-rose-200' : 
                                pred.riskLevel === 'Medium' ? 'bg-amber-50 text-amber-700 border-amber-200' : 'bg-orange-50 text-orange-700 border-orange-200'}
                            `}>
                            {pred.riskLevel}
                            </span>
                        </td>
                        <td className="px-6 py-4 text-slate-500 italic max-w-sm leading-relaxed">{pred.reasoning}</td>
                        </tr>
                    );
                })}
                </tbody>
            </table>
            </div>
        </div>
      )}
    </div>
  );
};