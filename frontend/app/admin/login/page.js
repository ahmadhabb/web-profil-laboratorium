'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { login } from '@/lib/auth';

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await login(form.username, form.password);
      router.push('/admin');
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-wrap">
      <form className="admin-login-card" onSubmit={onSubmit}>
        <h1>Admin LabRiset</h1>
        <p className="admin-muted">Masuk untuk mengelola konten.</p>

        {error && <p className="admin-error">{error}</p>}

        <div className="admin-field">
          <label htmlFor="username">Username</label>
          <input
            id="username" type="text" required autoFocus value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })}
          />
        </div>
        <div className="admin-field">
          <label htmlFor="password">Password</label>
          <input
            id="password" type="password" required value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
        </div>
        <button className="admin-btn primary block" type="submit" disabled={loading}>
          {loading ? 'Memproses…' : 'Masuk'}
        </button>

        <a className="admin-back" href="/">← Kembali ke situs</a>
      </form>
    </div>
  );
}
