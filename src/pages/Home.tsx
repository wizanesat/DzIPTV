import React, { useEffect, useState } from 'react';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Plan } from '../types';
import { Check, Zap, Shield, HelpCircle } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import axios from 'axios';
import { motion } from 'motion/react';

export default function Home() {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    const fetchPlans = async () => {
      const q = query(collection(db, 'plans'), where('active', '==', true));
      const querySnapshot = await getDocs(q);
      const plansList = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Plan));
      setPlans(plansList.sort((a, b) => a.price - b.price));
      setLoading(false);
    };
    fetchPlans();
  }, []);

  const handleSubscribe = async (plan: Plan) => {
    if (!user) {
      window.location.href = '/login';
      return;
    }

    try {
      const response = await axios.post('/api/payment/checkout', {
        plan,
        userId: user.uid,
        userEmail: user.email,
      });
      if (response.data.checkout_url) {
        window.location.href = response.data.checkout_url;
      }
    } catch (error) {
      console.error('Payment error:', error);
      alert('حدث خطأ أثناء معالجة الطلب. يرجى المحاولة لاحقاً.');
    }
  };

  return (
    <div className="space-y-20 py-12">
      {/* Hero Section */}
      <section className="text-center space-y-4 max-w-3xl mx-auto">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-6xl font-black hero-gradient-text leading-tight mb-2"
        >
          أفضل باقات IPTV في الجزائر
        </motion.h1>
        <p className="text-xl text-slate-400 font-medium leading-relaxed">
          شاهد قنواتك المفضلة بجودة 4K وبدون تقطيع
        </p>
      </section>

      {/* Plans Section */}
      <section className="grid md:grid-cols-3 gap-8 items-center">
        {loading ? (
          <div className="col-span-full text-center py-20 text-slate-500">جاري تحميل الباقات...</div>
        ) : plans.length === 0 ? (
          <div className="col-span-full text-center py-20 text-slate-500">لا توجد باقات متاحة حالياً.</div>
        ) : (
          plans.map((plan, index) => (
            <motion.div 
              key={plan.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className={`bg-slate-800/50 backdrop-blur-sm border rounded-3xl p-8 transition-all relative overflow-hidden flex flex-col h-full ${
                index === 1 ? 'border-cyan-400 border-2 scale-105 shadow-2xl shadow-cyan-900/20' : 'border-white/5 shadow-lg'
              }`}
            >
              {index === 1 && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-cyan-400 text-slate-900 px-4 py-1 text-xs font-black rounded-b-xl uppercase">
                  الأكثر طلباً
                </div>
              )}
              <h3 className="text-2xl font-bold mb-4 text-white text-center">{plan.name}</h3>
              
              <div className="text-5xl font-black mb-8 flex items-baseline justify-center gap-1 text-white">
                <span>{plan.price}</span>
                <span className="text-lg font-medium text-slate-400">دج</span>
              </div>

              <ul className="space-y-4 mb-8 flex-grow text-center">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center justify-center gap-2 text-slate-300 text-sm">
                    <Check size={16} className="text-cyan-400" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button 
                onClick={() => handleSubscribe(plan)}
                className={`w-full py-4 rounded-full font-bold text-lg transition-all ${
                  index === 1 
                  ? 'bg-cyan-400 text-slate-900 hover:bg-cyan-300 shadow-lg shadow-cyan-500/20' 
                  : 'bg-slate-700 text-white hover:bg-slate-600'
                }`}
              >
                اشترك الآن
              </button>
            </motion.div>
          ))
        )}
      </section>

      {/* Footer / Features Grid (Simplified to match theme footer vibes) */}
      <footer className="pt-20 border-t border-white/5 grid md:grid-cols-2 gap-10 items-center">
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <span className="text-xs text-slate-500 uppercase font-black">طرق الدفع المحلية عبر Chargily:</span>
            <div className="flex gap-2">
              <div className="bg-white text-slate-900 text-[10px] font-black px-2 py-1 rounded">EDAHABIA</div>
              <div className="bg-white text-slate-900 text-[10px] font-black px-2 py-1 rounded">CIB</div>
            </div>
          </div>
          <div className="text-xs text-slate-600">Cloudflare Security Enabled</div>
        </div>
        <div className="flex md:justify-end">
          <a 
            href={import.meta.env.VITE_TELEGRAM_SUPPORT || '#'} 
            target="_blank" 
            className="text-cyan-400 font-bold hover:text-cyan-300 transition-colors flex items-center gap-2"
          >
            <span>الدعم الفني عبر تليجرام</span>
            <span className="text-sm opacity-70">@dz_support</span>
          </a>
        </div>
      </footer>
    </div>
  );
}
