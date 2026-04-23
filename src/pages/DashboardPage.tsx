import React from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Clock, CheckCircle, FileSpreadsheet, ChevronRight, Calendar, BookOpen } from 'lucide-react';
import { Card } from '../components/Card';

const ANNOUNCEMENTS = [
  { title: 'Annual Performance Review 2026', desc: 'The annual performance cycle has commenced. Please ensure your self-appraisals are submitted by month-end.', date: 'Oct 20, 2026', type: 'Alert' },
  { title: 'New Workplace Safety Guidelines', desc: 'Revised safety protocols for all regional offices have been uploaded to the policy section.', date: 'Oct 18, 2026', type: 'Info' },
  { title: 'System Maintenance: ERP Module', desc: 'The ERP financial module will be inaccessible this weekend for scheduled cloud migration.', date: 'Oct 15, 2026', type: 'Update' },
];

const QUICK_LINKS = [
  { name: 'Apply Leave', icon: Calendar, path: '/leave' }, 
  { name: 'View Payslip', icon: FileSpreadsheet, path: '/salary' }, 
  { name: 'Update Profile', icon: User, path: '/profile' }, 
  { name: 'Company Policies', icon: BookOpen, path: '/policy' }
];

export default function DashboardPage() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col gap-8 page-transition">
      {/* Page Header */}
      <div className="border-b border-slate-200 pb-5">
        <h1 className="text-2xl font-bold text-slate-800 uppercase tracking-tight leading-none">Home</h1>
        <p className="text-xs text-slate-500 font-semibold uppercase mt-2 tracking-wide">Welcome to the Company Portal</p>
      </div>

      {/* Overview Cards Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card label="My Profile" val="Active" icon={User} color="text-blue-600" bg="bg-blue-50" onClick={() => navigate('/profile')} />
        <Card label="Attendance" val="92% (Oct)" icon={Clock} color="text-indigo-600" bg="bg-indigo-50" onClick={() => navigate('/attendance')} />
        <Card label="Leave Balance" val="14.5 Days" icon={CheckCircle} color="text-emerald-600" bg="bg-emerald-50" onClick={() => navigate('/leave')} />
        <Card label="Salary Overview" val="Oct Disbursed" icon={FileSpreadsheet} color="text-violet-600" bg="bg-violet-50" onClick={() => navigate('/salary')} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Announcements Section */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <h2 className="text-xs font-bold text-slate-800 uppercase tracking-widest border-b border-slate-200 pb-3">Announcements</h2>
          <div className="flex flex-col gap-4">
            {ANNOUNCEMENTS.map((item, i) => (
              <div key={i} className="bg-white border border-slate-100 rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-bold text-slate-800 uppercase">{item.title}</div>
                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider ${
                    item.type === 'Alert' ? 'bg-rose-50 text-rose-600' :
                    item.type === 'Info' ? 'bg-blue-50 text-blue-600' : 'bg-emerald-50 text-emerald-600'
                  }`}>
                    {item.type}
                  </span>
                </div>
                <div className="text-xs text-slate-500 leading-relaxed font-medium">{item.desc}</div>
                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-2">{item.date}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Access Section */}
        <div className="flex flex-col gap-4">
          <h2 className="text-xs font-bold text-slate-800 uppercase tracking-widest border-b border-slate-200 pb-3">Quick Access</h2>
          <div className="grid grid-cols-1 gap-3">
            {QUICK_LINKS.map((link) => {
              const Icon = link.icon;
              return (
                <button 
                  key={link.name} 
                  onClick={() => navigate(link.path)}
                  className="flex items-center justify-between px-5 py-4 bg-white border border-slate-100 rounded-xl shadow-sm hover:shadow-md hover:border-blue-200 group transition-all duration-300 text-left w-full"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-slate-50 flex items-center justify-center text-slate-500 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-bold text-slate-700 uppercase tracking-wide group-hover:text-blue-700 transition-colors">{link.name}</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-blue-600 transition-colors" />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
