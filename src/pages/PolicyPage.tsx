import React, { useState } from 'react';
import { FileText, ChevronDown, ChevronUp, Shield, Clock, Users, Briefcase, Heart, AlertCircle } from 'lucide-react';

const POLICIES = [
  {
    id: 1, title: 'Leave Policy', icon: Clock, color: 'text-blue-600', bg: 'bg-blue-50',
    summary: 'Guidelines for all types of employee leaves including privilege, sick, casual, and maternity/paternity leave.',
    details: [
      'Privilege Leave: 15 days per year (carry forward up to 30 days)',
      'Sick Leave: 10 days per year (medical certificate required for 3+ consecutive days)',
      'Casual Leave: 8 days per year (max 3 consecutive days)',
      'Maternity Leave: 26 weeks as per statutory requirements',
      'Paternity Leave: 10 working days within 6 months of childbirth',
      'Leave applications must be submitted at least 3 days in advance for planned leaves',
    ],
  },
  {
    id: 2, title: 'Work From Home Policy', icon: Briefcase, color: 'text-emerald-600', bg: 'bg-emerald-50',
    summary: 'Hybrid work model guidelines allowing flexible remote work arrangements.',
    details: [
      'Employees may work from home up to 2 days per week with manager approval',
      'Core collaboration hours: 10 AM – 4 PM (local timezone)',
      'Stable internet connection and dedicated workspace required',
      'All WFH days must be logged in the attendance system',
      'Team meetings and client calls must be attended with video on',
    ],
  },
  {
    id: 3, title: 'Code of Conduct', icon: Shield, color: 'text-violet-600', bg: 'bg-violet-50',
    summary: 'Professional behavior standards and ethical guidelines for all employees.',
    details: [
      'Maintain professionalism in all workplace interactions',
      'Zero tolerance for harassment, discrimination, or bullying',
      'Protect company confidential information and trade secrets',
      'Report any conflicts of interest to HR immediately',
      'Adhere to all applicable laws and industry regulations',
    ],
  },
  {
    id: 4, title: 'Health & Safety Policy', icon: Heart, color: 'text-rose-600', bg: 'bg-rose-50',
    summary: 'Workplace health, safety, and wellness program guidelines.',
    details: [
      'Annual health checkup provided for all permanent employees',
      'Group medical insurance covers employee + 4 dependents',
      'Fire drills conducted quarterly in all office locations',
      'Ergonomic workstation assessment available on request',
      'Mental health counseling via Employee Assistance Program (EAP)',
      '24/7 helpline: +1-800-WELLNESS',
    ],
  },
  {
    id: 5, title: 'Anti-Harassment Policy', icon: AlertCircle, color: 'text-amber-600', bg: 'bg-amber-50',
    summary: 'Zero-tolerance policy for workplace harassment with clear reporting procedures.',
    details: [
      'Sexual harassment, verbal abuse, and intimidation are strictly prohibited',
      'Internal Complaints Committee (ICC) handles all complaints',
      'Complaints can be filed in writing or via the online portal',
      'Investigation completed within 90 days of complaint filing',
      'Strict confidentiality maintained throughout the process',
      'Whistleblower protection for all reporters in good faith',
    ],
  },
  {
    id: 6, title: 'IT & Data Security Policy', icon: Shield, color: 'text-indigo-600', bg: 'bg-indigo-50',
    summary: 'Information security, data protection, and acceptable use of technology.',
    details: [
      'All company devices must have full-disk encryption enabled',
      'Password policy: Minimum 12 characters, changed every 90 days',
      'Two-factor authentication mandatory for all company applications',
      'Personal USB drives prohibited on company machines',
      'Report any security incidents to IT within 1 hour of discovery',
    ],
  },
];

export default function PolicyPage() {
  const [expanded, setExpanded] = useState<number | null>(1);

  return (
    <div className="flex flex-col gap-8 page-transition">
      <div className="border-b border-slate-200 pb-5">
        <h1 className="text-2xl font-bold text-slate-800 uppercase tracking-tight leading-none">Company Policies</h1>
        <p className="text-xs text-slate-500 font-semibold uppercase mt-2 tracking-wide">Official HR policies and guidelines</p>
      </div>

      <div className="flex flex-col gap-4">
        {POLICIES.map((policy) => {
          const Icon = policy.icon;
          const isOpen = expanded === policy.id;
          return (
            <div key={policy.id} className="bg-white border border-slate-100 rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-all duration-300">
              <button
                onClick={() => setExpanded(isOpen ? null : policy.id)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${policy.bg} ${policy.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-800 uppercase tracking-wide">{policy.title}</span>
                    <p className="text-[10px] text-slate-400 font-medium mt-0.5">{policy.summary}</p>
                  </div>
                </div>
                {isOpen ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
              </button>
              {isOpen && (
                <div className="px-6 pb-6 pt-0 animate-fade-in">
                  <div className="border-t border-slate-100 pt-4">
                    <ul className="flex flex-col gap-3">
                      {policy.details.map((detail, i) => (
                        <li key={i} className="flex items-start gap-3 text-xs text-slate-600 font-medium leading-relaxed">
                          <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 shrink-0"></span>
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
