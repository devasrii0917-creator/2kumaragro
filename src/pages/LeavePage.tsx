import React, { useState } from 'react';
import { Calendar, Plus, Clock, CheckCircle, XCircle, FileText } from 'lucide-react';
import { Table } from '../components/Table';
import { useAppContext } from '../context/AppContext';

const LEAVE_HISTORY = [
  { id: 1, type: 'Privilege Leave', from: 'Oct 05, 2026', to: 'Oct 07, 2026', days: 3, status: 'Approved', reason: 'Personal work' },
  { id: 2, type: 'Sick Leave', from: 'Sep 12, 2026', to: 'Sep 12, 2026', days: 1, status: 'Approved', reason: 'Fever' },
  { id: 3, type: 'Casual Leave', from: 'Aug 20, 2026', to: 'Aug 21, 2026', days: 2, status: 'Rejected', reason: 'Family event' },
  { id: 4, type: 'Privilege Leave', from: 'Nov 10, 2026', to: 'Nov 15, 2026', days: 6, status: 'Pending', reason: 'Vacation' },
];

const LEAVE_BALANCES = [
  { type: 'Privilege Leave', total: 15, used: 5, balance: 10, bg: 'bg-blue-50', color: 'text-blue-600' },
  { type: 'Sick Leave', total: 10, used: 2, balance: 8, bg: 'bg-emerald-50', color: 'text-emerald-600' },
  { type: 'Casual Leave', total: 8, used: 3, balance: 5, bg: 'bg-amber-50', color: 'text-amber-600' },
];

export default function LeavePage() {
  const [showForm, setShowForm] = useState(false);
  const { showToast } = useAppContext();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Leave Application Submitted Successfully!');
    setShowForm(false);
  };

  return (
    <div className="flex flex-col gap-8 page-transition">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 uppercase tracking-tight leading-none">Leave Management</h1>
          <p className="text-xs text-slate-500 font-semibold uppercase mt-2 tracking-wide">LMS Portal - Track and apply for leaves</p>
        </div>
        <button 
          onClick={() => setShowForm(!showForm)}
          className="flex items-center justify-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-blue-700 transition-all shadow-lg shadow-blue-100"
        >
          {showForm ? <><FileText className="w-4 h-4" /> View History</> : <><Plus className="w-4 h-4" /> Apply Leave</>}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {LEAVE_BALANCES.map((item, i) => (
          <div key={i} className="bg-white border border-slate-100 rounded-xl p-6 shadow-sm flex flex-col gap-4">
             <div className="flex items-center justify-between">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${item.bg} ${item.color}`}>
                  <Calendar className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Available</span>
             </div>
             <div className="flex flex-col">
                <span className="text-xs font-bold text-slate-800 uppercase tracking-wide">{item.type}</span>
                <div className="flex items-end gap-2 mt-2">
                   <span className="text-3xl font-black text-slate-800 tracking-tighter leading-none">{item.balance}</span>
                   <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">/ {item.total} Days</span>
                </div>
             </div>
             <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                <div 
                  className={`h-full ${item.color.replace('text', 'bg')}`} 
                  style={{ width: `${(item.balance / item.total) * 100}%` }}
                ></div>
             </div>
          </div>
        ))}
      </div>

      {showForm ? (
        <div className="bg-white border border-slate-100 rounded-2xl shadow-xl p-8 max-w-2xl mx-auto w-full animate-zoom-in">
           <h2 className="text-xs font-bold text-slate-800 uppercase tracking-widest border-b border-slate-100 pb-4 mb-6">Leave Application Form</h2>
           <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Leave Type</label>
                    <select className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-xs font-bold text-slate-700 outline-none focus:border-blue-400 transition-all" required>
                       <option value="">Select Type</option>
                       <option>Privilege Leave</option>
                       <option>Sick Leave</option>
                       <option>Casual Leave</option>
                    </select>
                 </div>
                 <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Reason</label>
                    <input type="text" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-xs font-bold text-slate-700 outline-none focus:border-blue-400 transition-all" placeholder="Brief reason" required />
                 </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">From Date</label>
                    <input type="date" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-xs font-bold text-slate-700 outline-none focus:border-blue-400 transition-all" required />
                 </div>
                 <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">To Date</label>
                    <input type="date" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-xs font-bold text-slate-700 outline-none focus:border-blue-400 transition-all" required />
                 </div>
              </div>
              <div className="flex flex-col gap-1.5">
                 <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Detailed Description</label>
                 <textarea className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-xs font-bold text-slate-700 outline-none focus:border-blue-400 transition-all" rows={4} placeholder="Please provide details..." required></textarea>
              </div>
              <div className="flex gap-4">
                 <button type="button" onClick={() => setShowForm(false)} className="flex-1 py-3.5 rounded-xl text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-slate-600 hover:bg-slate-50 transition-all">Cancel</button>
                 <button type="submit" className="flex-1 bg-blue-600 text-white py-3.5 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-blue-700 transition-all shadow-lg shadow-blue-100">Submit Application</button>
              </div>
           </form>
        </div>
      ) : (
        <div className="flex flex-col gap-4 animate-fade-in">
           <h2 className="text-xs font-bold text-slate-800 uppercase tracking-widest border-b border-slate-200 pb-3">Leave History</h2>
           <Table 
              headers={['Type', 'From', 'To', 'Days', 'Status', 'Actions']}
              data={LEAVE_HISTORY}
              renderRow={(item: any, i: number) => (
                <tr key={i} className="border-b border-slate-50 last:border-none hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 uppercase">{item.type}</td>
                  <td className="px-6 py-4">{item.from}</td>
                  <td className="px-6 py-4">{item.to}</td>
                  <td className="px-6 py-4">{item.days}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                      item.status === 'Approved' ? 'bg-emerald-50 text-emerald-600' :
                      item.status === 'Rejected' ? 'bg-rose-50 text-rose-600' : 'bg-amber-50 text-amber-600'
                    }`}>
                      {item.status === 'Approved' && <CheckCircle className="w-3 h-3" />}
                      {item.status === 'Rejected' && <XCircle className="w-3 h-3" />}
                      {item.status === 'Pending' && <Clock className="w-3 h-3" />}
                      {item.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="text-[9px] font-bold text-blue-600 uppercase hover:underline">View Details</button>
                  </td>
                </tr>
              )}
           />
        </div>
      )}
    </div>
  );
}
