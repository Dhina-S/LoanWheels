import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FileText, Calculator, Sparkles, CheckCircle2, ChevronRight, Loader2 } from 'lucide-react';
import api from '../lib/api';

export default function LoanApplication() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    vehicleModel: '',
    vehiclePrice: '',
    downPayment: '',
    loanAmount: '',
    tenor: '36',
    monthlyIncome: '',
    creditScore: '700'
  });
  const [loading, setLoading] = useState(false);
  const [prediction, setPrediction] = useState<any>(null);

  const calculateLoan = () => {
    const amount = Number(formData.vehiclePrice) - Number(formData.downPayment);
    setFormData({ ...formData, loanAmount: amount.toString() });
  };

  const checkEligibility = async () => {
    setLoading(true);
    try {
      const { data } = await api.post('/ai/eligibility', {
        income: formData.monthlyIncome,
        loanAmount: formData.loanAmount,
        creditScore: formData.creditScore,
        vehiclePrice: formData.vehiclePrice
      });
      setPrediction(data);
      setStep(3);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const submitApplication = async () => {
    setLoading(true);
    try {
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      await api.post('/loans', { ...formData, userId: user.id });
      setStep(4);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-12">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-black tracking-tight mb-4">Loan Application</h1>
        <div className="flex justify-center items-center gap-4">
           {[1, 2, 3, 4].map((s) => (
             <div key={s} className={`w-8 h-1 whitespace-nowrap rounded-full transition-all duration-500 ${step >= s ? 'bg-[#141414]' : 'bg-[#141414]/10'}`} />
           ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="bg-white p-12 rounded-[40px] border border-[#141414]/5 space-y-8"
          >
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-[#141414]/40">Vehicle Model</label>
                <input 
                  className="w-full bg-[#f5f5f5] p-5 rounded-2xl outline-none"
                  placeholder="e.g. Tesla Model 3"
                  value={formData.vehicleModel}
                  onChange={(e) => setFormData({ ...formData, vehicleModel: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-[#141414]/40">Vehicle Price ($)</label>
                <input 
                  type="number"
                  className="w-full bg-[#f5f5f5] p-5 rounded-2xl outline-none"
                  placeholder="45000"
                  value={formData.vehiclePrice}
                  onChange={(e) => setFormData({ ...formData, vehiclePrice: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-[#141414]/40">Down Payment ($)</label>
                <input 
                  type="number"
                  className="w-full bg-[#f5f5f5] p-5 rounded-2xl outline-none"
                  placeholder="5000"
                  value={formData.downPayment}
                  onChange={(e) => setFormData({ ...formData, downPayment: e.target.value })}
                  onBlur={calculateLoan}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-[#141414]/40">Tenor (Months)</label>
                <select 
                  className="w-full bg-[#f5f5f5] p-5 rounded-2xl outline-none appearance-none"
                  value={formData.tenor}
                  onChange={(e) => setFormData({ ...formData, tenor: e.target.value })}
                >
                  <option value="12">12 Months</option>
                  <option value="24">24 Months</option>
                  <option value="36">36 Months</option>
                  <option value="48">48 Months</option>
                  <option value="60">60 Months</option>
                </select>
              </div>
            </div>
            <button 
              onClick={() => { calculateLoan(); setStep(2); }}
              className="w-full bg-[#141414] text-white py-5 rounded-3xl font-bold flex items-center justify-center gap-2"
            >
              Next Step <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="bg-white p-12 rounded-[40px] border border-[#141414]/5 space-y-8"
          >
            <div className="text-center mb-8">
               <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                 <Calculator className="w-8 h-8" />
               </div>
               <h2 className="text-2xl font-bold">Financial Background</h2>
               <p className="text-[#141414]/40">Help our AI analyze your eligibility in real-time.</p>
            </div>
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-[#141414]/40">Monthly Income ($)</label>
                <input 
                  type="number"
                  className="w-full bg-[#f5f5f5] p-5 rounded-2xl outline-none"
                  placeholder="5000"
                  value={formData.monthlyIncome}
                  onChange={(e) => setFormData({ ...formData, monthlyIncome: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-[#141414]/40">Credit Score (Estimate)</label>
                <input 
                  type="number"
                  className="w-full bg-[#f5f5f5] p-5 rounded-2xl outline-none"
                  placeholder="700"
                  value={formData.creditScore}
                  onChange={(e) => setFormData({ ...formData, creditScore: e.target.value })}
                />
              </div>
            </div>
            <button 
              onClick={checkEligibility}
              disabled={loading}
              className="w-full bg-[#141414] text-white py-5 rounded-3xl font-bold flex items-center justify-center gap-2 group"
            >
              {loading ? <Loader2 className="animate-spin w-5 h-5" /> : (
                <>AI Analysis <Sparkles className="w-5 h-5 text-amber-400 group-hover:scale-125 transition-transform" /></>
              )}
            </button>
          </motion.div>
        )}

        {step === 3 && prediction && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-8"
          >
            <div className="bg-[#141414] text-white p-12 rounded-[40px] text-center">
              <h2 className="text-xl uppercase tracking-widest font-black text-white/40 mb-2">Eligibility Score</h2>
              <div className="text-8xl font-black mb-6">{prediction.score}</div>
              <p className="max-w-md mx-auto text-white/60 leading-relaxed mb-8">{prediction.reasoning}</p>
              <div className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 rounded-full text-xs font-bold uppercase tracking-widest">
                <Sparkles className="w-4 h-4 text-amber-400" /> GEMINI AI VERIFIED
              </div>
            </div>
            <div className="flex gap-4">
               <button onClick={() => setStep(1)} className="flex-1 py-5 rounded-3xl border border-[#141414]/10 font-bold hover:bg-white transition-colors">Modify Details</button>
               <button 
                 onClick={submitApplication} 
                 disabled={loading}
                 className="flex-2 bg-[#141414] text-white py-5 px-12 rounded-3xl font-bold flex items-center justify-center gap-2"
               >
                 {loading ? <Loader2 className="animate-spin w-5 h-5" /> : "Confirm & Submit"}
               </button>
            </div>
          </motion.div>
        )}

        {step === 4 && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center bg-white p-20 rounded-[40px] border border-[#141414]/5 space-y-6"
          >
            <div className="w-24 h-24 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-12 h-12" />
            </div>
            <h2 className="text-4xl font-black tracking-tight">Application Transmitted</h2>
            <p className="text-[#141414]/40 max-w-sm mx-auto">Your loan application has been registered in the system. An admin will review the AI assessment shortly.</p>
            <button onClick={() => window.location.href = '/dashboard'} className="bg-[#141414] text-white px-12 py-4 rounded-full font-bold">Go to Dashboard</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
