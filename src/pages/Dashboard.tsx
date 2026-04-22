import React, { useEffect, useState } from 'react';
import { collection, query, where, getDocs, doc, updateDoc, addDoc, getDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../contexts/AuthContext';
import { Subscription, Plan, Order } from '../types';
import { ExternalLink, Key, Clock, Send } from 'lucide-react';
import { motion } from 'motion/react';

export default function Dashboard() {
  const { user } = useAuth();
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [plans, setPlans] = useState<Record<string, Plan>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const fetchData = async () => {
      // Fetch subscriptions
      const q = query(collection(db, 'subscriptions'), where('userId', '==', user.uid));
      const querySnapshot = await getDocs(q);
      const subs = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Subscription));
      setSubscriptions(subs);

      // Fetch plans to get names
      const plansSnap = await getDocs(collection(db, 'plans'));
      const plansMap: Record<string, Plan> = {};
      plansSnap.forEach(doc => {
        plansMap[doc.id] = { id: doc.id, ...doc.data() } as Plan;
      });
      setPlans(plansMap);
      setLoading(false);
    };

    fetchData();
  }, [user]);

  const telegramSupportUrl = import.meta.env.VITE_TELEGRAM_SUPPORT || 'https://t.me/YourSupportUser';

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black text-white">لوحة التحكم</h1>
          <p className="text-slate-400">مرحباً بك، {user?.displayName || user?.email}</p>
        </div>
        <a 
          href={telegramSupportUrl} 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-cyan-400 text-slate-900 px-6 py-3 rounded-2xl hover:bg-cyan-300 transition-all font-black shadow-lg shadow-cyan-500/20"
        >
          <Send size={20} />
          الدعم عبر تليجرام
        </a>
      </div>

      <div className="grid gap-6">
        <h2 className="text-xl font-bold flex items-center gap-2 text-white">
          <Clock className="text-cyan-400" />
          اشتراكاتك الحالية
        </h2>

        {loading ? (
          <div className="p-12 text-center text-slate-500 bg-slate-800/50 rounded-3xl border border-white/5 italic">جاري التحميل...</div>
        ) : subscriptions.length === 0 ? (
          <div className="p-12 text-center text-slate-500 bg-slate-800/50 rounded-3xl border border-dashed border-white/10">
            ليس لديك أي اشتراكات نشطة حالياً.
          </div>
        ) : (
          subscriptions.map((sub) => (
            <motion.div 
              key={sub.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-slate-800 border border-white/10 p-6 rounded-3xl shadow-xl flex flex-col md:flex-row justify-between gap-6"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className="bg-cyan-400/10 text-cyan-400 px-3 py-1 rounded-full text-xs font-black uppercase">
                    {plans[sub.planId]?.name || 'باقة غير معروفة'}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-xs font-black ${
                    sub.status === 'active' ? 'bg-green-400/10 text-green-400' : 'bg-red-400/10 text-red-400'
                  }`}>
                    {sub.status === 'active' ? 'نشط' : 'منتهي'}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white">تاريخ الانتهاء: {new Date(sub.endDate).toLocaleDateString('ar-DZ')}</h3>
              </div>

              <div className="bg-slate-900 p-4 rounded-2xl border border-white/5 flex-grow md:max-w-md">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-500 mb-2 uppercase">
                  <Key size={14} className="text-cyan-400" />
                  بيانات الدخول:
                </div>
                {sub.credentials ? (
                  <div className="font-mono text-sm break-all bg-slate-950 text-cyan-400 p-3 rounded-lg border border-white/5 select-all">
                    {sub.credentials}
                  </div>
                ) : (
                  <p className="text-sm text-cyan-400 font-bold italic opacity-80">جاري مراجعة طلبك وتوفير البيانات... سيتم تحديثها فوراً.</p>
                )}
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
