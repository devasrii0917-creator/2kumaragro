import React from 'react';
import { Construction } from 'lucide-react';

interface PlaceholderPageProps {
  title: string;
}

export default function PlaceholderPage({ title }: PlaceholderPageProps) {
  return (
    <div className="flex flex-col gap-8 animate-in fade-in duration-500">
      <div className="border-b border-slate-200 pb-5">
        <h1 className="text-2xl font-bold text-slate-800 uppercase tracking-tight leading-none">{title}</h1>
        <p className="text-xs text-slate-500 font-semibold uppercase mt-2 tracking-wide">Module under development</p>
      </div>

      <div className="flex flex-col items-center justify-center py-20 bg-white border border-slate-100 rounded-2xl shadow-sm">
         <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mb-4">
            <Construction className="w-8 h-8" />
         </div>
         <h2 className="text-sm font-bold text-slate-700 uppercase tracking-widest">Coming Soon</h2>
         <p className="text-xs text-slate-400 mt-2 font-medium">We are currently working on this module. Stay tuned!</p>
      </div>
    </div>
  );
}
