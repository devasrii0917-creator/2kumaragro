import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Search, Bell, Menu, User, Clock, FileSpreadsheet, MessageSquare, Users, Calendar, Box, PieChart, X } from 'lucide-react';
import { Sidebar } from './Sidebar';

const TOP_NAV_ITEMS = [
  { name: 'Home', path: '/dashboard' },
  { name: 'Profile', path: '/profile' },
  { name: 'ESS', path: '/ess' },
  { name: 'LMS', path: '/leave' },
  { name: 'PMS', path: '/pms' },
  { name: 'About', path: '/about' },
  { name: 'Policy', path: '/policy' },
];

const SIDEBAR_ITEMS = [
  { name: 'Profile', path: '/profile', icon: User },
  { name: 'Attendance', path: '/attendance', icon: Clock },
  { name: 'Salary Slip', path: '/salary', icon: FileSpreadsheet },
  { name: 'Suggestion Box', path: '/suggestions', icon: Box },
  { name: 'Discussion Forum', path: '/forum', icon: MessageSquare },
  { name: 'Opinion Poll', path: '/polls', icon: PieChart },
  { name: 'Leave', path: '/leave', icon: Calendar },
  { name: 'My Team', path: '/team', icon: Users },
];

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showProgress, setShowProgress] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setShowProgress(true);
    const timer = setTimeout(() => setShowProgress(false), 500);
    setMobileMenuOpen(false);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans text-slate-800">
      {/* Top loading bar */}
      {showProgress && (
        <div className="fixed top-0 left-0 right-0 z-[300] h-0.5">
          <div className="h-full bg-blue-600 rounded-r-full" style={{ animation: 'progressBar 0.5s ease-out forwards' }}></div>
          <style>{`@keyframes progressBar { from { width: 0%; } to { width: 100%; } }`}</style>
        </div>
      )}

      {/* Top Navigation Bar */}
      <header className="fixed top-0 left-0 right-0 h-14 bg-white shadow-sm border-b border-slate-200 z-50 flex items-center justify-between px-6 font-sans transition-all duration-200">
        <div className="flex items-center gap-6 h-full">
          <Link to="/dashboard" className="text-sm font-bold text-blue-700 uppercase tracking-widest border-r border-slate-200 pr-6 flex items-center h-full">
            <span className="bg-gradient-to-r from-blue-700 to-indigo-600 bg-clip-text text-transparent">HR Portal</span>
          </Link>
          <nav className="hidden lg:flex items-center h-full gap-1">
            {TOP_NAV_ITEMS.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) => 
                  `relative h-full px-4 flex items-center text-xs font-semibold uppercase tracking-wide transition-all duration-200 ${
                    isActive 
                      ? 'text-blue-700 bg-blue-50/50' 
                      : 'text-slate-500 hover:text-blue-600 hover:bg-slate-50'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.name}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 rounded-t-full"></span>
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-4 h-full">
          <div className="hidden sm:flex items-center pr-4 border-r border-slate-200 gap-1 h-8">
            <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-slate-50 rounded-full transition-colors duration-200">
              <Search className="w-4 h-4" />
            </button>
            <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-slate-50 rounded-full relative transition-colors duration-200">
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 border border-white rounded-full"></span>
            </button>
          </div>
          <div className="flex items-center gap-3 pl-2 cursor-pointer group">
            <div className="text-right hidden sm:block">
              <div className="text-xs font-bold text-slate-800 leading-none group-hover:text-blue-700 transition-colors duration-200">J. DOE</div>
              <div className="text-[10px] text-slate-500 font-medium uppercase tracking-wider mt-1">System Admin</div>
            </div>
            <div className="w-8 h-8 bg-gradient-to-br from-blue-100 to-blue-50 border border-blue-200 shadow-sm rounded-full flex items-center justify-center text-xs text-blue-700 font-bold group-hover:shadow-md group-hover:border-blue-300 transition-all duration-200">
              JD
            </div>
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      <div className="flex pt-14 h-screen overflow-hidden">
        {/* Left Sidebar */}
        <Sidebar items={SIDEBAR_ITEMS} />

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 z-40 bg-white pt-14 animate-fade-in">
             <div className="flex flex-col p-6 gap-4">
                {SIDEBAR_ITEMS.map((item) => (
                  <NavLink
                    key={item.name}
                    to={item.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) => 
                      `flex items-center gap-3 px-4 py-3 text-sm font-semibold uppercase tracking-wide rounded-lg ${
                        isActive ? 'bg-blue-50 text-blue-700' : 'text-slate-500'
                      }`
                    }
                  >
                    <item.icon className="w-4 h-4" />
                    {item.name}
                  </NavLink>
                ))}
             </div>
          </div>
        )}

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-6 lg:p-8 bg-slate-50">
          <div className="max-w-6xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};
