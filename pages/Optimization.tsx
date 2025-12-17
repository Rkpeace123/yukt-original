import React, { useState, useEffect } from 'react';
import { useData } from '../context/DataContext';
import { SEED_COSTS, DEFAULT_SCENARIO } from '../constants';
import { runOptimization, predictDelays } from '../services/logic';
import { OptimizationRun, Scenario } from '../types';
import { Settings2, RefreshCw, TrendingDown, Clock, Zap, CheckCircle2, TrendingUp } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip } from 'recharts';

export const Optimization: React.FC = () => {
    const { vessels, ports, plants } = useData();
    const [scenario, setScenario] = useState<Scenario>(DEFAULT_SCENARIO);
    const [result, setResult] = useState<OptimizationRun | null>(null);
    const [isOptimizing, setIsOptimizing] = useState(false);
    const [progressStep, setProgressStep] = useState(0);

    const loadingSteps = [
        "Analyzing real-time port congestion...",
        "Evaluating rail connectivity & costs...",
        "Simulating vessel demurrage risks...",
        "Running heuristic cost minimization...",
        "Finalizing optimal dispatch plan..."
    ];

    const handleOptimize = () => {
        setIsOptimizing(true);
        setResult(null);
        setProgressStep(0);
    };

    useEffect(() => {
        if (isOptimizing) {
            if (progressStep < loadingSteps.length) {
                const timer = setTimeout(() => {
                    setProgressStep(prev => prev + 1);
                }, 800); // 800ms per step
                return () => clearTimeout(timer);
            } else {
                // Done loading
                const preds = predictDelays(vessels, ports, scenario);
                const run = runOptimization(vessels, ports, plants, SEED_COSTS, preds, scenario);
                setResult(run);
                setIsOptimizing(false);
            }
        }
    }, [isOptimizing, progressStep, scenario, vessels, ports, plants]);

    const formatCurrency = (val: number) => {
        return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);
    };

    const costData = result ? [
        { name: 'Logistics', value: result.optimizedCost - result.optimizedDemurrage },
        { name: 'Demurrage', value: result.optimizedDemurrage }
    ] : [];
    const COLORS = ['#3b82f6', '#f43f5e'];

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
                        <Settings2 className="text-orange-600" size={32} />
                        Network Optimization
                    </h1>
                    <p className="text-slate-500 mt-2 max-w-2xl">
                        Configure scenarios and run YUKT's proprietary heuristic engine to minimize Total Landed Cost (Rail + Handling + Demurrage).
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Left Panel: Configuration */}
                <div className="lg:col-span-4 space-y-6">
                    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm sticky top-24">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="font-bold text-slate-800 text-lg">Scenario Parameters</h3>
                            <span className="px-2 py-1 bg-slate-100 text-slate-600 text-xs font-semibold rounded uppercase tracking-wider">
                                Draft
                            </span>
                        </div>
                        
                        <div className="space-y-8">
                            <div>
                                <div className="flex justify-between mb-2">
                                    <label className="text-sm font-semibold text-slate-700 flex items-center gap-2"><Settings2 size={16}/> Rail Cost Adjustment</label>
                                    <span className="text-sm font-mono font-medium text-orange-600">{(scenario.railCostMultiplier * 100).toFixed(0)}%</span>
                                </div>
                                <input 
                                    type="range" min="0.8" max="1.5" step="0.1"
                                    value={scenario.railCostMultiplier}
                                    onChange={(e) => setScenario({...scenario, railCostMultiplier: parseFloat(e.target.value)})}
                                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-orange-600"
                                />
                                <div className="flex justify-between mt-1 text-xs text-slate-400">
                                    <span>-20%</span>
                                    <span>Baseline</span>
                                    <span>+50%</span>
                                </div>
                            </div>

                            <div>
                                <div className="flex justify-between mb-2">
                                    <label className="text-sm font-semibold text-slate-700 flex items-center gap-2"><Clock size={16}/> Port Congestion Factor</label>
                                    <span className="text-sm font-mono font-medium text-orange-600">{(scenario.portCongestionFactor * 100).toFixed(0)}%</span>
                                </div>
                                <input 
                                    type="range" min="0.5" max="2.0" step="0.1"
                                    value={scenario.portCongestionFactor}
                                    onChange={(e) => setScenario({...scenario, portCongestionFactor: parseFloat(e.target.value)})}
                                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-orange-600"
                                />
                                <div className="flex justify-between mt-1 text-xs text-slate-400">
                                    <span>Clear</span>
                                    <span>Normal</span>
                                    <span>Critical</span>
                                </div>
                            </div>

                             <div>
                                <div className="flex justify-between mb-2">
                                    <label className="text-sm font-semibold text-slate-700 flex items-center gap-2"><TrendingUp size={16}/> Plant Demand Load</label>
                                    <span className="text-sm font-mono font-medium text-orange-600">{(scenario.demandMultiplier * 100).toFixed(0)}%</span>
                                </div>
                                <input 
                                    type="range" min="0.5" max="1.5" step="0.1"
                                    value={scenario.demandMultiplier}
                                    onChange={(e) => setScenario({...scenario, demandMultiplier: parseFloat(e.target.value)})}
                                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-orange-600"
                                />
                                <div className="flex justify-between mt-1 text-xs text-slate-400">
                                    <span>Low</span>
                                    <span>Normal</span>
                                    <span>Peak</span>
                                </div>
                            </div>

                            <button 
                                onClick={handleOptimize}
                                disabled={isOptimizing}
                                className={`
                                    w-full py-4 rounded-xl font-bold text-white shadow-lg transition-all transform active:scale-95 flex justify-center items-center gap-3
                                    ${isOptimizing ? 'bg-slate-800 cursor-not-allowed' : 'bg-orange-600 hover:bg-orange-700 hover:shadow-orange-900/20'}
                                `}
                            >
                                {isOptimizing ? <RefreshCw className="animate-spin" size={20} /> : <Zap size={20} className="fill-current" />}
                                {isOptimizing ? 'Running Cortex Engine...' : 'Run Optimization'}
                            </button>

                            {/* Optimization Steps Display */}
                            {isOptimizing && (
                                <div className="space-y-3 pt-4 border-t border-slate-100">
                                    {loadingSteps.map((step, idx) => (
                                        <div key={idx} className={`flex items-center gap-3 text-sm transition-all duration-300 ${idx <= progressStep ? 'opacity-100 translate-x-0' : 'opacity-30 -translate-x-2'}`}>
                                            <div className={`w-2 h-2 rounded-full ${idx < progressStep ? 'bg-orange-500' : idx === progressStep ? 'bg-orange-500 animate-pulse' : 'bg-slate-300'}`} />
                                            <span className={idx === progressStep ? 'text-slate-800 font-medium' : 'text-slate-500'}>{step}</span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Right Panel: Results */}
                <div className="lg:col-span-8">
                    {!result && !isOptimizing && (
                         <div className="h-full min-h-[400px] flex flex-col items-center justify-center bg-slate-50 rounded-2xl border-2 border-dashed border-slate-300 text-slate-400 p-8 text-center">
                            <Settings2 size={64} className="mb-4 text-slate-300" />
                            <h3 className="text-xl font-bold text-slate-600">Ready to Optimize</h3>
                            <p className="max-w-md mt-2">Adjust scenario parameters on the left and click "Run Optimization" to generate a dispatch plan based on {vessels.length} active vessels.</p>
                        </div>
                    )}

                    {result && (
                        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
                            
                            {/* Executive Summary Cards */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden group">
                                    <div className="absolute right-0 top-0 p-3 bg-orange-100 rounded-bl-2xl text-orange-700">
                                        <TrendingDown size={20} />
                                    </div>
                                    <p className="text-sm font-medium text-slate-500">Optimized Total Cost</p>
                                    <div className="mt-2 flex items-baseline gap-2">
                                        <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight">
                                            {formatCurrency(result.optimizedCost)}
                                        </h2>
                                    </div>
                                    <div className="mt-4 flex items-center gap-2 text-sm">
                                        <span className="px-2 py-0.5 bg-orange-100 text-orange-700 rounded font-bold">
                                            -{Math.round(((result.baselineCost - result.optimizedCost)/result.baselineCost)*100)}%
                                        </span>
                                        <span className="text-slate-400">vs Baseline ({formatCurrency(result.baselineCost)})</span>
                                    </div>
                                </div>

                                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden">
                                     <div className="absolute right-0 top-0 p-3 bg-rose-100 rounded-bl-2xl text-rose-700">
                                        <Clock size={20} />
                                    </div>
                                    <p className="text-sm font-medium text-slate-500">Demurrage Mitigation</p>
                                    <div className="mt-2">
                                        <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight">
                                            {formatCurrency(result.optimizedDemurrage)}
                                        </h2>
                                    </div>
                                    <div className="mt-4 text-sm text-slate-400">
                                        Reduced from <span className="font-semibold text-slate-600">{formatCurrency(result.baselineDemurrage)}</span>
                                    </div>
                                </div>
                            </div>

                             {/* Charts & Insights */}
                             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center justify-center">
                                    <h4 className="text-sm font-bold text-slate-700 mb-4 w-full text-left">Cost Distribution</h4>
                                    <div className="h-40 w-full relative">
                                        <ResponsiveContainer>
                                            <PieChart>
                                                <Pie 
                                                    data={costData} 
                                                    cx="50%" cy="50%" 
                                                    innerRadius={40} outerRadius={60} 
                                                    paddingAngle={5}
                                                    dataKey="value"
                                                >
                                                    {costData.map((entry, index) => (
                                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                                    ))}
                                                </Pie>
                                                <RechartsTooltip formatter={(value: number) => formatCurrency(value)} />
                                            </PieChart>
                                        </ResponsiveContainer>
                                        {/* Center Label */}
                                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                            <span className="text-xs font-bold text-slate-400">USD</span>
                                        </div>
                                    </div>
                                    <div className="flex gap-4 mt-2 text-xs font-medium">
                                        <div className="flex items-center gap-1">
                                            <div className="w-2 h-2 rounded-full bg-blue-500"></div> Logistics
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <div className="w-2 h-2 rounded-full bg-rose-500"></div> Demurrage
                                        </div>
                                    </div>
                                </div>

                                <div className="md:col-span-2 bg-gradient-to-br from-orange-50 to-amber-50 border border-orange-100 p-6 rounded-2xl flex gap-4">
                                    <div className="bg-white p-3 rounded-xl h-fit text-orange-600 shadow-sm">
                                        <CheckCircle2 size={24} />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-orange-900 mb-2">AI Strategy Summary</h4>
                                        <p className="text-orange-800 text-sm leading-relaxed">
                                            {result.explanation}
                                        </p>
                                    </div>
                                </div>
                             </div>

                            {/* Plan Table */}
                            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                                <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                                    <h3 className="font-bold text-slate-800">Operational Plan</h3>
                                    <span className="text-xs text-slate-400">Generated: {new Date(result.timestamp).toLocaleTimeString()}</span>
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left text-sm">
                                        <thead className="bg-slate-50/50 border-b border-slate-100">
                                            <tr>
                                                <th className="px-6 py-3 font-semibold text-slate-500 uppercase tracking-wider text-xs">Vessel</th>
                                                <th className="px-6 py-3 font-semibold text-slate-500 uppercase tracking-wider text-xs">Port Allocation</th>
                                                <th className="px-6 py-3 font-semibold text-slate-500 uppercase tracking-wider text-xs">Destination Plant</th>
                                                <th className="px-6 py-3 font-semibold text-slate-500 uppercase tracking-wider text-xs text-right">Quantity</th>
                                                <th className="px-6 py-3 font-semibold text-slate-500 uppercase tracking-wider text-xs text-right">Est. Cost</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-100">
                                            {result.assignments.map((assign, i) => {
                                                const v = vessels.find(v => v.id === assign.vesselId);
                                                const p = ports.find(p => p.id === assign.portId);
                                                const pl = plants.find(pl => pl.id === assign.plantId);
                                                return (
                                                    <tr key={i} className="hover:bg-slate-50 transition-colors group">
                                                        <td className="px-6 py-4 font-medium text-slate-900">{v?.name || assign.vesselId}</td>
                                                        <td className="px-6 py-4">
                                                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-orange-50 text-orange-700 border border-orange-100 font-medium">
                                                                {p?.name || assign.portId}
                                                            </span>
                                                        </td>
                                                        <td className="px-6 py-4 text-slate-600">{pl?.name || assign.plantId}</td>
                                                        <td className="px-6 py-4 font-mono text-slate-600 text-right">{assign.quantity.toLocaleString()} MT</td>
                                                        <td className="px-6 py-4 font-mono font-medium text-slate-900 text-right">{formatCurrency(assign.cost)}</td>
                                                    </tr>
                                                );
                                            })}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};