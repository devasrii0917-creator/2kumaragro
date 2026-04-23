import React, { useState } from 'react';
import { MessageSquare, ThumbsUp, Clock, User, Send } from 'lucide-react';

const THREADS = [
  { id: 1, author: 'Alice Johnson', avatar: 'AJ', color: 'from-rose-100 to-rose-50 text-rose-700', title: 'Best practices for remote work productivity', body: 'What tools and routines have worked best for you while working remotely? I find time-blocking very effective.', time: '2 hours ago', replies: 8, likes: 15 },
  { id: 2, author: 'Brian Williams', avatar: 'BW', color: 'from-blue-100 to-blue-50 text-blue-700', title: 'Upcoming office renovation schedule', body: 'The 3rd floor will be under renovation starting next month. Please plan accordingly for any relocations.', time: '5 hours ago', replies: 3, likes: 7 },
  { id: 3, author: 'Catherine Lee', avatar: 'CL', color: 'from-violet-100 to-violet-50 text-violet-700', title: 'Team lunch suggestions for Friday', body: "Let's vote on where to go for the team lunch this Friday! Drop your suggestions below.", time: '1 day ago', replies: 12, likes: 22 },
  { id: 4, author: 'Daniel Park', avatar: 'DP', color: 'from-amber-100 to-amber-50 text-amber-700', title: 'New design system components released', body: 'The v2.0 of our internal design system is now live. Check the updated Figma library and component docs.', time: '2 days ago', replies: 5, likes: 18 },
];

export default function ForumPage() {
  const [newPost, setNewPost] = useState('');

  return (
    <div className="flex flex-col gap-8 page-transition">
      <div className="border-b border-slate-200 pb-5">
        <h1 className="text-2xl font-bold text-slate-800 uppercase tracking-tight leading-none">Discussion Forum</h1>
        <p className="text-xs text-slate-500 font-semibold uppercase mt-2 tracking-wide">Share ideas and engage with colleagues</p>
      </div>

      {/* New Post */}
      <div className="bg-white border border-slate-100 rounded-xl p-5 shadow-sm">
        <div className="flex gap-4">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-blue-50 border border-blue-200 rounded-full flex items-center justify-center text-xs text-blue-700 font-bold shrink-0">JD</div>
          <div className="flex-1">
            <textarea
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 text-xs font-bold text-slate-700 outline-none focus:border-blue-400 transition-all resize-none"
              rows={3}
              placeholder="Start a new discussion..."
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
            ></textarea>
            <div className="flex justify-end mt-3">
              <button 
                onClick={() => setNewPost('')}
                className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-blue-700 transition-all shadow-sm"
              >
                <Send className="w-3.5 h-3.5" /> Post Discussion
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Threads */}
      <div className="flex flex-col gap-4">
        {THREADS.map((thread) => (
          <div key={thread.id} className="bg-white border border-slate-100 rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer group">
            <div className="flex gap-4">
              <div className={`w-10 h-10 bg-gradient-to-br ${thread.color} border rounded-full flex items-center justify-center text-xs font-bold shrink-0`}>
                {thread.avatar}
              </div>
              <div className="flex-1 flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-800 uppercase tracking-wide group-hover:text-blue-700 transition-colors">{thread.title}</span>
                </div>
                <p className="text-xs text-slate-500 font-medium leading-relaxed">{thread.body}</p>
                <div className="flex items-center gap-6 mt-2">
                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1"><User className="w-3 h-3" />{thread.author}</span>
                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1"><Clock className="w-3 h-3" />{thread.time}</span>
                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1"><MessageSquare className="w-3 h-3" />{thread.replies} replies</span>
                  <button className="text-[9px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1 hover:text-blue-600 transition-colors"><ThumbsUp className="w-3 h-3" />{thread.likes}</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
