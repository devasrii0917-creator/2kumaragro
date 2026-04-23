import React, { useState } from 'react';
import { User, Mail, Phone, MapPin, Briefcase, Calendar, Shield, FileText, CreditCard, Heart, Globe, GraduationCap, Award, Download, Eye, Upload, Building, Clock, DollarSign, CheckCircle } from 'lucide-react';
import { Tabs } from '../components/Tabs';
import { Table } from '../components/Table';

const PROFILE_TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'general', label: 'General Details' },
  { id: 'job', label: 'Job Details' },
  { id: 'personal', label: 'Personal Info' },
  { id: 'documents', label: 'Documents' },
  { id: 'salary', label: 'Salary Slip' },
];

const sectionCard = "bg-white border border-slate-100 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow";
const labelCls = "text-[9px] font-bold text-slate-400 uppercase tracking-widest";
const valCls = "text-[11px] font-bold text-slate-700 mt-0.5";

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState('overview');

  const renderOverview = () => (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in">
      <div className="md:col-span-1 flex flex-col gap-6">
        <div className={`${sectionCard} flex flex-col items-center text-center`}>
          <div className="w-24 h-24 bg-blue-50 border-4 border-white shadow-lg rounded-full flex items-center justify-center text-blue-600 mb-4">
            <User className="w-12 h-12" />
          </div>
          <h2 className="text-lg font-bold text-slate-800 uppercase tracking-tight">John Doe</h2>
          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">System Administrator</p>
          <span className="mt-2 px-3 py-1 bg-emerald-50 text-emerald-600 text-[9px] font-bold uppercase tracking-widest rounded-full border border-emerald-100">Active</span>
          <div className="mt-6 w-full flex flex-col gap-2">
            <div className="flex items-center gap-3 text-left px-4 py-2 bg-slate-50 rounded-lg">
              <Mail className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-[10px] font-bold text-slate-600">john.doe@kumaragro.com</span>
            </div>
            <div className="flex items-center gap-3 text-left px-4 py-2 bg-slate-50 rounded-lg">
              <Phone className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-[10px] font-bold text-slate-600">+1 555-012-3456</span>
            </div>
            <div className="flex items-center gap-3 text-left px-4 py-2 bg-slate-50 rounded-lg">
              <MapPin className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-[10px] font-bold text-slate-600">New York, USA</span>
            </div>
          </div>
        </div>
      </div>
      <div className="md:col-span-2 flex flex-col gap-6">
        <div className={sectionCard}>
          <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest border-b border-slate-100 pb-4 mb-4">Profile Summary</h3>
          <p className="text-xs text-slate-600 leading-relaxed font-medium">
            Experienced System Administrator with over 8 years in managing enterprise-grade infrastructure. Expert in cloud migrations, security protocols, and employee lifecycle management systems. Certified in AWS Solutions Architecture and ITIL v4 Foundation.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {[
            { label: 'Employee ID', val: 'EMP-2024-001', icon: Briefcase },
            { label: 'Joining Date', val: 'Jan 15, 2020', icon: Calendar },
            { label: 'Department', val: 'IT Operations', icon: Shield },
            { label: 'Work Location', val: 'New York, USA', icon: MapPin },
            { label: 'Reporting To', val: 'David Chen (CTO)', icon: User },
            { label: 'Grade / Band', val: 'L5 — Senior', icon: Award },
          ].map((item, i) => (
            <div key={i} className={`${sectionCard} flex items-center gap-4`}>
              <div className="w-8 h-8 bg-slate-50 rounded flex items-center justify-center text-slate-400">
                <item.icon className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span className={labelCls}>{item.label}</span>
                <span className={valCls}>{item.val}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderGeneral = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
      <div className={sectionCard}>
        <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest border-b border-slate-100 pb-4 mb-5">Basic Information</h3>
        <div className="grid grid-cols-2 gap-5">
          {[
            { label: 'Full Name', val: 'Jonathan Michael Doe' },
            { label: 'Employee Code', val: 'EMP-2024-001' },
            { label: 'Date of Birth', val: 'March 15, 1990' },
            { label: 'Gender', val: 'Male' },
            { label: 'Marital Status', val: 'Married' },
            { label: 'Nationality', val: 'American' },
            { label: 'Blood Group', val: 'O+' },
            { label: 'Religion', val: 'Christian' },
          ].map((f, i) => (
            <div key={i} className="flex flex-col"><span className={labelCls}>{f.label}</span><span className={valCls}>{f.val}</span></div>
          ))}
        </div>
      </div>
      <div className={sectionCard}>
        <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest border-b border-slate-100 pb-4 mb-5">Contact Information</h3>
        <div className="grid grid-cols-1 gap-5">
          {[
            { label: 'Email (Official)', val: 'john.doe@kumaragro.com' },
            { label: 'Email (Personal)', val: 'johndoe90@gmail.com' },
            { label: 'Phone (Primary)', val: '+1 555-012-3456' },
            { label: 'Phone (Emergency)', val: '+1 555-098-7654' },
            { label: 'Current Address', val: '123 Enterprise Dr, Tech Valley, New York, NY 10001' },
            { label: 'Permanent Address', val: '456 Maple Street, Springfield, IL 62704' },
          ].map((f, i) => (
            <div key={i} className="flex flex-col"><span className={labelCls}>{f.label}</span><span className={valCls}>{f.val}</span></div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderJob = () => (
    <div className="flex flex-col gap-6 animate-fade-in">
      <div className={sectionCard}>
        <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest border-b border-slate-100 pb-4 mb-5">Current Position</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {[
            { label: 'Designation', val: 'System Administrator' },
            { label: 'Department', val: 'IT Operations' },
            { label: 'Division', val: 'Technology' },
            { label: 'Grade / Band', val: 'L5 — Senior' },
            { label: 'Employment Type', val: 'Full-Time Permanent' },
            { label: 'Shift', val: 'General (9 AM – 6 PM)' },
            { label: 'Probation Status', val: 'Confirmed' },
            { label: 'Confirmation Date', val: 'Jul 15, 2020' },
          ].map((f, i) => (
            <div key={i} className="flex flex-col"><span className={labelCls}>{f.label}</span><span className={valCls}>{f.val}</span></div>
          ))}
        </div>
      </div>
      <div className={sectionCard}>
        <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest border-b border-slate-100 pb-4 mb-5">Employment History</h3>
        <Table
          headers={['Period', 'Designation', 'Department', 'Type']}
          data={[
            { period: 'Jan 2020 – Present', designation: 'System Administrator', department: 'IT Operations', type: 'Promotion' },
            { period: 'Jun 2018 – Dec 2019', designation: 'Jr. System Admin', department: 'IT Support', type: 'Joining' },
          ]}
          renderRow={(item: any, i: number) => (
            <tr key={i} className="border-b border-slate-50 last:border-none hover:bg-slate-50 transition-colors">
              <td className="px-6 py-4">{item.period}</td>
              <td className="px-6 py-4 uppercase">{item.designation}</td>
              <td className="px-6 py-4">{item.department}</td>
              <td className="px-6 py-4"><span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase ${item.type === 'Promotion' ? 'bg-emerald-50 text-emerald-600' : 'bg-blue-50 text-blue-600'}`}>{item.type}</span></td>
            </tr>
          )}
        />
      </div>
    </div>
  );

  const renderPersonal = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
      <div className={sectionCard}>
        <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest border-b border-slate-100 pb-4 mb-5 flex items-center gap-2"><Heart className="w-3.5 h-3.5 text-rose-400" /> Family Details</h3>
        <Table
          headers={['Name', 'Relation', 'DOB', 'Dependent']}
          data={[
            { name: 'Jane Doe', relation: 'Spouse', dob: 'May 22, 1992', dependent: 'Yes' },
            { name: 'Emily Doe', relation: 'Daughter', dob: 'Aug 10, 2021', dependent: 'Yes' },
            { name: 'Robert Doe', relation: 'Father', dob: 'Dec 03, 1960', dependent: 'No' },
          ]}
          renderRow={(item: any, i: number) => (
            <tr key={i} className="border-b border-slate-50 last:border-none hover:bg-slate-50 transition-colors">
              <td className="px-6 py-3 uppercase">{item.name}</td>
              <td className="px-6 py-3">{item.relation}</td>
              <td className="px-6 py-3">{item.dob}</td>
              <td className="px-6 py-3"><span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase ${item.dependent === 'Yes' ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-500'}`}>{item.dependent}</span></td>
            </tr>
          )}
        />
      </div>
      <div className="flex flex-col gap-6">
        <div className={sectionCard}>
          <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest border-b border-slate-100 pb-4 mb-5 flex items-center gap-2"><GraduationCap className="w-3.5 h-3.5 text-indigo-400" /> Education</h3>
          <div className="flex flex-col gap-4">
            {[
              { degree: 'M.Sc. Computer Science', school: 'MIT — Cambridge, MA', year: '2014 – 2016' },
              { degree: 'B.Sc. Information Technology', school: 'NYU — New York, NY', year: '2010 – 2014' },
            ].map((edu, i) => (
              <div key={i} className="flex flex-col px-4 py-3 bg-slate-50 rounded-lg">
                <span className="text-[10px] font-bold text-slate-700 uppercase">{edu.degree}</span>
                <span className="text-[10px] text-slate-500 font-medium mt-0.5">{edu.school}</span>
                <span className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-1">{edu.year}</span>
              </div>
            ))}
          </div>
        </div>
        <div className={sectionCard}>
          <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest border-b border-slate-100 pb-4 mb-5 flex items-center gap-2"><Globe className="w-3.5 h-3.5 text-teal-400" /> Bank & ID Details</h3>
          <div className="grid grid-cols-1 gap-3">
            {[
              { label: 'PAN Number', val: 'ABCDE1234F' },
              { label: 'Aadhar / SSN', val: '**** **** 7890' },
              { label: 'Bank Name', val: 'Global Enterprise Bank' },
              { label: 'Account No.', val: '**** **** 1234' },
              { label: 'IFSC Code', val: 'GBNK0001234' },
            ].map((f, i) => (
              <div key={i} className="flex justify-between items-center px-4 py-2 bg-slate-50 rounded-lg">
                <span className={labelCls}>{f.label}</span><span className={valCls}>{f.val}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderDocuments = () => (
    <div className="animate-fade-in">
      <div className={sectionCard}>
        <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest border-b border-slate-100 pb-4 mb-5 flex items-center gap-2"><FileText className="w-3.5 h-3.5 text-amber-500" /> Uploaded Documents</h3>
        <Table
          headers={['Document Name', 'Type', 'Uploaded On', 'Status', 'Actions']}
          data={[
            { name: 'Offer Letter', type: 'PDF', date: 'Jan 15, 2020', status: 'Verified' },
            { name: 'PAN Card Copy', type: 'PDF', date: 'Jan 16, 2020', status: 'Verified' },
            { name: 'Aadhar Card', type: 'PDF', date: 'Jan 16, 2020', status: 'Verified' },
            { name: 'Degree Certificate', type: 'PDF', date: 'Jan 18, 2020', status: 'Verified' },
            { name: 'Previous Employer Relieving Letter', type: 'PDF', date: 'Jan 20, 2020', status: 'Pending' },
            { name: 'Address Proof', type: 'JPG', date: 'Feb 02, 2020', status: 'Verified' },
          ]}
          renderRow={(item: any, i: number) => (
            <tr key={i} className="border-b border-slate-50 last:border-none hover:bg-slate-50 transition-colors">
              <td className="px-6 py-4 uppercase">{item.name}</td>
              <td className="px-6 py-4"><span className="px-2 py-0.5 bg-slate-100 text-slate-500 rounded text-[9px] font-bold uppercase">{item.type}</span></td>
              <td className="px-6 py-4">{item.date}</td>
              <td className="px-6 py-4"><span className={`px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider ${item.status === 'Verified' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>{item.status}</span></td>
              <td className="px-6 py-4 flex gap-2">
                <button className="p-1.5 hover:bg-slate-100 rounded transition-colors text-slate-400 hover:text-blue-600"><Eye className="w-3.5 h-3.5" /></button>
                <button className="p-1.5 hover:bg-slate-100 rounded transition-colors text-slate-400 hover:text-blue-600"><Download className="w-3.5 h-3.5" /></button>
              </td>
            </tr>
          )}
        />
        <button className="mt-4 flex items-center gap-2 px-4 py-2.5 border border-dashed border-slate-300 rounded-lg text-[10px] font-bold text-slate-500 uppercase tracking-widest hover:border-blue-400 hover:text-blue-600 transition-all w-full justify-center">
          <Upload className="w-3.5 h-3.5" /> Upload New Document
        </button>
      </div>
    </div>
  );

  const renderSalaryTab = () => (
    <div className="animate-fade-in">
      <div className={sectionCard}>
        <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest border-b border-slate-100 pb-4 mb-5 flex items-center gap-2"><DollarSign className="w-3.5 h-3.5 text-emerald-500" /> Salary Slip History</h3>
        <Table
          headers={['Month', 'Gross', 'Deductions', 'Net Pay', 'Status', 'Actions']}
          data={[
            { month: 'March 2026', gross: '$ 7,900.00', deductions: '$ 1,540.00', net: '$ 6,360.00', status: 'Paid' },
            { month: 'February 2026', gross: '$ 7,900.00', deductions: '$ 1,540.00', net: '$ 6,360.00', status: 'Paid' },
            { month: 'January 2026', gross: '$ 7,900.00', deductions: '$ 1,540.00', net: '$ 6,360.00', status: 'Paid' },
            { month: 'December 2025', gross: '$ 7,900.00', deductions: '$ 1,540.00', net: '$ 6,360.00', status: 'Paid' },
            { month: 'November 2025', gross: '$ 7,900.00', deductions: '$ 1,540.00', net: '$ 6,360.00', status: 'Paid' },
          ]}
          renderRow={(item: any, i: number) => (
            <tr key={i} className="border-b border-slate-50 last:border-none hover:bg-slate-50 transition-colors">
              <td className="px-6 py-4 uppercase">{item.month}</td>
              <td className="px-6 py-4">{item.gross}</td>
              <td className="px-6 py-4 text-rose-600">{item.deductions}</td>
              <td className="px-6 py-4 font-black">{item.net}</td>
              <td className="px-6 py-4"><span className="inline-flex items-center gap-1 px-2.5 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[9px] font-bold uppercase"><CheckCircle className="w-3 h-3" />{item.status}</span></td>
              <td className="px-6 py-4"><button className="text-[9px] font-bold text-blue-600 uppercase hover:underline">Download</button></td>
            </tr>
          )}
        />
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview': return renderOverview();
      case 'general': return renderGeneral();
      case 'job': return renderJob();
      case 'personal': return renderPersonal();
      case 'documents': return renderDocuments();
      case 'salary': return renderSalaryTab();
      default: return null;
    }
  };

  return (
    <div className="flex flex-col gap-6 page-transition">
      <div className="border-b border-slate-200 pb-5">
        <h1 className="text-2xl font-bold text-slate-800 uppercase tracking-tight leading-none">Employee Profile</h1>
        <p className="text-xs text-slate-500 font-semibold uppercase mt-2 tracking-wide">Manage your professional information</p>
      </div>
      <Tabs tabs={PROFILE_TABS} activeTab={activeTab} onTabChange={setActiveTab} />
      <div className="min-h-[400px]">
        {renderTabContent()}
      </div>
    </div>
  );
}
