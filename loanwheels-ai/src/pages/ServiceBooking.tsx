import { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Wrench, Clock, CheckCircle2, Loader2, AlertTriangle } from 'lucide-react';
import api from '../lib/api';

export default function ServiceBooking() {
  const [formData, setFormData] = useState({
    vehicleModel: '',
    serviceType: 'Routine Maintenance',
    bookingDate: '',
    timeSlot: '10:00'
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      await api.post('/services', { ...formData, userId: user.id });
      setSubmitted(true);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="max-w-md mx-auto pt-20 text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-12 rounded-[40px] border border-[#141414]/5 shadow-xl"
        >
          <div className="w-16 h-16 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-bold mb-4">Service Scheduled!</h2>
          <p className="text-[#141414]/60 mb-8">Your appointment is confirmed for {formData.bookingDate} at {formData.timeSlot}.</p>
          <button 
             onClick={() => window.location.href = '/dashboard'}
             className="w-full bg-[#141414] text-white py-4 rounded-2xl font-bold"
          >
            Back to Dashboard
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-12">
      <div className="flex flex-col md:flex-row gap-12">
        <div className="flex-1 space-y-8">
          <div>
            <h1 className="text-5xl font-black tracking-tight mb-4">Book Service</h1>
            <p className="text-[#141414]/40 text-lg">Schedule your vehicle maintenance with our certified service centers.</p>
          </div>

          <div className="bg-[#141414] text-white p-8 rounded-[32px] space-y-6">
            <div className="flex items-center gap-4">
               <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
                 <AlertTriangle className="w-5 h-5 text-amber-400" />
               </div>
               <div>
                 <h3 className="font-bold">Maintenance Tip</h3>
                 <p className="text-white/60 text-xs">Regular oil changes every 5,000 miles can increase engine life by 30%.</p>
               </div>
            </div>
            <div className="flex gap-2">
               {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((day) => (
                 <div key={day} className="flex-1 text-center p-3 bg-white/5 rounded-xl border border-white/10">
                   <div className="text-[10px] uppercase font-bold text-white/40">{day}</div>
                   <div className="text-sm font-bold">Open</div>
                 </div>
               ))}
            </div>
          </div>
        </div>

        <div className="flex-1">
          <form onSubmit={handleSubmit} className="bg-white p-10 rounded-[40px] border border-[#141414]/5 shadow-xl space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-[#141414]/40 ml-1">Vehicle Model</label>
                <div className="relative">
                   <Wrench className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#141414]/20" />
                   <input 
                      required
                      className="w-full pl-12 pr-4 py-4 bg-[#F5F5F5] border-none rounded-2xl outline-none"
                      placeholder="e.g. BMW X5"
                      value={formData.vehicleModel}
                      onChange={(e) => setFormData({ ...formData, vehicleModel: e.target.value })}
                   />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-[#141414]/40 ml-1">Service Type</label>
                <select 
                  className="w-full p-4 bg-[#F5F5F5] border-none rounded-2xl outline-none appearance-none"
                  value={formData.serviceType}
                  onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                >
                  <option>Routine Maintenance</option>
                  <option>Oil Change</option>
                  <option>Brake Inspection</option>
                  <option>Deep Clean & Detailing</option>
                  <option>Engine Tuning</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-[#141414]/40 ml-1">Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#141414]/20" />
                    <input 
                      type="date"
                      required
                      className="w-full pl-10 pr-4 py-4 bg-[#F5F5F5] border-none rounded-2xl outline-none text-sm"
                      value={formData.bookingDate}
                      onChange={(e) => setFormData({ ...formData, bookingDate: e.target.value })}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-[#141414]/40 ml-1">Time</label>
                  <div className="relative">
                    <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#141414]/20" />
                    <input 
                      type="time"
                      required
                      className="w-full pl-10 pr-4 py-4 bg-[#F5F5F5] border-none rounded-2xl outline-none text-sm"
                      value={formData.timeSlot}
                      onChange={(e) => setFormData({ ...formData, timeSlot: e.target.value })}
                    />
                  </div>
                </div>
              </div>
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-[#141414] text-white py-5 rounded-2xl font-bold flex items-center justify-center gap-2 hover:opacity-90 active:scale-[0.98] transition-all"
            >
              {loading ? <Loader2 className="animate-spin w-5 h-5" /> : "Confirm Slot"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
