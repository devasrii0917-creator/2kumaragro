import { Routes, Route, Navigate } from 'react-router-dom';
import { Check } from 'lucide-react';
import { Layout } from './components/Layout';
import { useAppContext } from './context/AppContext';
import DashboardPage from './pages/DashboardPage';
import ProfilePage from './pages/ProfilePage';
import LeavePage from './pages/LeavePage';
import SalarySlipPage from './pages/SalarySlipPage';
import AttendancePage from './pages/AttendancePage';
import TeamPage from './pages/TeamPage';
import ForumPage from './pages/ForumPage';
import SuggestionBoxPage from './pages/SuggestionBoxPage';
import PollsPage from './pages/PollsPage';
import ESSPage from './pages/ESSPage';
import PMSPage from './pages/PMSPage';
import AboutPage from './pages/AboutPage';
import PolicyPage from './pages/PolicyPage';

export default function App() {
  const { toast } = useAppContext();

  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/attendance" element={<AttendancePage />} />
        <Route path="/leave" element={<LeavePage />} />
        <Route path="/salary" element={<SalarySlipPage />} />
        <Route path="/forum" element={<ForumPage />} />
        <Route path="/team" element={<TeamPage />} />
        <Route path="/ess" element={<ESSPage />} />
        <Route path="/pms" element={<PMSPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/policy" element={<PolicyPage />} />
        <Route path="/suggestions" element={<SuggestionBoxPage />} />
        <Route path="/polls" element={<PollsPage />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>

      {/* Global Toast */}
      <div
        className={`fixed bottom-6 right-6 z-[200] flex items-center gap-3 bg-slate-900 text-white px-5 py-3.5 rounded-xl shadow-2xl transition-all duration-300 ${
          toast.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <Check className={`w-4 h-4 shrink-0 ${toast.type === 'success' ? 'text-emerald-400' : 'text-rose-400'}`} />
        <span className="text-[11px] font-bold uppercase tracking-widest">{toast.message}</span>
      </div>
    </Layout>
  );
}
