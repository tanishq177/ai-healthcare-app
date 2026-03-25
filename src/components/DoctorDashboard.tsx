import React from 'react';
import { Users, AlertTriangle, Activity, BrainCircuit, ExternalLink, ShieldCheck, Download, Search } from 'lucide-react';
import { motion } from 'framer-motion';

const alerts = [
  { id: 1, name: "Maria Garcia", urgency: "High", condition: "Myocardial Infarction", confidence: 91, time: "10 mins ago", status: "Waiting" },
  { id: 2, name: "Robert Chen", urgency: "Medium", condition: "Acute Bronchitis", confidence: 82, time: "1 hour ago", status: "Assessed" },
  { id: 3, name: "Sarah Johnson", urgency: "Low", condition: "Migraine", confidence: 76, time: "3 hours ago", status: "Discharged" },
  { id: 4, name: "James Wilson", urgency: "High", condition: "Appendicitis", confidence: 88, time: "Just now", status: "Waiting" }
];

export default function DoctorDashboard() {
  const getBadgeColor = (urgency: string) => {
    if (urgency === 'High') return 'bg-red-50 text-red-700 border-red-200';
    if (urgency === 'Medium') return 'bg-yellow-50 text-yellow-700 border-yellow-200';
    return 'bg-green-50 text-green-700 border-green-200';
  };

  return (
    <div className="p-4 md:p-8 font-sans max-w-7xl mx-auto animate-in fade-in zoom-in-95 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div>
          <h1 className="text-3xl lg:text-4xl font-black text-gray-900 tracking-tight flex items-center gap-3">
             <BrainCircuit className="w-10 h-10 text-indigo-600 bg-indigo-50 p-2 rounded-xl" /> 
             Diagnostic Intelligence Center
          </h1>
          <p className="text-gray-500 mt-2 font-medium flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-green-500" /> HIPAA Compliant Real-time AI Triage
          </p>
        </div>
        <div className="flex gap-3">
           <div className="relative">
             <Search className="w-4 h-4 absolute left-3 top-3.5 text-gray-400" />
             <input type="text" placeholder="Find patient..." className="pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none text-sm font-medium w-full md:w-64 bg-white" />
           </div>
           <button className="bg-white border border-gray-200 shadow-sm px-4 py-2.5 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50 flex items-center gap-2 transition-all hover:shadow">
             <Download className="w-4 h-4" /> Report
           </button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {[
          { label: "Critical Alerts", value: "4", icon: AlertTriangle, color: "text-red-600", bg: "bg-red-50", trend: "↑ 2" },
          { label: "AI Assessments (24h)", value: "128", icon: Activity, color: "text-blue-600", bg: "bg-blue-50", trend: "↑ 14%" },
          { label: "Active Patients", value: "34", icon: Users, color: "text-indigo-600", bg: "bg-indigo-50", trend: "Stable" },
          { label: "Avg. Triage Time", value: "2.4m", icon: BrainCircuit, color: "text-emerald-600", bg: "bg-emerald-50", trend: "↓ 1.2m" }
        ].map((kpi, idx) => (
          <motion.div 
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.1 }}
            key={idx} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center justify-between group hover:shadow-md transition-all hover:-translate-y-1"
          >
            <div>
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-1">{kpi.label}</h3>
              <div className="flex items-end gap-3">
                 <p className={[kpi.color, "text-3xl font-black"].join(" ")}>{kpi.value}</p>
                 <span className="text-xs font-bold text-gray-400 mb-1">{kpi.trend}</span>
              </div>
            </div>
            <div className={[kpi.bg, kpi.color, "p-4 rounded-2xl group-hover:scale-110 transition-transform"].join(" ")}>
              <kpi.icon className="w-6 h-6" />
            </div>
          </motion.div>
        ))}
      </div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
        className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden"
      >
        <div className="px-8 py-6 border-b border-gray-50 flex justify-between items-center bg-gray-50/50">
           <h3 className="font-extrabold text-gray-800 text-lg flex items-center gap-2">
             <AlertTriangle className="w-5 h-5 text-red-500" /> Priority Triage Queue
           </h3>
           <span className="bg-white px-3 py-1 rounded-full border border-gray-200 text-xs font-bold text-gray-500 shadow-sm">
             Live Updates Active
           </span>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="bg-white text-left text-xs font-bold text-gray-400 uppercase tracking-widest">
                <th className="px-8 py-5 border-b border-gray-50">Patient Details</th>
                <th className="px-8 py-5 border-b border-gray-50">Predicted Condition</th>
                <th className="px-8 py-5 border-b border-gray-50">AI Confidence</th>
                <th className="px-8 py-5 border-b border-gray-50">Risk Level</th>
                <th className="px-8 py-5 border-b border-gray-50">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50/80">
              {alerts.map((a, i) => (
                <motion.tr 
                  initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + i * 0.1 }}
                  key={a.id} className="hover:bg-blue-50/30 transition-colors group"
                >
                  <td className="px-8 py-5 whitespace-nowrap">
                    <div className="font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">{a.name}</div>
                    <div className="text-xs text-gray-400 font-medium mt-0.5">{a.time} • <span className={a.status === 'Waiting' ? 'text-orange-500' : ''}>{a.status}</span></div>
                  </td>
                  <td className="px-8 py-5 font-bold text-gray-700">{a.condition}</td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-20 h-2 bg-gray-100 rounded-full overflow-hidden">
                         <div className="h-full bg-indigo-500 rounded-full" style={{ width: a.confidence + '%' }}></div>
                      </div>
                      <span className="text-sm font-extrabold text-gray-600">{a.confidence}%</span>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <span className={["px-3 py-1.5 rounded-xl text-xs font-black border", getBadgeColor(a.urgency)].join(" ")}>
                      {a.urgency}
                    </span>
                  </td>
                  <td className="px-8 py-5">
                    <button className="flex items-center gap-1.5 text-indigo-600 hover:text-indigo-800 text-sm font-bold bg-indigo-50 hover:bg-indigo-100 px-4 py-2 rounded-xl transition-all">
                      Review <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
