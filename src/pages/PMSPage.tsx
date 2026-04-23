import React, { useState } from 'react';
import { TrendingUp, Target, Award, BarChart2, Star } from 'lucide-react';
import { Tabs } from '../components/Tabs';

const PMS_TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'goals', label: 'My Goals' },
  { id: 'reviews', label: 'Reviews' },
];

const GOALS = [
  { title: 'Complete AWS Migration', weight: '30%', progress: 85, status: 'On Track', deadline: 'Dec 2026' },
  { title: 'Reduce Server Downtime by 20%', weight: '25%', progress: 60, status: 'In Progress', deadline: 'Nov 2026' },
  { title: 'Implement Zero-Trust Security', weight: '25%', progress: 40, status: 'At Risk', deadline: 'Jan 2027' },
  { title: 'Mentoring 2 Junior Admins', weight: '20%', progress: 100, status: 'Completed', deadline: 'Sep 2026' },
];

export default function PMSPage() {
  const [activeTab, setActiveTab] = useState('overview');

  const progressColor = (p: number) => p >= 80 ? 'bg-emerald-500' : p >= 50 ? 'bg-amber-500' : 'bg-rose-500';
  const statusColor = (s: string) => {
    if (s === 'Completed') return 'bg-emerald-50 text-emerald-600';
    if (s === 'On Track') return 'bg-blue-50 text-blue-600';
    if (s === 'At Risk') return 'bg-rose-50 text-rose-600';
    return 'bg-amber-50 text-amber-600';
  };

  return (
    <div className="flex flex-col gap-6 page-transition">
      <div className="border-b border-slate-200 pb-5">
        <h1 className="text-2xl font-bold text-slate-800 uppercase tracking-tight leading-none">Performance Management</h1>
        <p className="text-xs text-slate-500 font-semibold uppercase mt-2 tracking-wide">Track goals, ratings, and reviews</p>
      </div>

      <Tabs tabs={PMS_TABS} activeTab={activeTab} onTabChange={setActiveTab} />

      {activeTab === 'overview' && (
        <div className="flex flex-col gap-6 animate-fade-in">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              { label: 'Overall Rating', val: '4.2 / 5', icon: Star, color: 'text-amber-600', bg: 'bg-amber-50' },
              { label: 'Goals Completed', val: '1 / 4', icon: Target, color: 'text-emerald-600', bg: 'bg-emerald-50' },
              { label: 'Appraisal Cycle', val: 'Q4 2026', icon: TrendingUp, color: 'text-blue-600', bg: 'bg-blue-50' },
              { label: 'Manager Rating', val: '4.5 / 5', icon: Award, color: 'text-violet-600', bg: 'bg-violet-50' },
            ].map((s, i) => {
              const Icon = s.icon;
              return (
                <div key={i} className="bg-white border border-slate-100 rounded-xl p-5 shadow-sm flex flex-col gap-3">
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${s.bg} ${s.color}`}><Icon className="w-4 h-4" /></div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{s.label}</span>
                  <span className="text-xl font-black text-slate-800 tracking-tighter">{s.val}</span>
                </div>
              );
            })}
          </div>
          <div className="bg-white border border-slate-100 rounded-xl p-6 shadow-sm">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest border-b border-slate-100 pb-4 mb-4">Performance Summary</h3>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              John has demonstrated outstanding technical leadership in Q3 2026. Successfully led the AWS cloud migration project ahead of schedule and actively contributed to the team's knowledge sharing initiatives. Areas for improvement include documentation practices and cross-department collaboration.
            </p>
          </div>
        </div>
      )}

      {activeTab === 'goals' && (
        <div className="flex flex-col gap-4 animate-fade-in">
          {GOALS.map((goal, i) => (
            <div key={i} className="bg-white border border-slate-100 rounded-xl p-6 shadow-sm hover:shadow-md transition-all">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-slate-50 rounded-lg flex items-center justify-center text-slate-400"><Target className="w-4 h-4" /></div>
                  <div>
                    <span className="text-xs font-bold text-slate-800 uppercase tracking-wide">{goal.title}</span>
                    <div className="flex items-center gap-3 mt-0.5">
                      <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Weight: {goal.weight}</span>
                      <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Due: {goal.deadline}</span>
                    </div>
                  </div>
                </div>
                <span className={`px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider ${statusColor(goal.status)}`}>{goal.status}</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex-1 bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${progressColor(goal.progress)} transition-all`} style={{ width: `${goal.progress}%` }}></div>
                </div>
                <span className="text-[10px] font-bold text-slate-600 w-10 text-right">{goal.progress}%</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'reviews' && (
        <div className="flex flex-col gap-4 animate-fade-in">
          {[
            { period: 'Q3 2026 — Mid-Year Review', reviewer: 'David Chen (CTO)', rating: '4.2/5', status: 'Completed', comment: 'Excellent progress on cloud migration. Keep up the momentum on security initiatives.' },
            { period: 'Q1 2026 — Annual Review', reviewer: 'David Chen (CTO)', rating: '4.0/5', status: 'Completed', comment: 'Strong technical skills. Should focus more on cross-team collaboration and documentation.' },
            { period: 'Q3 2025 — Mid-Year Review', reviewer: 'Sarah Kim (VP Eng)', rating: '3.8/5', status: 'Completed', comment: 'Good improvement from last cycle. Proactive in incident resolution.' },
          ].map((review, i) => (
            <div key={i} className="bg-white border border-slate-100 rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-slate-800 uppercase tracking-wide">{review.period}</span>
                <span className="px-2.5 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[9px] font-bold uppercase tracking-wider">{review.status}</span>
              </div>
              <p className="text-xs text-slate-500 font-medium leading-relaxed mb-3">"{review.comment}"</p>
              <div className="flex items-center gap-4">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Reviewer: {review.reviewer}</span>
                <span className="text-[9px] font-bold text-amber-600 uppercase tracking-widest flex items-center gap-1"><Star className="w-3 h-3" />{review.rating}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
