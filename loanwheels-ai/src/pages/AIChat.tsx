import { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { Send, Bot, User, Loader2, Sparkles } from 'lucide-react';
import api from '../lib/api';

export default function AIChat() {
  const [messages, setMessages] = useState<{ role: 'user' | 'ai'; text: string }[]>([
    { role: 'ai', text: 'Hello! I am your LoanWheels AI assistant. How can I help you with your vehicle loan or service today?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setLoading(true);

    try {
      const { data } = await api.post('/ai/chat', { message: userMessage });
      setMessages(prev => [...prev, { role: 'ai', text: data.reply }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'ai', text: 'I am having trouble connecting right now. Please try again later.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-140px)] flex flex-col pt-4">
      <header className="flex justify-between items-center mb-8 px-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-[#141414] text-white rounded-2xl flex items-center justify-center shadow-lg shadow-[#141414]/10">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold leading-tight">AI Concierge</h1>
            <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest font-black text-green-500">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              Online
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-white border border-[#141414]/5 rounded-full text-xs font-bold text-[#141414]/40">
           <Sparkles className="w-3 h-3" /> Powered by Gemini
        </div>
      </header>

      <div className="flex-1 bg-white border border-[#141414]/5 rounded-[40px] shadow-2xl shadow-[#141414]/5 overflow-hidden flex flex-col">
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-8 space-y-6">
          {messages.map((msg, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[80%] flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-1 ${msg.role === 'user' ? 'bg-[#F5F5F5]' : 'bg-[#141414] text-white'}`}>
                  {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>
                <div className={`p-5 rounded-3xl text-sm leading-relaxed ${msg.role === 'user' ? 'bg-[#F5F5F5]' : 'bg-white border border-[#141414]/5'}`}>
                  {msg.text}
                </div>
              </div>
            </motion.div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="flex gap-3">
                <div className="w-8 h-8 bg-[#141414] text-white rounded-lg flex items-center justify-center">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="p-5 bg-white border border-[#141414]/5 rounded-3xl">
                   <Loader2 className="w-4 h-4 animate-spin text-[#141414]/40" />
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="p-6 border-t border-[#141414]/5 bg-[#F5F5F5]/30">
          <form onSubmit={handleSend} className="relative">
            <input 
              type="text" 
              className="w-full bg-white pl-6 pr-20 py-5 rounded-3xl border-none shadow-sm focus:ring-2 focus:ring-[#141414]/5 outline-none text-sm font-medium"
              placeholder="Ask about interest rates, car models, or loan terms..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button 
              type="submit"
              disabled={!input.trim() || loading}
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-[#141414] text-white p-3 rounded-2xl hover:scale-105 active:scale-95 transition-all disabled:opacity-20"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
