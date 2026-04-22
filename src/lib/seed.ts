import { collection, getDocs, addDoc } from 'firebase/firestore';
import { db } from './firebase';

const initialPlans = [
  {
    name: 'الباقة البرونزية',
    description: 'مثالية للمبتدئين ولخدمة واحدة فقط',
    price: 1500,
    durationDays: 30,
    features: ['بجودة HD/FHD', 'أكثر من 5000 قناة', 'دعم فني عبر تليجرام', 'تحديثات يومية'],
    active: true,
    chargilyPriceId: '639'
  },
  {
    name: 'الباقة الذهبية',
    description: 'التوازن المثالي بين السعر والجودة',
    price: 4500,
    durationDays: 180,
    features: ['بجودة 4K/UHD', 'قنوات بين سبورت', 'مكتبة أفلام ضخمة', 'دعم فني VIP'],
    active: true,
    chargilyPriceId: '639'
  },
  {
    name: 'باقة النخبة',
    description: 'أفضل قيمة مقابل المال لسنة كاملة',
    price: 8000,
    durationDays: 365,
    features: ['بجودة 4K حقيقية', 'كل القنوات العالمية', 'جهازين في وقت واحد', 'أولوية في الدعم'],
    active: true,
    chargilyPriceId: '639'
  }
];

export async function seedDatabase() {
  try {
    const plansSnap = await getDocs(collection(db, 'plans'));
    if (plansSnap.empty) {
      console.log('Seeding initial plans...');
      for (const plan of initialPlans) {
        try {
          await addDoc(collection(db, 'plans'), plan);
        } catch (e) {
          console.error('Failed to add plan during seeding (likely permission denied):', e);
        }
      }
      console.log('Seeding complete!');
    }
  } catch (error) {
    console.error('Seeding error:', error);
  }
}
