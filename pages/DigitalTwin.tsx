import React from 'react';
import { useData } from '../context/DataContext';
import { Info } from 'lucide-react';

export const DigitalTwin: React.FC = () => {
    const { vessels, ports, plants } = useData();

    // Layout: Vessels (Left x=50) -> Ports (Middle x=400) -> Plants (Right x=750)
    const svgHeight = Math.max(600, vessels.length * 80 + 100);
    const vesselYGap = 80;
    const portYGap = 120;
    const plantYGap = 150;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Digital Twin Network</h1>
                    <p className="text-slate-500 text-sm">Live visualization of material flow and congestion status.</p>
                </div>
                <div className="flex gap-4 text-xs font-medium text-slate-500">
                    <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-blue-500"></span> Vessel
                    </div>
                    <div className="flex items-center gap-2">
                         <span className="w-2 h-2 rounded-sm bg-orange-500"></span> Port
                    </div>
                     <div className="flex items-center gap-2">
                         <span className="w-2 h-2 rounded-sm bg-slate-500"></span> Plant
                    </div>
                </div>
            </div>

            <div className="bg-slate-900 rounded-2xl shadow-2xl p-8 overflow-x-auto relative border border-slate-800">
                
                {/* Background Grid */}
                <div className="absolute inset-0 opacity-10 pointer-events-none" 
                     style={{ backgroundImage: 'radial-gradient(circle, #cbd5e1 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
                </div>

                <style>{`
                    @keyframes flow {
                        0% { stroke-dashoffset: 20; }
                        100% { stroke-dashoffset: 0; }
                    }
                    .flow-line {
                        stroke-dasharray: 5 5;
                        animation: flow 1s linear infinite;
                    }
                    .node-pulse {
                        animation: pulse-ring 3s cubic-bezier(0.215, 0.61, 0.355, 1) infinite;
                    }
                    @keyframes pulse-ring {
                        0% { transform: scale(0.8); opacity: 0.5; }
                        50% { transform: scale(1.1); opacity: 0.2; }
                        100% { transform: scale(0.8); opacity: 0.5; }
                    }
                `}</style>

                <svg width="850" height={svgHeight} className="mx-auto block relative z-10">
                    <defs>
                        <linearGradient id="grad-vp" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.5" />
                            <stop offset="100%" stopColor="#f97316" stopOpacity="0.5" />
                        </linearGradient>
                         <linearGradient id="grad-pp" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#f97316" stopOpacity="0.5" />
                            <stop offset="100%" stopColor="#94a3b8" stopOpacity="0.3" />
                        </linearGradient>
                        <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                            <feMerge>
                                <feMergeNode in="coloredBlur" />
                                <feMergeNode in="SourceGraphic" />
                            </feMerge>
                        </filter>
                    </defs>

                    {/* Columns Labels */}
                    <text x="80" y="30" fill="#64748b" fontSize="12" fontWeight="bold" textAnchor="middle" letterSpacing="1">INBOUND</text>
                    <text x="425" y="30" fill="#64748b" fontSize="12" fontWeight="bold" textAnchor="middle" letterSpacing="1">PORTS</text>
                    <text x="770" y="30" fill="#64748b" fontSize="12" fontWeight="bold" textAnchor="middle" letterSpacing="1">PLANTS</text>

                    {/* Connections */}
                    {/* Vessel to Port */}
                    {vessels.map((v, i) => {
                         const targetPortIndex = i % ports.length; 
                         const y1 = 80 + i * vesselYGap;
                         const y2 = 80 + targetPortIndex * portYGap;
                         return (
                             <g key={`vp-${i}`}>
                                <path 
                                    d={`M 110 ${y1} C 250 ${y1}, 250 ${y2}, 370 ${y2}`} 
                                    fill="none" 
                                    stroke="url(#grad-vp)" 
                                    strokeWidth="1.5"
                                />
                                {v.status === 'Discharging' && (
                                     <path 
                                        d={`M 110 ${y1} C 250 ${y1}, 250 ${y2}, 370 ${y2}`} 
                                        fill="none" 
                                        stroke="#f97316" 
                                        strokeWidth="2"
                                        className="flow-line"
                                    />
                                )}
                             </g>
                         );
                    })}

                    {/* Port to Plant */}
                     {ports.map((p, i) => {
                         const targetPlantIndex = i % plants.length;
                         const y1 = 80 + i * portYGap;
                         const y2 = 80 + targetPlantIndex * plantYGap;
                         return (
                             <path 
                                key={`pp-${i}`} 
                                d={`M 480 ${y1} C 600 ${y1}, 600 ${y2}, 720 ${y2}`} 
                                fill="none" 
                                stroke="url(#grad-pp)" 
                                strokeWidth="3" 
                            />
                         );
                    })}


                    {/* Nodes: Vessels */}
                    {vessels.map((v, i) => (
                        <g key={v.id} transform={`translate(80, ${80 + i * vesselYGap})`} className="cursor-pointer hover:opacity-80">
                            {/* Pulse for active vessels */}
                            {(v.status === 'Incoming' || v.status === 'Discharging') && (
                                <circle r="22" fill="#3b82f6" className="node-pulse" />
                            )}
                            <circle r="18" fill="#1e293b" stroke="#3b82f6" strokeWidth="2" />
                            <text dy="5" textAnchor="middle" fill="#3b82f6" fontSize="16">
                                <tspan className="lucide">🚢</tspan>
                            </text>
                            
                            {/* Tooltip-like label */}
                            <g transform="translate(-60, 0)">
                                <text x="0" y="-10" textAnchor="end" fill="#e2e8f0" fontSize="11" fontWeight="bold">{v.name}</text>
                                <text x="0" y="5" textAnchor="end" fill="#94a3b8" fontSize="9">{(v.quantityTons/1000).toFixed(0)}k MT</text>
                            </g>
                        </g>
                    ))}

                    {/* Nodes: Ports */}
                    {ports.map((p, i) => {
                         const color = p.congestionLevel === 'High' ? '#f43f5e' : p.congestionLevel === 'Medium' ? '#f59e0b' : '#f97316';
                         return (
                            <g key={p.id} transform={`translate(425, ${80 + i * portYGap})`}>
                                <rect x="-60" y="-20" width="120" height="40" rx="6" fill="#1e293b" stroke={color} strokeWidth="2" filter="url(#glow)" />
                                <text dy="5" textAnchor="middle" fill="#e2e8f0" fontSize="12" fontWeight="bold">{p.name}</text>
                                <text dy="35" textAnchor="middle" fill={color} fontSize="10" fontWeight="medium">{p.congestionLevel} Congestion</text>
                            </g>
                         )
                    })}

                    {/* Nodes: Plants */}
                    {plants.map((p, i) => (
                        <g key={p.id} transform={`translate(770, ${80 + i * plantYGap})`}>
                             <path d="M -25 -20 L 25 -20 L 25 20 L -25 20 Z" fill="#334155" stroke="#94a3b8" strokeWidth="2" />
                             <text dy="5" textAnchor="middle" fill="#e2e8f0" fontSize="12" fontWeight="bold">{p.name.split(' ')[0]}</text>
                             <text dy="35" textAnchor="middle" fill="#94a3b8" fontSize="10">Demand: {(p.dailyConsumption/1000).toFixed(0)}k/day</text>
                        </g>
                    ))}

                </svg>
            </div>
            
            <div className="bg-white rounded-xl border border-slate-200 p-4 flex gap-6 items-center">
                 <Info className="text-blue-500" />
                 <p className="text-sm text-slate-600">
                    The Digital Twin reflects real-time updates from AIS (Automatic Identification System) for vessels and IoT sensors at port yards.
                 </p>
            </div>
        </div>
    );
};