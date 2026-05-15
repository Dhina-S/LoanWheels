import { Link } from 'react-router-dom';
import { Car, LayoutDashboard, MessageSquare, LogIn, UserPlus, LogOut, Calendar, Wallet } from 'lucide-react';

export default function Navbar({ isAuthenticated, onLogout }: { isAuthenticated: boolean; onLogout: () => void }) {
  return (
    <nav className="bg-white border-b border-[#141414]/10 sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-bold text-xl tracking-tight">
          <Car className="w-8 h-8 text-[#141414]" />
          <span>LoanWheels</span>
        </Link>
        <div className="flex items-center gap-6 text-sm font-medium">
          {isAuthenticated ? (
            <>
              <Link to="/dashboard" className="hover:opacity-60 flex items-center gap-1">
                <LayoutDashboard className="w-4 h-4" /> Dashboard
              </Link>
              <Link to="/apply-loan" className="hover:opacity-60 flex items-center gap-1">
                <Wallet className="w-4 h-4" /> Loans
              </Link>
              <Link to="/book-service" className="hover:opacity-60 flex items-center gap-1">
                <Calendar className="w-4 h-4" /> Service
              </Link>
              <Link to="/ai-assistant" className="hover:opacity-60 flex items-center gap-1">
                <MessageSquare className="w-4 h-4" /> AI Assistant
              </Link>
              <button 
                onClick={onLogout}
                className="bg-[#141414] text-white px-4 py-2 rounded-full flex items-center gap-2 hover:opacity-90 transition-opacity"
              >
                <LogOut className="w-4 h-4" /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:opacity-60 flex items-center gap-1 text-[#141414]">
                <LogIn className="w-4 h-4" /> Login
              </Link>
              <Link to="/register" className="bg-[#141414] text-white px-4 py-2 rounded-full flex items-center gap-2 hover:opacity-90 transition-opacity">
                <UserPlus className="w-4 h-4" /> Get Started
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
