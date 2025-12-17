import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { parseLogisticsManifest } from '../services/ai.ts';
import { FileText, UploadCloud, RefreshCw, CheckCircle, AlertTriangle, Database } from 'lucide-react';

export const DataInput: React.FC = () => {
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { updateData, resetToSeed } = useData();
  const navigate = useNavigate();

  const handleProcess = async () => {
    if (!input.trim()) return;
    setIsProcessing(true);
    setError(null);

    try {
      const data = await parseLogisticsManifest(input);
      updateData(data);
      navigate('/');
    } catch (err) {
      setError("System could not interpret the provided text structure. Please verify the format.");
      console.error(err);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleReset = () => {
    resetToSeed();
    navigate('/');
  };

  const exampleText = `FROM: Port Operations Center
DATE: 24 Nov 2024
SUBJECT: Daily Manifest & Status Report

INBOUND VESSEL MANIFEST:
1. MV Titan (Commodity: Coal) 
   - Qty: 60,000 MT 
   - ETA: 2024-11-25 
   - Origin: Newcastle 
   - Current Status: Incoming

2. MV Helios (Commodity: Iron Ore) 
   - Qty: 120,000 MT 
   - ETA: 2024-11-26 
   - Origin: Brazil 
   - Current Status: At Anchorage

PORT TERMINAL STATUS:
- Paradip Port: Congestion Level HIGH. Stockyards at 90k MT capacity.
- Dhamra Port: Congestion Level LOW. Operations normal. Stock 40k MT.

PLANT REQUIREMENTS:
- Plant Alpha (Odisha): Daily Burn 20k. Critical Stock Levels (15k MT).
  `;

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Data Ingestion</h1>
          <p className="text-slate-500 mt-2">
            Import unstructured manifest data using YUKT's Natural Language Processing (NLP) engine.
          </p>
        </div>
        <button 
            onClick={handleReset}
            className="text-sm font-semibold text-slate-500 hover:text-slate-800 flex items-center gap-2 transition-colors"
        >
            <RefreshCw size={16} /> Restore Default Data
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <div className="mb-4">
          <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
            <Database size={16} className="text-orange-600"/>
            Raw Logistics Manifest / Email Dump
          </label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={exampleText}
            className="w-full h-72 p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none font-mono text-sm text-slate-800 leading-relaxed custom-scrollbar"
          />
        </div>

        {error && (
            <div className="mb-4 p-4 bg-rose-50 border border-rose-100 rounded-xl flex items-center gap-3 text-rose-700">
                <AlertTriangle size={20} />
                <p className="text-sm">{error}</p>
            </div>
        )}

        <div className="flex items-center justify-between pt-2">
            <button
                onClick={() => setInput(exampleText)} 
                className="text-sm text-slate-500 hover:text-orange-600 font-medium transition-colors"
            >
                Load Sample Manifest
            </button>

            <button
                onClick={handleProcess}
                disabled={isProcessing || !input.trim()}
                className={`
                    px-6 py-3 rounded-xl font-bold text-white flex items-center gap-2 shadow-lg transition-all
                    ${isProcessing || !input.trim() ? 'bg-slate-400 cursor-not-allowed' : 'bg-slate-900 hover:bg-slate-800 hover:shadow-slate-900/20 active:scale-95'}
                `}
            >
                {isProcessing ? (
                    <>
                        <RefreshCw className="animate-spin" size={20} />
                        Parsing Entities...
                    </>
                ) : (
                    <>
                        <UploadCloud size={20} />
                        Ingest & Update Twin
                    </>
                )}
            </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-5 rounded-xl border border-slate-200 bg-white shadow-sm flex flex-col gap-3">
              <div className="p-2 bg-blue-50 text-blue-600 rounded-lg w-fit">
                  <FileText size={20} />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">Universal Format</h3>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">System accepts PDF scrapes, email bodies, and EDI dumps. No manual CSV formatting required.</p>
              </div>
          </div>
          <div className="p-5 rounded-xl border border-slate-200 bg-white shadow-sm flex flex-col gap-3">
              <div className="p-2 bg-purple-50 text-purple-600 rounded-lg w-fit">
                  <RefreshCw size={20} />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">Auto-Correction</h3>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">Intelligent entity resolution maps varying port names (e.g., "Paradip" vs "PPT") to canonical IDs.</p>
              </div>
          </div>
           <div className="p-5 rounded-xl border border-slate-200 bg-white shadow-sm flex flex-col gap-3">
              <div className="p-2 bg-orange-50 text-orange-600 rounded-lg w-fit">
                  <CheckCircle size={20} />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">Gap Inference</h3>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">Cortex Engine infers missing coordinates and standard capacities based on historical metadata.</p>
              </div>
          </div>
      </div>
    </div>
  );
};