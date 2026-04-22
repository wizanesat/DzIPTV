import React, { useEffect, useState } from 'react';
import { collection, getDocs, addDoc, updateDoc, doc, deleteDoc, query, orderBy } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Plan, UserProfile, Subscription } from '../types';
import { Plus, Trash2, Edit2, Users, CreditCard, ShoppingBag } from 'lucide-react';

export default function Admin() {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [subs, setSubs] = useState<Subscription[]>([]);
  const [activeTab, setActiveTab] = useState<'plans' | 'users' | 'subs'>('plans');
  const [loading, setLoading] = useState(true);

  // New Plan State
  const [newPlan, setNewPlan] = useState<Partial<Plan>>({
    name: '',
    description: '',
    price: 0,
    durationDays: 30,
    features: [],
    active: true,
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    const [plansSnap, usersSnap, subsSnap] = await Promise.all([
      getDocs(collection(db, 'plans')),
      getDocs(collection(db, 'users')),
      getDocs(query(collection(db, 'subscriptions'), orderBy('startDate', 'desc')))
    ]);

    setPlans(plansSnap.docs.map(d => ({ id: d.id, ...d.data() } as Plan)));
    setUsers(usersSnap.docs.map(d => ({ id: d.id, ...d.data() } as UserProfile)));
    setSubs(subsSnap.docs.map(d => ({ id: d.id, ...d.data() } as Subscription)));
    setLoading(false);
  };

  const handleAddPlan = async () => {
    if (!newPlan.name || !newPlan.price) return;
    await addDoc(collection(db, 'plans'), newPlan);
    setNewPlan({ name: '', description: '', price: 0, durationDays: 30, features: [], active: true });
    fetchData();
  };

  const handleDeletePlan = async (id: string) => {
    if (confirm('هل أنت متأكد من حذف هذه الباقة؟')) {
      await deleteDoc(doc(db, 'plans', id));
      fetchData();
    }
  };

  const handleUpdateSubCredentials = async (subId: string, creds: string) => {
    await updateDoc(doc(db, 'subscriptions', subId), { credentials: creds });
    fetchData();
  };

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-black text-white">لوحة الإدارة</h1>

      <div className="flex gap-4 border-b border-white/5 pb-4">
        <button 
          onClick={() => setActiveTab('plans')}
          className={`flex items-center gap-2 px-6 py-2 rounded-xl transition-all font-bold ${activeTab === 'plans' ? 'bg-cyan-400 text-slate-900 shadow-lg shadow-cyan-500/20' : 'text-slate-500 hover:text-slate-300'}`}
        >
          <ShoppingBag size={18} />
          <span>الباقات</span>
        </button>
        <button 
          onClick={() => setActiveTab('users')}
          className={`flex items-center gap-2 px-6 py-2 rounded-xl transition-all font-bold ${activeTab === 'users' ? 'bg-cyan-400 text-slate-900 shadow-lg shadow-cyan-500/20' : 'text-slate-500 hover:text-slate-300'}`}
        >
          <Users size={18} />
          <span>المستخدمين</span>
        </button>
        <button 
          onClick={() => setActiveTab('subs')}
          className={`flex items-center gap-2 px-6 py-2 rounded-xl transition-all font-bold ${activeTab === 'subs' ? 'bg-cyan-400 text-slate-900 shadow-lg shadow-cyan-500/20' : 'text-slate-500 hover:text-slate-300'}`}
        >
          <CreditCard size={18} />
          <span>الاشتراكات</span>
        </button>
      </div>

      <div className="bg-slate-800 p-8 rounded-3xl border border-white/10 shadow-2xl min-h-[400px]">
        {loading ? (
          <div className="flex items-center justify-center h-64 text-slate-500 italic">جاري التحميل...</div>
        ) : (
          <>
            {activeTab === 'plans' && (
              <div className="space-y-8">
                <div className="bg-slate-900/50 p-6 rounded-2xl space-y-4 border border-white/5">
                  <h3 className="font-bold text-white text-lg">إضافة باقة جديدة</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <input 
                      className="p-3 bg-slate-900 rounded-lg border border-white/10 text-white outline-none focus:border-cyan-400"
                      placeholder="اسم الباقة"
                      value={newPlan.name}
                      onChange={e => setNewPlan({...newPlan, name: e.target.value})}
                    />
                    <input 
                      type="number"
                      className="p-3 bg-slate-900 rounded-lg border border-white/10 text-white outline-none focus:border-cyan-400"
                      placeholder="السعر (دج)"
                      value={newPlan.price}
                      onChange={e => setNewPlan({...newPlan, price: Number(e.target.value)})}
                    />
                  </div>
                  <button 
                    onClick={handleAddPlan}
                    className="flex items-center gap-2 bg-cyan-400 text-slate-900 px-8 py-3 rounded-xl font-black hover:bg-cyan-300 transition-all shadow-lg"
                  >
                    <Plus size={20} />
                    <span>إضافة باقة</span>
                  </button>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  {plans.map(plan => (
                    <div key={plan.id} className="p-4 bg-slate-900/40 border border-white/5 rounded-xl flex justify-between items-center">
                      <div>
                        <div className="font-bold text-white">{plan.name}</div>
                        <div className="text-xs font-bold text-slate-500">{plan.price} دج - {plan.durationDays} يوم</div>
                      </div>
                      <button onClick={() => handleDeletePlan(plan.id)} className="text-red-400 hover:text-red-500 p-2 rounded-lg">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'users' && (
              <div className="overflow-x-auto">
                <table className="w-full text-right">
                  <thead className="text-slate-500 border-b border-white/5">
                    <tr>
                      <th className="pb-4 font-bold text-xs uppercase tracking-widest text-right">المستخدم</th>
                      <th className="pb-4 font-bold text-xs uppercase tracking-widest text-right">الإيميل</th>
                      <th className="pb-4 font-bold text-xs uppercase tracking-widest text-right">الرتبة</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {users.map(u => (
                      <tr key={u.uid}>
                        <td className="py-4 font-bold text-white text-right">{u.displayName}</td>
                        <td className="py-4 text-slate-400 text-right">{u.email}</td>
                        <td className="py-4 text-right">
                          <span className={`px-2 py-1 rounded-md text-[10px] font-black uppercase ${u.role === 'admin' ? 'bg-purple-400/10 text-purple-400' : 'bg-slate-700 text-slate-300'}`}>
                            {u.role}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === 'subs' && (
              <div className="grid gap-6">
                {subs.map(s => {
                  const user = users.find(u => u.uid === s.userId);
                  const plan = plans.find(p => p.id === s.planId);
                  return (
                    <div key={s.id} className="p-6 bg-slate-900 rounded-2xl border border-white/5 space-y-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="font-bold text-white mb-1">{user?.displayName || 'مستخدم غير معروف'}</div>
                          <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">{plan?.name}</div>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${s.status === 'active' ? 'bg-green-400/10 text-green-400' : 'bg-cyan-400/10 text-cyan-400'}`}>
                          {s.status}
                        </span>
                      </div>
                      <div className="space-y-2 text-right">
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">بيانات الدخول (Xstream/M3U):</label>
                        <textarea 
                          className="w-full p-4 bg-slate-950 text-cyan-400 rounded-xl border border-white/5 text-sm font-mono outline-none focus:border-cyan-400 transition-colors"
                          rows={2}
                          placeholder="أدخل البيانات هنا ليراها المستخدم..."
                          defaultValue={s.credentials}
                          onBlur={(e) => handleUpdateSubCredentials(s.id, e.target.value)}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
