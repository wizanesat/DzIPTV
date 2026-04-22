import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Navigate } from 'react-router-dom';
import { Mail } from 'lucide-react';

export default function Login() {
  const { user, signInWithGoogle } = useAuth();

  if (user) return <Navigate to="/dashboard" />;

  return (
    <div className="max-w-md mx-auto py-20 px-6 bg-slate-800 border border-white/10 rounded-3xl shadow-2xl text-center space-y-8">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold text-white">مرحباً بك مجدداً</h1>
        <p className="text-slate-400 font-medium">سجل الدخول لإدارة اشتراكاتك أو لشراء باقة جديدة.</p>
      </div>

      <button 
        onClick={signInWithGoogle}
        className="w-full flex items-center justify-center gap-3 bg-white text-slate-900 py-4 rounded-2xl font-bold text-lg hover:bg-slate-100 transition-all shadow-lg"
      >
        <img src="https://www.google.com/favicon.ico" alt="Google" className="w-6 h-6" />
        تسجل بواسطة حساب غوغل
      </button>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-white/5"></span>
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-slate-800 px-2 text-slate-500 font-bold">أو عن طريق الإيميل</span>
        </div>
      </div>

      <div className="space-y-4 text-right">
        <div>
          <label className="block text-sm font-bold text-slate-300 mb-2">البريد الإلكتروني</label>
          <input 
            type="email" 
            className="w-full p-4 rounded-xl border border-white/10 bg-slate-900 text-white outline-none focus:border-cyan-400 transition-colors" 
            placeholder="example@mail.com"
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-slate-300 mb-2">كلمة المرور</label>
          <input 
            type="password" 
            className="w-full p-4 rounded-xl border border-white/10 bg-slate-900 text-white outline-none focus:border-cyan-400 transition-colors" 
            placeholder="********"
          />
        </div>
        <button className="w-full bg-cyan-400 text-slate-900 py-4 rounded-2xl font-bold text-lg hover:bg-cyan-300 transition-all shadow-lg shadow-cyan-500/10">
          دخول
        </button>
      </div>
    </div>
  );
}
