import React from 'react';
import { Building, MapPin, Phone, Mail, Globe, Users, Award, Calendar } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="flex flex-col gap-8 page-transition">
      <div className="border-b border-slate-200 pb-5">
        <h1 className="text-2xl font-bold text-slate-800 uppercase tracking-tight leading-none">About Company</h1>
        <p className="text-xs text-slate-500 font-semibold uppercase mt-2 tracking-wide">Kumar Agro Exports — Company Profile</p>
      </div>

      {/* Company Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-xl p-8 text-white shadow-md">
        <div className="flex items-center gap-5 mb-4">
          <div className="w-14 h-14 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center border border-white/30">
            <Building className="w-7 h-7" />
          </div>
          <div>
            <h2 className="text-xl font-black tracking-tight uppercase">Kumar Agro Exports</h2>
            <p className="text-[10px] text-blue-200 font-bold uppercase tracking-widest mt-1">Established 1998 — Global Agribusiness Leader</p>
          </div>
        </div>
        <p className="text-xs text-blue-100 leading-relaxed font-medium max-w-3xl">
          Kumar Agro Exports is a leading global agribusiness company with operations spanning across 12 countries. We specialize in agricultural exports, processing, and sustainable farming solutions. With over 2,500 employees worldwide, we are committed to innovation, quality, and community development.
        </p>
      </div>

      {/* Key Facts */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Founded', val: '1998', icon: Calendar, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Employees', val: '2,500+', icon: Users, color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: 'Global Offices', val: '12 Countries', icon: Globe, color: 'text-violet-600', bg: 'bg-violet-50' },
          { label: 'Industry Awards', val: '28', icon: Award, color: 'text-amber-600', bg: 'bg-amber-50' },
        ].map((fact, i) => {
          const Icon = fact.icon;
          return (
            <div key={i} className="bg-white border border-slate-100 rounded-xl p-5 shadow-sm flex flex-col gap-3">
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${fact.bg} ${fact.color}`}><Icon className="w-4 h-4" /></div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{fact.label}</span>
              <span className="text-xl font-black text-slate-800 tracking-tighter">{fact.val}</span>
            </div>
          );
        })}
      </div>

      {/* Mission & Contact */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-100 rounded-xl p-6 shadow-sm">
          <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest border-b border-slate-100 pb-4 mb-4">Our Mission</h3>
          <p className="text-xs text-slate-600 leading-relaxed font-medium mb-4">
            To be the world's most trusted agribusiness partner by delivering superior quality agricultural products while promoting sustainable farming practices and empowering rural communities.
          </p>
          <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest border-b border-slate-100 pb-4 mb-4 mt-6">Our Values</h3>
          <div className="flex flex-wrap gap-2">
            {['Integrity', 'Innovation', 'Sustainability', 'Excellence', 'Community', 'Transparency'].map((v) => (
              <span key={v} className="px-3 py-1.5 bg-slate-50 border border-slate-100 rounded-lg text-[10px] font-bold text-slate-600 uppercase tracking-widest">{v}</span>
            ))}
          </div>
        </div>
        <div className="bg-white border border-slate-100 rounded-xl p-6 shadow-sm">
          <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest border-b border-slate-100 pb-4 mb-4">Contact Information</h3>
          <div className="flex flex-col gap-4">
            {[
              { icon: Building, label: 'Headquarters', val: '123 Business Avenue, Suite 400, Tech District, NY 10001' },
              { icon: Phone, label: 'Phone', val: '+1 (555) 123-4567' },
              { icon: Mail, label: 'Email', val: 'info@kumaragro.com' },
              { icon: Globe, label: 'Website', val: 'www.kumaragro.com' },
              { icon: MapPin, label: 'Regional Offices', val: 'New York, London, Singapore, Dubai, Mumbai, Sydney' },
            ].map((c, i) => {
              const Icon = c.icon;
              return (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-slate-50 rounded flex items-center justify-center text-slate-400 shrink-0 mt-0.5"><Icon className="w-3.5 h-3.5" /></div>
                  <div className="flex flex-col">
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{c.label}</span>
                    <span className="text-[10px] font-bold text-slate-700 mt-0.5">{c.val}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
