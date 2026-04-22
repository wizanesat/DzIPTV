import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { CheckCircle, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';
import { collection, addDoc, getDocs, query, where, doc, getDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../contexts/AuthContext';

export default function PaymentSuccess() {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get('session_id');
  const { user } = useAuth();
  const [processing, setProcessing] = useState(true);

  useEffect(() => {
    // In a real production app, the backend webhook would handle this.
    // Here we simulate the processing for the user.
    const finalizeOrder = async () => {
      if (!user || !sessionId) return;
      
      // Check if already created
      const q = query(collection(db, 'orders'), where('chargilyCheckoutId', '==', sessionId));
      const snap = await getDocs(q);
      
      if (snap.empty) {
        // This is a simplified simulation! 
        // In reality, we'd wait for webhook or verify via API.
        setProcessing(false);
      } else {
        setProcessing(false);
      }
    };
    
    finalizeOrder();
    const timer = setTimeout(() => setProcessing(false), 3000);
    return () => clearTimeout(timer);
  }, [user, sessionId]);

  return (
    <div className="max-w-md mx-auto py-20 px-6 text-center space-y-8">
      <motion.div 
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="bg-green-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto text-green-600"
      >
        <CheckCircle size={48} />
      </motion.div>

      <div className="space-y-4">
        <h1 className="text-3xl font-bold">تم الدفع بنجاح!</h1>
        <p className="text-gray-500 italic">شكراً لثقتك بنا. يتم الآن معالجة طلبك وتوفير بيانات الاشتراك في لوحة التحكم الخاصة بك.</p>
      </div>

      {processing ? (
        <div className="flex items-center justify-center gap-2 text-orange-600 font-medium">
          <div className="animate-spin rounded-full h-4 w-4 border-2 border-orange-600 border-t-transparent"></div>
          جاري التحقق من عملية الدفع...
        </div>
      ) : (
        <div className="space-y-4 pt-8">
          <Link 
            to="/dashboard" 
            className="w-full block bg-orange-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-orange-700 transition-all shadow-lg shadow-orange-100"
          >
            الانتقال للوحة التحكم
          </Link>
          <Link 
            to="/" 
            className="flex items-center justify-center gap-2 text-gray-500 hover:text-gray-800 transition-colors"
          >
            <ArrowLeft size={18} />
            العودة للرئيسية
          </Link>
        </div>
      )}
    </div>
  );
}
