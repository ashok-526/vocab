// src/pages/dashboard.tsx
import { useEffect, useState } from 'react';
import { auth, db } from '../lib/firebase';
import { useRouter } from 'next/router';
import {
  collection,
  query,
  where,
  orderBy,
  limit,
  getDocs
} from 'firebase/firestore';

import { signOut } from 'firebase/auth'; // ✅ Correct

interface Attempt { score: number; total: number; timestamp: { toDate: () => Date } }

export default function DashboardPage() {
  const router = useRouter();
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [avg, setAvg] = useState<string>('-');

  useEffect(() => {
    const unsub = auth.onAuthStateChanged(async (user) => {
      if (!user) return router.push('/login');
      const q = query(
        collection(db, 'attempts'),
        where('uid', '==', user.uid),
        orderBy('timestamp', 'desc'),
        limit(10)
      );
      const snap = await getDocs(q);
      const data = snap.docs.map(d => d.data() as Attempt);
      setAttempts(data);
      if (data.length) {
        const total = data.reduce((s, a) => s + a.score / a.total, 0);
        setAvg(((total / data.length) * 100).toFixed(2) + '%');
      }
    });
    return () => unsub();
  }, []);

  return (
    <div className="container">
      <h1>Dashboard</h1>
      <p>Average Score: {avg}</p>
      <h2>Recent Attempts</h2>
      <ul>
        {attempts.length
          ? attempts.map((a, i) => {
              const d = a.timestamp?.toDate().toLocaleString() || '';
              return <li key={i}>{d}: {a.score}/{a.total}</li>;
            })
          : <li>No attempts yet.</li>
        }
      </ul>
      <button onClick={() => signOut(auth).then(() => router.push('/'))}>
        Logout
      </button>
    </div>
  );
}