import React from 'react';
import { DollarSign, Printer, Download, CreditCard, Clock, CheckCircle } from 'lucide-react';

export default function SalarySlipPage() {
  return (
    <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-8 rounded-xl border border-slate-100 shadow-sm relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-50 rounded-full blur-3xl -mr-32 -mt-32 transition-transform duration-700 group-hover:scale-150"></div>
        <div className="flex items-center gap-5 relative z-10">
          <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center shadow-inner border border-emerald-200">
            <DollarSign className="w-7 h-7" />
          </div>
          <div className="flex flex-col gap-1">
            <h2 className="text-xl font-black text-slate-800 tracking-tight flex items-center gap-3">
              Salary Slip
              <span className="bg-emerald-100 text-emerald-700 text-[10px] uppercase tracking-widest px-3 py-1 rounded-full font-bold border border-emerald-200 flex items-center gap-1 shadow-sm"><CheckCircle className="w-3 h-3" /> Paid</span>
            </h2>
            <p className="text-[11px] text-slate-500 uppercase tracking-widest font-semibold flex items-center gap-2"><Clock className="w-3 h-3" /> March 2026</p>
          </div>
        </div>
        <div className="flex gap-3 w-full md:w-auto relative z-10">
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-5 py-2.5 border border-slate-200 text-slate-600 rounded-lg text-xs font-bold uppercase tracking-wider hover:bg-slate-50 hover:text-slate-800 transition-all shadow-sm">
            <Printer className="w-4 h-4" /> Print
          </button>
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-5 py-2.5 bg-slate-800 text-white rounded-lg text-xs font-bold uppercase tracking-wider hover:bg-slate-900 transition-all shadow-sm shadow-slate-900/20 hover:shadow-md hover:shadow-slate-900/30 hover:-translate-y-0.5">
            <Download className="w-4 h-4" /> Download PDF
          </button>
        </div>
      </div>

      {/* Employee & Company Info Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Company Info */}
        <div className="bg-white border border-slate-100 rounded-xl shadow-sm p-8 flex flex-col gap-6 hover:shadow-md transition-shadow relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1 h-full bg-slate-200"></div>
          <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest border-b border-slate-100 pb-4 flex items-center gap-2"><CreditCard className="w-4 h-4 text-slate-400" /> Company Details</h3>
          <div className="flex flex-col gap-1">
            <div className="text-sm font-black text-slate-800 tracking-tight">KUMAR AGRO EXPORTS</div>
            <div className="text-[11px] text-slate-500 font-medium leading-relaxed">
              123 Business Avenue, Suite 400<br/>
              Tech District, NY 10001<br/>
              Phone: +1 (555) 123-4567<br/>
              Email: hr@kumaragro.com
            </div>
          </div>
        </div>

        {/* Employee Info */}
        <div className="bg-white border border-slate-100 rounded-xl shadow-sm p-8 flex flex-col gap-6 hover:shadow-md transition-shadow relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1 h-full bg-blue-500"></div>
          <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest border-b border-slate-100 pb-4">Employee Details</h3>
          <div className="grid grid-cols-2 gap-6">
            {[
              { label: 'Employee Name', val: 'Sarah Jenkins' },
              { label: 'Employee ID', val: 'EMP-2024-089' },
              { label: 'Designation', val: 'Senior Product Designer' },
              { label: 'Department', val: 'Design & UX' },
              { label: 'Date of Joining', val: 'Jan 15, 2024' },
              { label: 'PAN Number', val: 'ABCDE1234F' }
            ].map((field, i) => (
              <div key={i} className="flex flex-col">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{field.label}</span>
                <span className="text-xs font-bold text-slate-700">{field.val}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Salary Breakdown Card */}
      <div className="bg-white border border-slate-100 rounded-xl shadow-sm divide-y md:divide-y-0 md:divide-x divide-slate-100 flex flex-col md:flex-row overflow-hidden hover:shadow-md transition-shadow">
        {/* Earnings */}
        <div className="flex-1 p-8 flex flex-col gap-6 bg-slate-50/50">
          <h3 className="text-[11px] font-bold text-slate-800 uppercase tracking-widest border-b border-slate-200 pb-3 flex items-center gap-2"><DollarSign className="w-4 h-4 text-emerald-500" /> Earnings</h3>
          <div className="flex flex-col gap-4">
            {[
              { label: 'Basic Salary', val: '4,500.00' },
              { label: 'HRA', val: '1,800.00' },
              { label: 'Conveyance Allowance', val: '400.00' },
              { label: 'Special Allowance', val: '1,200.00' }
            ].map((field, i) => (
              <div key={i} className="flex justify-between items-center text-[11px]">
                <span className="font-bold text-slate-600 uppercase tracking-tight">{field.label}</span>
                <span className="font-bold text-slate-800">$ {field.val}</span>
              </div>
            ))}
            <div className="mt-4 pt-4 border-t border-slate-200 flex justify-between items-center text-xs">
              <span className="font-bold text-slate-800 uppercase tracking-widest">Gross Salary</span>
              <span className="font-bold text-slate-800">$ 7,900.00</span>
            </div>
          </div>
        </div>

        {/* Deductions */}
        <div className="flex-1 p-8 flex flex-col gap-6 bg-slate-50/50">
          <h3 className="text-[11px] font-bold text-slate-800 uppercase tracking-widest border-b border-slate-200 pb-3 flex items-center gap-2"><DollarSign className="w-4 h-4 text-rose-500" /> Deductions</h3>
          <div className="flex flex-col gap-4">
            {[
              { label: 'Provident Fund (PF)', val: '540.00' },
              { label: 'Professional Tax', val: '200.00' },
              { label: 'Income Tax (TDS)', val: '800.00' }
            ].map((field, i) => (
              <div key={i} className="flex justify-between items-center text-[11px]">
                <span className="font-bold text-slate-600 uppercase tracking-tight">{field.label}</span>
                <span className="font-bold text-rose-600">$ {field.val}</span>
              </div>
            ))}
            <div className="mt-4 pt-4 border-t border-slate-200 flex justify-between items-center text-xs">
              <span className="font-bold text-slate-800 uppercase tracking-widest text-left">Total Deductions</span>
              <span className="font-bold text-rose-600">$ 1,540.00</span>
            </div>
          </div>
        </div>
      </div>

      {/* Net Salary Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl shadow-md p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between border border-blue-500 text-white gap-6">
        <div className="flex flex-col">
          <div className="text-xs font-bold text-blue-100 uppercase tracking-widest leading-none mb-3">Net Salary Disbursed</div>
          <div className="text-[10px] text-blue-200 font-bold uppercase italic leading-relaxed">Six Thousand Three Hundred Sixty Dollars Only</div>
        </div>
        <div className="text-3xl font-bold text-white tracking-tighter leading-none bg-blue-800/50 px-6 py-4 rounded-xl border border-blue-500/50 shadow-inner">$ 6,360.00</div>
      </div>

      {/* Payment Details */}
      <div className="bg-white border border-slate-100 rounded-xl shadow-sm p-8 hover:shadow-md transition-shadow">
        <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest border-b border-slate-100 pb-4 mb-6">Payment Details</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { label: 'Bank Name', val: 'Global Enterprise Bank' },
            { label: 'Account Number', val: '**** **** 1234' },
            { label: 'Payment Date', val: 'March 31, 2026' }
          ].map((field, i) => (
            <div key={i} className="flex flex-col group">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 group-hover:text-blue-500 transition-colors">{field.label}</label>
              <div className="text-xs font-bold text-slate-700 uppercase bg-slate-50 px-4 py-2.5 rounded-lg border border-slate-100">{field.val}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
