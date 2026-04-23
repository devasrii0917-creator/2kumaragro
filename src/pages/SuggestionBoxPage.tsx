import React, { useState } from 'react';
import { Box, Send, ThumbsUp, Clock, User } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const SUGGESTIONS = [
  { id: 1, author: 'Anonymous', title: 'Flexible Friday work hours', body: 'Allow employees to leave early on Fridays if weekly targets are met.', time: '3 days ago', likes: 24, status: 'Under Review' },
  { id: 2, author: 'Eva Martinez', title: 'Standing desks for all floors', body: 'Ergonomic standing desks would improve health and productivity for the team.', time: '1 week ago', likes: 31, status: 'Approved' },
  { id: 3, author: 'Anonymous', title: 'Monthly town hall meetings', body: 'Regular town halls with leadership will improve transparency and morale.', time: '2 weeks ago', likes: 18, status: 'Implemented' },
];

export default function SuggestionBoxPage() {
  const [suggestion, setSuggestion] = useState('');
  const [title, setTitle] = useState('');
  const { showToast } = useAppContext();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !suggestion.trim()) return;
    showToast('Suggestion submitted successfully!');
    setTitle('');
    setSuggestion('');
  };

  const statusColor = (s: string) => {
    if (s === 'Approved') return 'bg-emerald-50 text-emerald-600';
    if (s === 'Implemented') return 'bg-blue-50 text-blue-600';
    return 'bg-amber-50 text-amber-600';
  };

  return (
    <div className="flex flex-col gap-8 page-transition">
      <div className="border-b border-slate-200 pb-5">
        <h1 className="text-2xl font-bold text-slate-800 uppercase tracking-tight leading-none">Suggestion Box</h1>
        <p className="text-xs text-slate-500 font-semibold uppercase mt-2 tracking-wide">Share your ideas to improve the workplace</p>
      </div>

      {/* Submit Form */}
      <form onSubmit={handleSubmit} className="bg-white border border-slate-100 rounded-xl p-6 shadow-sm flex flex-col gap-4">
        <div className="flex items-center gap-2 mb-1">
          <Box className="w-4 h-4 text-blue-500" />
          <span className="text-xs font-bold text-slate-800 uppercase tracking-widest">New Suggestion</span>
        </div>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-xs font-bold text-slate-700 outline-none focus:border-blue-400 transition-all"
          placeholder="Suggestion title..."
          required
        />
        <textarea
          value={suggestion}
          onChange={(e) => setSuggestion(e.target.value)}
          className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-xs font-bold text-slate-700 outline-none focus:border-blue-400 transition-all resize-none"
          rows={3}
          placeholder="Describe your suggestion in detail..."
          required
        ></textarea>
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 text-[10px] font-bold text-slate-500 uppercase tracking-wide cursor-pointer">
            <input type="checkbox" className="w-3.5 h-3.5 rounded border-slate-300 text-blue-600" defaultChecked /> Submit Anonymously
          </label>
          <button type="submit" className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-blue-700 transition-all shadow-sm">
            <Send className="w-3.5 h-3.5" /> Submit
          </button>
        </div>
      </form>

      {/* List */}
      <div className="flex flex-col gap-4">
        <h2 className="text-xs font-bold text-slate-800 uppercase tracking-widest border-b border-slate-200 pb-3">Recent Suggestions</h2>
        {SUGGESTIONS.map((s) => (
          <div key={s.id} className="bg-white border border-slate-100 rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300">
            <div className="flex items-start justify-between mb-2">
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wide">{s.title}</h3>
              <span className={`px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider ${statusColor(s.status)}`}>{s.status}</span>
            </div>
            <p className="text-xs text-slate-500 font-medium leading-relaxed">{s.body}</p>
            <div className="flex items-center gap-6 mt-4">
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1"><User className="w-3 h-3" />{s.author}</span>
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1"><Clock className="w-3 h-3" />{s.time}</span>
              <button className="text-[9px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1 hover:text-blue-600 transition-colors"><ThumbsUp className="w-3 h-3" />{s.likes}</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
