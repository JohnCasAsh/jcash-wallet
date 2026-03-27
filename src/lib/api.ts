import { auth } from './firebase';

const API = 'https://jcash.online/api';

async function getToken(): Promise<string> {
  const user = auth.currentUser;
  if (!user) throw new Error('Not authenticated');
  return user.getIdToken();
}

export interface WalletTransaction {
  id: number;
  transaction_id: string;
  type: string;
  amount: number;
  description: string;
  payment_method: string | null;
  created_at: string;
}

export interface WalletData {
  balance: number;
  transactions: WalletTransaction[];
}

export async function fetchWallet(): Promise<WalletData> {
  const token = await getToken();
  const res = await fetch(`${API}/wallet`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json();
  if (!data.ok) throw new Error(data.error || 'Failed to load wallet');
  return { balance: data.balance ?? 0, transactions: data.transactions ?? [] };
}
