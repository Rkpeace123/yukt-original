import React from 'react';
import { ArrowUp, ArrowDown, Minus } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  subValue?: string;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
  icon?: React.ElementType;
  color?: string;
}

export const StatCard: React.FC<StatCardProps> = ({ 
  title, 
  value, 
  subValue, 
  trend, 
  trendValue, 
  icon: Icon,
  color = 'blue'
}) => {
  // Map simplified color palette for Path style (softer backgrounds)
  const colors = {
    blue: 'text-blue-600 bg-blue-50',
    orange: 'text-orange-600 bg-orange-50',
    emerald: 'text-emerald-600 bg-emerald-50',
    amber: 'text-amber-600 bg-amber-50',
    rose: 'text-rose-600 bg-rose-50',
    indigo: 'text-indigo-600 bg-indigo-50',
  };

  const activeColor = colors[color as keyof typeof colors] || colors.blue;

  return (
    <div className="bg-white rounded-[20px] p-6 shadow-[0_2px_10px_-4px_rgba(6,81,237,0.1)] hover:shadow-[0_8px_30px_-4px_rgba(6,81,237,0.1)] transition-all duration-300 border border-slate-100">
      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-start">
           <div className="flex flex-col">
              <h3 className="text-4xl font-extrabold text-slate-900 tracking-tight">{value}</h3>
              <p className="text-sm font-semibold text-slate-400 mt-1">{title}</p>
           </div>
           {Icon && (
              <div className={`p-3 rounded-2xl ${activeColor} bg-opacity-60`}>
                <Icon size={24} strokeWidth={2} />
              </div>
           )}
        </div>

        {(subValue || trend) && (
          <div className="flex items-center gap-2 pt-2">
            {trend && (
              <span className={`
                flex items-center font-bold text-xs px-2.5 py-1 rounded-full
                ${trend === 'up' ? 'bg-emerald-50 text-emerald-600' : trend === 'down' ? 'bg-rose-50 text-rose-600' : 'bg-slate-100 text-slate-600'}
              `}>
                {trend === 'up' ? <ArrowUp size={12} className="mr-1" strokeWidth={3} /> : trend === 'down' ? <ArrowDown size={12} className="mr-1" strokeWidth={3} /> : <Minus size={12} className="mr-1" />}
                {trendValue}
              </span>
            )}
            <span className="text-slate-400 font-medium text-xs">{subValue}</span>
          </div>
        )}
      </div>
    </div>
  );
};