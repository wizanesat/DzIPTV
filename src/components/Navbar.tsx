import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Tv, User, LogOut, ShieldCheck, LayoutDashboard } from 'lucide-react';

export default function Navbar() {
  const { user, profile, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  return (
    <nav className="border-b border-cyan-400/20 bg-slate-900/60 backdrop-blur-xl sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-cyan-400 font-extrabold text-xl tracking-tighter">
          <Tv size={28} />
          <span>DZ-STREAM IPTV</span>
        </Link>

        <div className="flex items-center gap-6">
          <Link to="/" className="text-slate-300 hover:text-cyan-400 transition-colors font-medium">الرئيسية</Link>
          
          {user ? (
            <div className="flex items-center gap-4">
              {profile?.role === 'admin' && (
                <Link to="/admin" className="flex items-center gap-1 text-slate-300 hover:text-cyan-400 transition-colors">
                  <ShieldCheck size={18} />
                  <span>الإدارة</span>
                </Link>
              )}
              <Link to="/dashboard" className="flex items-center gap-1 text-slate-300 hover:text-cyan-400 transition-colors">
                <LayoutDashboard size={18} />
                <span>اشتراكاتي</span>
              </Link>
              <button 
                onClick={handleLogout}
                className="flex items-center gap-1 text-red-400 hover:text-red-500 transition-colors cursor-pointer"
              >
                <LogOut size={18} />
                <span>خروج</span>
              </button>
            </div>
          ) : (
            <Link 
              to="/login" 
              className="bg-cyan-400 text-slate-900 px-5 py-2 rounded-full hover:bg-cyan-300 transition-all font-bold text-sm"
            >
              تسجيل الدخول
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
