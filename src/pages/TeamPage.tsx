import React from 'react';
import { Users, Mail, Phone, MapPin, Briefcase } from 'lucide-react';

const TEAM_MEMBERS = [
  { name: 'Alice Johnson', role: 'Sr. Frontend Developer', dept: 'Engineering', email: 'alice.j@kumaragro.com', phone: '+1 555-111-2222', location: 'New York', avatar: 'AJ', color: 'from-rose-100 to-rose-50 border-rose-200 text-rose-700' },
  { name: 'Brian Williams', role: 'DevOps Engineer', dept: 'IT Operations', email: 'brian.w@kumaragro.com', phone: '+1 555-333-4444', location: 'Chicago', avatar: 'BW', color: 'from-blue-100 to-blue-50 border-blue-200 text-blue-700' },
  { name: 'Catherine Lee', role: 'QA Lead', dept: 'Quality Assurance', email: 'cat.lee@kumaragro.com', phone: '+1 555-555-6666', location: 'San Francisco', avatar: 'CL', color: 'from-violet-100 to-violet-50 border-violet-200 text-violet-700' },
  { name: 'Daniel Park', role: 'UI/UX Designer', dept: 'Design', email: 'daniel.p@kumaragro.com', phone: '+1 555-777-8888', location: 'New York', avatar: 'DP', color: 'from-amber-100 to-amber-50 border-amber-200 text-amber-700' },
  { name: 'Eva Martinez', role: 'Backend Developer', dept: 'Engineering', email: 'eva.m@kumaragro.com', phone: '+1 555-999-0000', location: 'Austin', avatar: 'EM', color: 'from-emerald-100 to-emerald-50 border-emerald-200 text-emerald-700' },
  { name: 'Frank Chen', role: 'Data Analyst', dept: 'Analytics', email: 'frank.c@kumaragro.com', phone: '+1 555-222-3333', location: 'Seattle', avatar: 'FC', color: 'from-indigo-100 to-indigo-50 border-indigo-200 text-indigo-700' },
];

export default function TeamPage() {
  return (
    <div className="flex flex-col gap-8 page-transition">
      <div className="border-b border-slate-200 pb-5 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 uppercase tracking-tight leading-none">My Team</h1>
          <p className="text-xs text-slate-500 font-semibold uppercase mt-2 tracking-wide">Team members reporting to you</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-lg">
          <Users className="w-4 h-4 text-blue-600" />
          <span className="text-[10px] font-bold text-blue-700 uppercase tracking-widest">{TEAM_MEMBERS.length} Members</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {TEAM_MEMBERS.map((member, i) => (
          <div key={i} className="bg-white border border-slate-100 rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col gap-4 group cursor-pointer">
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 bg-gradient-to-br ${member.color} border shadow-sm rounded-full flex items-center justify-center text-sm font-bold`}>
                {member.avatar}
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-slate-800 uppercase tracking-tight group-hover:text-blue-700 transition-colors">{member.name}</span>
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{member.role}</span>
              </div>
            </div>
            <div className="flex flex-col gap-2 pt-3 border-t border-slate-100">
              <div className="flex items-center gap-2 text-[10px] text-slate-500 font-medium">
                <Briefcase className="w-3 h-3 text-slate-400" />{member.dept}
              </div>
              <div className="flex items-center gap-2 text-[10px] text-slate-500 font-medium">
                <Mail className="w-3 h-3 text-slate-400" />{member.email}
              </div>
              <div className="flex items-center gap-2 text-[10px] text-slate-500 font-medium">
                <Phone className="w-3 h-3 text-slate-400" />{member.phone}
              </div>
              <div className="flex items-center gap-2 text-[10px] text-slate-500 font-medium">
                <MapPin className="w-3 h-3 text-slate-400" />{member.location}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
