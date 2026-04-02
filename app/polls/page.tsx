'use client';

import { useEffect, useState } from 'react';
// 1. Εισάγουμε τα "κλειδιά" της μίζας του Firebase
import { initializeApp, getApps } from 'firebase/app';
import { allPolls } from '../../src/dataconnect-generated';

// --- FIREBASE INITIALIZATION ---
// Το Data Connect, εφόσον έχουμε το query ως PUBLIC, χρειάζεται μόνο το Project ID!
const firebaseConfig = {
  projectId: "dba-team-online", 
};

// Ελέγχουμε αν το Firebase τρέχει ήδη. Αν όχι (length === 0), το βάζουμε μπροστά.
if (getApps().length === 0) {
  initializeApp(firebaseConfig);
}
// -------------------------------

export default function PollsPage() {
  const [polls, setPolls] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadPolls() {
      try {
        const response = await allPolls();
        
        if (response.data && response.data.polls) {
          setPolls(response.data.polls);
        }
      } catch (err: any) {
        console.error("Σφάλμα Data Connect:", err);
        setError(err.message || 'Αποτυχία φόρτωσης');
      } finally {
        setLoading(false);
      }
    }

    loadPolls();
  }, []);

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif', maxWidth: '800px', margin: '0 auto', color: '#fff' }}>
      <div style={{ background: '#1e1e1e', padding: '30px', borderRadius: '12px', border: '1px solid #333' }}>
        <h1 style={{ color: '#61dafb', marginTop: 0 }}>Firebase Data Connect (Native) ⚡</h1>
        <p style={{ color: '#aaa' }}>Απευθείας σύνδεση με PostgreSQL μέσω GraphQL.</p>

        {loading && <p style={{ color: '#f39c12' }}>Φορτώνει από τη βάση...</p>}
        {error && <p style={{ color: '#e74c3c' }}>{error}</p>}

        {!loading && !error && polls.length === 0 && (
          <p>Δεν βρέθηκαν σφυγμομετρήσεις (polls).</p>
        )}

        {!loading && polls.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '20px' }}>
            {polls.map((poll) => (
              <div key={poll.id} style={{ padding: '15px', background: '#2d2d2d', borderRadius: '8px', border: '1px solid #444' }}>
                <h3 style={{ margin: '0 0 10px 0', color: '#fff' }}>{poll.question}</h3>
                <div style={{ fontSize: '0.85rem', color: '#888' }}>
                  <p style={{ margin: '5px 0' }}><strong>Δημιουργός:</strong> {poll.creator?.displayName || 'Άγνωστος'} ({poll.creator?.email || '-'})</p>
                  <p style={{ margin: '5px 0' }}><strong>Ημ. Λήξης:</strong> {new Date(poll.expiresAt).toLocaleString('el-GR')}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}