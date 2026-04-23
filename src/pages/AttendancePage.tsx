import React, { useState } from 'react';
import { Clock, CheckCircle, XCircle, Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import { Table } from '../components/Table';

const ATTENDANCE_DATA = [
  { date: 'Oct 23, 2026', day: 'Wednesday', in: '09:02 AM', out: '06:15 PM', hours: '9h 13m', status: 'Present' },
  { date: 'Oct 22, 2026', day: 'Tuesday', in: '08:55 AM', out: '06:30 PM', hours: '9h 35m', status: 'Present' },
  { date: 'Oct 21, 2026', day: 'Monday', in: '09:10 AM', out: '06:05 PM', hours: '8h 55m', status: 'Present' },
  { date: 'Oct 20, 2026', day: 'Sunday', in: '—', out: '—', hours: '—', status: 'Weekend' },
  { date: 'Oct 19, 2026', day: 'Saturday', in: '—', out: '—', hours: '—', status: 'Weekend' },
  { date: 'Oct 18, 2026', day: 'Friday', in: '—', out: '—', hours: '—', status: 'Absent' },
  { date: 'Oct 17, 2026', day: 'Thursday', in: '08:48 AM', out: '06:20 PM', hours: '9h 32m', status: 'Present' },
  { date: 'Oct 16, 2026', day: 'Wednesday', in: '09:05 AM', out: '06:10 PM', hours: '9h 05m', status: 'Present' },
  { date: 'Oct 15, 2026', day: 'Tuesday', in: '10:30 AM', out: '06:00 PM', hours: '7h 30m', status: 'Late' },
  { date: 'Oct 14, 2026', day: 'Monday', in: '—', out: '—', hours: '—', status: 'Leave' },
];

export default function AttendancePage() {
  const [month] = useState('October 2026');

  const stats = [
    { label: 'Present Days', val: '18', color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Absent Days', val: '1', color: 'text-rose-600', bg: 'bg-rose-50' },
    { label: 'Late Check-In', val: '2', color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Avg. Hours', val: '9h 10m', color: 'text-blue-600', bg: 'bg-blue-50' },
  ];

  const statusBadge = (status: string) => {
    const map: Record<string, string> = {
      Present: 'bg-emerald-50 text-emerald-600',
      Absent: 'bg-rose-50 text-rose-600',
      Late: 'bg-amber-50 text-amber-600',
      Weekend: 'bg-slate-100 text-slate-400',
      Leave: 'bg-violet-50 text-violet-600',
    };
    return map[status] || 'bg-slate-100 text-slate-500';
  };

  return (
    <div className="flex flex-col gap-8 page-transition">
      <div className="border-b border-slate-200 pb-5">
        <h1 className="text-2xl font-bold text-slate-800 uppercase tracking-tight leading-none">Attendance</h1>
        <p className="text-xs text-slate-500 font-semibold uppercase mt-2 tracking-wide">Track daily attendance & work hours</p>
      </div>

      {/* Month selector */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-400"><ChevronLeft className="w-4 h-4" /></button>
          <span className="text-sm font-bold text-slate-800 uppercase tracking-wide flex items-center gap-2"><Calendar className="w-4 h-4 text-blue-500" />{month}</span>
          <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-400"><ChevronRight className="w-4 h-4" /></button>
        </div>
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Attendance Rate: 92%</span>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <div key={i} className="bg-white border border-slate-100 rounded-xl p-5 shadow-sm flex flex-col gap-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{s.label}</span>
            <span className={`text-2xl font-black tracking-tighter ${s.color}`}>{s.val}</span>
          </div>
        ))}
      </div>

      {/* Table */}
      <Table
        headers={['Date', 'Day', 'Check In', 'Check Out', 'Hours', 'Status']}
        data={ATTENDANCE_DATA}
        renderRow={(item: any, i: number) => (
          <tr key={i} className="border-b border-slate-50 last:border-none hover:bg-slate-50 transition-colors">
            <td className="px-6 py-4">{item.date}</td>
            <td className="px-6 py-4 uppercase">{item.day}</td>
            <td className="px-6 py-4">{item.in}</td>
            <td className="px-6 py-4">{item.out}</td>
            <td className="px-6 py-4">{item.hours}</td>
            <td className="px-6 py-4"><span className={`px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider ${statusBadge(item.status)}`}>{item.status}</span></td>
          </tr>
        )}
      />
    </div>
  );
}
