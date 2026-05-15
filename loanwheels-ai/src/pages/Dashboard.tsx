import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Wallet, Calendar, TrendingUp, AlertCircle, FileText, Download } from 'lucide-react';
import api from '../lib/api';

export default function Dashboard() {
  const [user, setUser] = useState<any>(null);
  const [loans, setLoans] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('user') || '{}');
    setUser(userData);
    fetchLoans(userData.id);
  }, []);

  const fetchLoans = async (userId: string) => {
    try {
      const { data } = await api.get(`/loans/${userId}`);
      setLoans(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-12 pb-20">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">System Console</h1>
          <p className="text-[#141414]/50">Welcome back, {user?.name}. Here's your portfolio overview.</p>
        </div>
        <div className="flex gap-2">
          <button className="px-5 py-2 bg-white border border-[#141414]/10 rounded-full text-sm font-medium flex items-center gap-2">
            <Download className="w-4 h-4" /> Export Data
          </button>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: "Active Loans", value: loans.length, icon: <Wallet />, color: "bg-blue-500" },
          { label: "Pending Services", value: 0, icon: <Calendar />, color: "bg-amber-500" },
          { label: "Eligibility Score", value: "85/100", icon: <TrendingUp />, color: "bg-green-500" },
          { label: "Next Payment", value: "May 24", icon: <AlertCircle />, color: "bg-red-500" },
        ].map((stat, i) => (
          <div key={i} className="p-6 bg-white border border-[#141414]/5 rounded-3xl">
            <div className={`w-10 h-10 ${stat.color} text-white rounded-xl flex items-center justify-center mb-4`}>
              {stat.icon}
            </div>
            <div className="text-xs uppercase tracking-widest font-bold text-[#141414]/40 mb-1">{stat.label}</div>
            <div className="text-2xl font-bold">{stat.value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content: Recent Loans */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white border border-[#141414]/5 rounded-[32px] p-8">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-xl font-bold">Active Loan Applications</h2>
              <button className="text-sm font-bold text-[#141414]/40 hover:text-[#141414]">View All</button>
            </div>
            {loading ? (
              <div className="text-center py-12 text-[#141414]/40 font-mono">Loading telemetry...</div>
            ) : loans.length === 0 ? (
              <div className="text-center py-12 bg-[#F5F5F5] rounded-2xl border-2 border-dashed border-[#141414]/5">
                <FileText className="w-12 h-12 mx-auto mb-4 text-[#141414]/10" />
                <p className="text-[#141414]/40 font-medium">No active loan applications found.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {loans.map((loan) => (
                  <div key={loan.id} className="p-4 bg-[#F5F5F5] rounded-2xl flex items-center justify-between border border-transparent hover:border-[#141414]/10 transition-all">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center">
                        <Car className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="font-bold">{loan.vehicleModel}</div>
                        <div className="text-xs text-[#141414]/40 font-medium uppercase tracking-wider">${loan.amount} • {loan.tenor} Months</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <div className={`text-xs font-black uppercase tracking-widest ${loan.status === 'APPROVED' ? 'text-green-600' : 'text-amber-600'}`}>
                          {loan.status}
                        </div>
                        <div className="text-[10px] text-[#141414]/40 font-mono">ID: {loan.id.slice(-6)}</div>
                      </div>
                      <button className="p-2 hover:bg-white rounded-lg"><Download className="w-4 h-4" /></button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Sidebar: Service Status */}
        <div className="space-y-8">
          <div className="bg-[#141414] text-white p-8 rounded-[32px] overflow-hidden relative group">
             <div className="relative z-10">
               <h3 className="text-xl font-bold mb-2">Service Reminders</h3>
               <p className="text-white/60 text-sm mb-6">Stay up to date with your vehicle maintenance schedule.</p>
               <button className="w-full bg-white text-[#141414] py-3 rounded-2xl font-bold text-sm">Book Service Now</button>
             </div>
             <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:scale-110 transition-transform duration-500">
               <Calendar className="w-32 h-32" />
             </div>
          </div>

          <div className="bg-white border border-[#141414]/5 rounded-[32px] p-8">
            <h3 className="text-lg font-bold mb-6 italic serif">Payment Calendar</h3>
            <div className="space-y-4">
              {[
                { date: "May 24", label: "EMI Payment", status: "Due" },
                { date: "Jun 24", label: "EMI Payment", status: "Upcoming" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 border-b border-[#141414]/5 pb-4 last:border-0 last:pb-0">
                  <div className="w-12 h-12 bg-[#F5F5F5] rounded-xl flex flex-col items-center justify-center">
                    <span className="text-[10px] font-bold uppercase text-[#141414]/40">{item.date.split(' ')[0]}</span>
                    <span className="text-lg font-black leading-none">{item.date.split(' ')[1]}</span>
                  </div>
                  <div>
                    <div className="text-sm font-bold">{item.label}</div>
                    <div className="text-[10px] font-bold uppercase tracking-widest text-[#141414]/40">{item.status}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Car(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9C2.1 11.6 2 12.1 2 12.6V16c0 .6.4 1 1 1h2" />
      <circle cx="7" cy="17" r="2" />
      <path d="M9 17h6" />
      <circle cx="17" cy="17" r="2" />
    </svg>
  );
}
