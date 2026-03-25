import React, { useState } from 'react';
import SymptomChecker from './components/SymptomChecker';
import DoctorDashboard from './components/DoctorDashboard';
import { HeartPulse, User, Activity } from 'lucide-react';

function App() {
  const [view, setView] = useState<'patient' | 'doctor'>('patient');

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans selection:bg-indigo-100 selection:text-indigo-900 text-slate-900">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100 supports-[backdrop-filter]:bg-white/60">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3 group cursor-pointer" onClick={() => setView('patient')}>
            <div className="w-10 h-10 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-200 group-hover:scale-105 transition-transform">
              <HeartPulse className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-black bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 tracking-tight">
              Aegis <span className="font-medium text-gray-400">Health</span>
            </span>
          </div>
          <div className="flex bg-gray-100/80 p-1 rounded-2xl border border-gray-100">
            <button 
              onClick={() => setView('patient')}
              className={["flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all shadow-sm focus:outline-none", view === 'patient' ? 'bg-white text-indigo-600 shadow-sm border border-gray-200/50' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-200/50'].join(' ')}
            >
              <User className="w-4 h-4" /> Patient Portal
            </button>
            <button 
              onClick={() => setView('doctor')}
              className={["flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all shadow-sm focus:outline-none", view === 'doctor' ? 'bg-white text-indigo-600 shadow-sm border border-gray-200/50' : 'text-gray-500 hover:text-gray-900 hover:bg-gray-200/50'].join(' ')}
            >
              <Activity className="w-4 h-4" /> Provider AI
            </button>
          </div>
        </div>
      </nav>

      <main className="pt-28 pb-20 fade-in duration-500">
        <div className="px-4">
          {view === 'patient' ? <SymptomChecker /> : <DoctorDashboard />}
        </div>
      </main>
      
      <div className="fixed top-[-20%] left-[-10%] w-[50%] h-[50%] bg-indigo-200/40 rounded-full blur-3xl -z-10 mix-blend-multiply opacity-50" />
      <div className="fixed bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-blue-200/40 rounded-full blur-3xl -z-10 mix-blend-multiply opacity-50" />
    </div>
  );
}

export default App;
