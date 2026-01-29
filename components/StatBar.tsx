
import React from 'react';

interface StatBarProps {
  label: string;
  current: number;
  max: number;
  color: string;
  sublabel?: string;
}

const StatBar: React.FC<StatBarProps> = ({ label, current, max, color, sublabel }) => {
  const percentage = Math.min(100, (current / max) * 100);
  
  return (
    <div className="mb-4 last:mb-0">
      <div className="flex justify-between items-end mb-1.5 px-1">
        <span className="font-system text-[8px] font-black tracking-[0.2em] text-slate-400 dark:text-slate-600 uppercase">{label}</span>
        <span className="font-system text-[9px] font-bold text-slate-900 dark:text-slate-100">
          {Math.floor(current)} <span className="text-slate-300 dark:text-slate-700">/ {max}</span> {sublabel}
        </span>
      </div>
      <div className="h-2 w-full bg-slate-100 dark:bg-white/5 rounded-full relative overflow-hidden shadow-inner">
        <div 
          className={`h-full transition-all duration-700 ease-out rounded-full ${color}`} 
          style={{ width: `${percentage}%` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent"></div>
        </div>
      </div>
    </div>
  );
};

export default StatBar;
