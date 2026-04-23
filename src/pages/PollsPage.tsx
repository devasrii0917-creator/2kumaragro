import React, { useState } from 'react';
import { PieChart, CheckCircle, BarChart2 } from 'lucide-react';

const POLLS = [
  {
    id: 1, question: 'What is your preferred work mode?', status: 'Active', totalVotes: 142,
    options: [
      { label: 'Work From Office', votes: 38, pct: 27 },
      { label: 'Work From Home', votes: 52, pct: 37 },
      { label: 'Hybrid (3 days office)', votes: 42, pct: 29 },
      { label: 'Flexible / No Preference', votes: 10, pct: 7 },
    ],
  },
  {
    id: 2, question: 'Rate the new cafeteria menu (1-5)', status: 'Closed', totalVotes: 98,
    options: [
      { label: '⭐ 5 — Excellent', votes: 30, pct: 31 },
      { label: '⭐ 4 — Good', votes: 38, pct: 39 },
      { label: '⭐ 3 — Average', votes: 20, pct: 20 },
      { label: '⭐ 2 — Poor', votes: 10, pct: 10 },
    ],
  },
  {
    id: 3, question: 'Preferred day for team outings?', status: 'Active', totalVotes: 76,
    options: [
      { label: 'Friday', votes: 32, pct: 42 },
      { label: 'Saturday', votes: 28, pct: 37 },
      { label: 'Sunday', votes: 16, pct: 21 },
    ],
  },
];

export default function PollsPage() {
  const [voted, setVoted] = useState<Record<number, number>>({});

  const handleVote = (pollId: number, optIdx: number) => {
    setVoted((prev) => ({ ...prev, [pollId]: optIdx }));
  };

  const barColors = ['bg-blue-500', 'bg-emerald-500', 'bg-violet-500', 'bg-amber-500'];

  return (
    <div className="flex flex-col gap-8 page-transition">
      <div className="border-b border-slate-200 pb-5">
        <h1 className="text-2xl font-bold text-slate-800 uppercase tracking-tight leading-none">Opinion Poll</h1>
        <p className="text-xs text-slate-500 font-semibold uppercase mt-2 tracking-wide">Voice your opinion on workplace topics</p>
      </div>

      <div className="flex flex-col gap-6">
        {POLLS.map((poll) => (
          <div key={poll.id} className="bg-white border border-slate-100 rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-indigo-50 rounded-lg flex items-center justify-center text-indigo-600"><BarChart2 className="w-4 h-4" /></div>
                <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wide">{poll.question}</h3>
              </div>
              <span className={`px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider ${poll.status === 'Active' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-400'}`}>{poll.status}</span>
            </div>
            <div className="flex flex-col gap-3">
              {poll.options.map((opt, oi) => {
                const isVoted = voted[poll.id] === oi;
                const hasVoted = voted[poll.id] !== undefined;
                return (
                  <button
                    key={oi}
                    onClick={() => poll.status === 'Active' && !hasVoted && handleVote(poll.id, oi)}
                    className={`relative w-full text-left px-4 py-3 rounded-lg border transition-all ${
                      isVoted ? 'border-blue-300 bg-blue-50/50' :
                      hasVoted || poll.status === 'Closed' ? 'border-slate-100 bg-slate-50/50 cursor-default' :
                      'border-slate-200 hover:border-blue-300 hover:bg-blue-50/30 cursor-pointer'
                    }`}
                  >
                    <div className="flex items-center justify-between relative z-10">
                      <div className="flex items-center gap-2">
                        {isVoted && <CheckCircle className="w-3.5 h-3.5 text-blue-600" />}
                        <span className="text-[10px] font-bold text-slate-700 uppercase tracking-wide">{opt.label}</span>
                      </div>
                      {(hasVoted || poll.status === 'Closed') && (
                        <span className="text-[10px] font-bold text-slate-500">{opt.pct}% ({opt.votes})</span>
                      )}
                    </div>
                    {(hasVoted || poll.status === 'Closed') && (
                      <div className="absolute bottom-0 left-0 h-full rounded-lg opacity-10" style={{ width: `${opt.pct}%`, backgroundColor: barColors[oi % barColors.length].replace('bg-', '') }}>
                        <div className={`h-full rounded-lg ${barColors[oi % barColors.length]}`}></div>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
            <div className="mt-3 text-[9px] font-bold text-slate-400 uppercase tracking-widest">{poll.totalVotes} total votes</div>
          </div>
        ))}
      </div>
    </div>
  );
}
