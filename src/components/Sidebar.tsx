import React from 'react';
import { NavLink } from 'react-router-dom';
import { LucideIcon } from 'lucide-react';

interface SidebarItem {
  name: string;
  path: string;
  icon: LucideIcon;
}

interface SidebarProps {
  items: SidebarItem[];
}

export const Sidebar: React.FC<SidebarProps> = ({ items }) => {
  return (
    <aside className="w-[220px] bg-white border-r border-slate-200 flex flex-col shrink-0 shadow-[4px_0_24px_rgba(0,0,0,0.02)] z-40 hidden md:flex">
      <div className="px-6 py-4 bg-slate-50/50 border-b border-slate-100">
        <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">Main Menu</div>
      </div>
      <div className="flex flex-col flex-1 py-3 px-3 gap-1">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) => 
                `flex items-center gap-3 px-4 py-3 text-xs font-semibold uppercase tracking-wide transition-all duration-200 rounded-lg ${
                  isActive
                    ? 'bg-blue-50 text-blue-700 shadow-sm'
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon className={`w-4 h-4 ${isActive ? 'text-blue-600' : 'text-slate-400'}`} />
                  {item.name}
                </>
              )}
            </NavLink>
          );
        })}
      </div>
      
      <div className="px-6 py-4 border-t border-slate-200 bg-slate-50/80 mt-auto">
        <div className="text-[10px] text-slate-500 leading-relaxed font-medium tracking-wide">
          Server Time: {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })}<br/>
          Session: 489849468141
        </div>
      </div>
    </aside>
  );
};
