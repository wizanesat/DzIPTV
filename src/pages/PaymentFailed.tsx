import React from 'react';
import { Link } from 'react-router-dom';
import { XCircle, ArrowLeft, RefreshCcw } from 'lucide-react';

export default function PaymentFailed() {
  return (
    <div className="max-w-md mx-auto py-20 px-6 text-center space-y-8">
      <div className="bg-red-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto text-red-600">
        <XCircle size={48} />
      </div>

      <div className="space-y-4">
        <h1 className="text-3xl font-bold">فشلت عملية الدفع</h1>
        <p className="text-gray-500 italic">يبدو أن هناك مشكلة في معالجة عملية الدفع الخاصة بك. لم يتم خصم أي مبالغ من حسابك.</p>
      </div>

      <div className="space-y-4 pt-8">
        <Link 
          to="/" 
          className="w-full block bg-gray-900 text-white py-4 rounded-2xl font-bold text-lg hover:bg-black transition-all shadow-lg"
        >
          <div className="flex items-center justify-center gap-2">
            <RefreshCcw size={20} />
            المحاولة مرة أخرى
          </div>
        </Link>
        <Link 
          to="/" 
          className="flex items-center justify-center gap-2 text-gray-500 hover:text-gray-800 transition-colors"
        >
          <ArrowLeft size={18} />
          العودة للرئيسية
        </Link>
      </div>
    </div>
  );
}
