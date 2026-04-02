'use client';

import { useState } from 'react';

type User = {
  id: string;
  display_name: string;
  email: string;
  created_at: string;
};

export default function PhpProxyPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [status, setStatus] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const fetchUsers = async () => {
    setLoading(true);
    setStatus('Φορτώνει...');
    
    try {
      const response = await fetch('/api/php');
      const data = await response.json();

      if (data.status === 'success') {
        setUsers(data.data);
        setStatus(data.message);
      } else {
        setStatus(data.message || 'Προέκυψε σφάλμα');
      }
    } catch (error) {
      setStatus('Σφάλμα σύνδεσης με το API.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif', maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ 
        background: 'white', 
        padding: '30px', 
        borderRadius: '12px', 
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        color: '#333' // <-- ΕΔΩ ΕΙΝΑΙ Η ΜΑΓΕΙΑ ΓΙΑ ΝΑ ΦΑΙΝΟΝΤΑΙ ΣΚΟΥΡΑ ΤΑ ΓΡΑΜΜΑΤΑ
      }}>
        <h1 style={{ color: '#4F5D95', marginTop: 0 }}>Next.js Proxy & PHP 🐘</h1>
        <p style={{ color: '#555' }}>Λήψη δεδομένων μέσω του <strong>/api/php</strong> (Reverse Proxy του Next.js).</p>

        <button 
          onClick={fetchUsers} 
          disabled={loading}
          style={{ padding: '12px 24px', background: '#4F5D95', color: 'white', border: 'none', borderRadius: '6px', cursor: loading ? 'not-allowed' : 'pointer', marginTop: '10px' }}
        >
          {loading ? 'Φορτώνει...' : 'Τράβηξε τους Χρήστες (GET)'}
        </button>

        <h3 style={{ color: '#28a745', marginTop: '20px' }}>{status}</h3>

        {users.length > 0 && (
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px', color: '#222' }}>
            <thead>
              <tr style={{ background: '#f8f9fa', textAlign: 'left' }}>
                <th style={{ padding: '12px', borderBottom: '2px solid #ddd' }}>Όνομα</th>
                <th style={{ padding: '12px', borderBottom: '2px solid #ddd' }}>Email</th>
                <th style={{ padding: '12px', borderBottom: '2px solid #ddd' }}>ID</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td style={{ padding: '12px', borderBottom: '1px solid #eee' }}><strong>{user.display_name || '-'}</strong></td>
                  <td style={{ padding: '12px', borderBottom: '1px solid #eee' }}>{user.email || '-'}</td>
                  <td style={{ padding: '12px', borderBottom: '1px solid #eee', fontSize: '0.8rem', color: '#666' }}>{user.id}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}