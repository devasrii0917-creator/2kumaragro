import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, FileSpreadsheet, User, ClipboardList, FileText, CreditCard, Shield, Briefcase, Plane, PiggyBank } from 'lucide-react';

const ESS_MODULES = [
  { name: 'My Profile', desc: 'View and update personal info', icon: User, path: '/profile', color: 'text-blue-600', bg: 'bg-blue-50' },
  { name: 'Leave Management', desc: 'Apply leave, check balance', icon: Calendar, path: '/leave', color: 'text-emerald-600', bg: 'bg-emerald-50' },
  { name: 'Attendance', desc: 'View attendance log', icon: ClipboardList, path: '/attendance', color: 'text-indigo-600', bg: 'bg-indigo-50' },
  { name: 'Salary Slip', desc: 'Download monthly payslip', icon: FileSpreadsheet, path: '/salary', color: 'text-violet-600', bg: 'bg-violet-50' },
  { name: 'Tax Declaration', desc: 'IT declaration & proofs', icon: FileText, path: '/salary', color: 'text-amber-600', bg: 'bg-amber-50' },
  { name: 'Reimbursement', desc: 'Claim travel & medical expenses', icon: CreditCard, path: '/salary', color: 'text-rose-600', bg: 'bg-rose-50' },
  { name: 'Travel Request', desc: 'Apply for business travel', icon: Plane, path: '/dashboard', color: 'text-teal-600', bg: 'bg-teal-50' },
  { name: 'Loan Request', desc: 'Apply for employee loans', icon: PiggyBank, path: '/dashboard', color: 'text-orange-600', bg: 'bg-orange-50' },
];

export default function ESSPage() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col gap-8 page-transition">
      <div className="border-b border-slate-200 pb-5">
        <h1 className="text-2xl font-bold text-slate-800 uppercase tracking-tight leading-none">Employee Self Service</h1>
        <p className="text-xs text-slate-500 font-semibold uppercase mt-2 tracking-wide">Access all employee services in one place</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {ESS_MODULES.map((mod, i) => {
          const Icon = mod.icon;
          return (
            <button
              key={i}
              onClick={() => navigate(mod.path)}
              className="bg-white border border-slate-100 rounded-xl p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 text-left group cursor-pointer"
            >
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${mod.bg} ${mod.color} mb-4`}>
                <Icon className="w-5 h-5" />
              </div>
              <div className="text-xs font-bold text-slate-800 uppercase tracking-wide group-hover:text-blue-700 transition-colors">{mod.name}</div>
              <div className="text-[10px] text-slate-400 font-medium mt-1">{mod.desc}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
