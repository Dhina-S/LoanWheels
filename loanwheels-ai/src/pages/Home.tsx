import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Zap, Bot, BarChart3, ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="relative pt-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl"
        >
          <h1 className="text-7xl font-light tracking-tight leading-[0.9] text-[#141414] mb-8">
            The Future of <br />
            <span className="font-medium italic serif">Vehicle Finance</span> & <br />
            Management
          </h1>
          <p className="text-xl text-[#141414]/60 max-w-xl mb-12">
            Experience an AI-powered ecosystem for seamless auto loans, smart eligibility prediction, and automated service maintenance.
          </p>
          <div className="flex gap-4">
            <Link to="/register" className="bg-[#141414] text-white px-8 py-4 rounded-full font-medium flex items-center gap-2 hover:opacity-90 transition-all hover:gap-4">
              Get Started <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/ai-assistant" className="border border-[#141414]/20 px-8 py-4 rounded-full font-medium hover:bg-white transition-colors">
              Try AI Assistant
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          { icon: <Bot />, title: "AI Eligibility", desc: "Instance loan prediction using Gemini AI" },
          { icon: <ShieldCheck />, title: "Secure Finance", desc: "JWT encrypted transactions and data" },
          { icon: <Zap />, title: "Instant Approval", desc: "Automated workflow for fast verification" },
          { icon: <BarChart3 />, title: "Live Analytics", desc: "Real-time payment and loan tracking" },
        ].map((feat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-8 bg-white border border-[#141414]/5 rounded-3xl hover:border-[#141414]/20 transition-colors"
          >
            <div className="w-12 h-12 bg-[#F5F5F5] rounded-xl flex items-center justify-center mb-6">
              {feat.icon}
            </div>
            <h3 className="text-lg font-bold mb-2">{feat.title}</h3>
            <p className="text-[#141414]/60 text-sm leading-relaxed">{feat.desc}</p>
          </motion.div>
        ))}
      </section>

      {/* Stats Section */}
      <section className="bg-white rounded-[40px] p-20 border border-[#141414]/5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <div>
            <div className="text-5xl font-medium mb-2">$500M+</div>
            <div className="text-sm uppercase tracking-widest text-[#141414]/40 font-semibold">Loans Disbursed</div>
          </div>
          <div>
            <div className="text-5xl font-medium mb-2">98%</div>
            <div className="text-sm uppercase tracking-widest text-[#141414]/40 font-semibold">User Satisfaction</div>
          </div>
          <div>
            <div className="text-5xl font-medium mb-2">15k+</div>
            <div className="text-sm uppercase tracking-widest text-[#141414]/40 font-semibold">Monthly Service Visits</div>
          </div>
        </div>
      </section>
    </div>
  );
}
