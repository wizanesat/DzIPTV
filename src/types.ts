export interface Plan {
  id: string;
  name: string;
  description: string;
  price: number;
  durationDays: number;
  features: string[];
  active: boolean;
  chargilyPriceId?: string;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  role: 'user' | 'admin';
  createdAt: string;
}

export interface Subscription {
  id: string;
  userId: string;
  planId: string;
  startDate: string;
  endDate: string;
  status: 'active' | 'expired' | 'pending';
  credentials?: string;
}

export interface Order {
  id: string;
  userId: string;
  planId: string;
  amount: number;
  status: 'paid' | 'failed' | 'pending';
  chargilyCheckoutId: string;
  createdAt: string;
}
