import React from 'react';
import { ExternalLink, LucideIcon } from 'lucide-react';

interface CardProps {
  label: string;
  val: string;
  icon: LucideIcon;
  color: string;
  bg: string;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({ label, val, icon: Icon, color, bg, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className="bg-white border border-slate-100 rounded-xl p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 group cursor-pointer"
    >
      <div className="flex items-center justify-between mb-4">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${bg} ${color}`}>
          <Icon className="w-5 h-5" />
        </div>
        <ExternalLink className="w-4 h-4 text-slate-300 group-hover:text-blue-600 transition-colors" />
      </div>
      <div className="text-[11px] text-slate-500 font-bold uppercase tracking-widest mb-1 leading-none">{label}</div>
      <div className="text-xl font-bold text-slate-800 tracking-tight leading-none mt-2">{val}</div>
    </div>
  );
};
