import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  collection,
  addDoc,
  getDocs,
  query,
  orderBy,
  serverTimestamp,
  increment,
  type Timestamp,
} from 'firebase/firestore';
import { db } from './firebase';

// ── Types ────────────────────────────────────────────────────────────────────

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  balance: number;
  createdAt: Timestamp | null;
}

export interface Transaction {
  id?: string;
  type: 'add_money' | 'send' | 'receive';
  amount: number;
  description: string;
  paymentMethod: string;
  status: 'completed' | 'pending' | 'failed';
  createdAt: Timestamp | null;
}

// ── User Profile ─────────────────────────────────────────────────────────────

export async function createUserProfile(uid: string, email: string, displayName: string) {
  const ref = doc(db, 'users', uid);
  const snap = await getDoc(ref);
  if (!snap.exists()) {
    await setDoc(ref, {
      uid,
      email,
      displayName,
      balance: 0,
      createdAt: serverTimestamp(),
    });
  }
}

export async function getUserProfile(uid: string): Promise<UserProfile | null> {
  const snap = await getDoc(doc(db, 'users', uid));
  return snap.exists() ? (snap.data() as UserProfile) : null;
}

export async function updateUserProfile(uid: string, data: Partial<Pick<UserProfile, 'displayName'>>) {
  await updateDoc(doc(db, 'users', uid), data);
}

export async function getUserBalance(uid: string): Promise<number> {
  const profile = await getUserProfile(uid);
  return profile?.balance ?? 0;
}

// ── Transactions ─────────────────────────────────────────────────────────────

export async function addTransaction(uid: string, txn: Omit<Transaction, 'id' | 'createdAt'>) {
  const txnRef = collection(db, 'users', uid, 'transactions');
  await addDoc(txnRef, { ...txn, createdAt: serverTimestamp() });

  // Update balance — positive for add_money/receive, negative for send
  const delta = txn.type === 'send' ? -Math.abs(txn.amount) : Math.abs(txn.amount);
  await updateDoc(doc(db, 'users', uid), { balance: increment(delta) });
}

export async function getTransactions(uid: string): Promise<Transaction[]> {
  const q = query(
    collection(db, 'users', uid, 'transactions'),
    orderBy('createdAt', 'desc')
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Transaction, 'id'>) }));
}
