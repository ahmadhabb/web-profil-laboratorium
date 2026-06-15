'use client';

import { useEffect, useState, useCallback } from 'react';
import { apiFetch } from '@/lib/auth';

export default function Users({ currentUser }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [form, setForm] = useState({ username: '', password: '' });
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setItems((await apiFetch('/api/auth/users')) || []);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const create = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    setNotice('');
    try {
      await apiFetch('/api/auth/register', { method: 'POST', body: JSON.stringify(form) });
      setNotice(`User "${form.username}" berhasil dibuat.`);
      setForm({ username: '', password: '' });
      await load();
    } catch (e2) {
      setError(e2.message);
    } finally {
      setSaving(false);
    }
  };

  const remove = async (u) => {
    if (!window.confirm(`Hapus user "${u.username}"?`)) return;
    setError('');
    try {
      await apiFetch(`/api/auth/users/${u.id}`, { method: 'DELETE' });
      await load();
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <div className="admin-panel">
      <div className="admin-panel-head">
        <h2>Akun User <span className="admin-count">{items.length}</span></h2>
      </div>
      {error && <p className="admin-error">{error}</p>}
      {notice && <p className="admin-notice">{notice}</p>}

      <form className="admin-form" onSubmit={create}>
        <h3>Tambah User Baru</h3>
        <div className="admin-field">
          <label htmlFor="new-username">Username</label>
          <input
            id="new-username" type="text" required value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })}
          />
        </div>
        <div className="admin-field">
          <label htmlFor="new-password">Password (min. 6 karakter)</label>
          <input
            id="new-password" type="password" required minLength={6} value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
        </div>
        <div className="admin-form-actions">
          <button className="admin-btn primary" type="submit" disabled={saving}>
            {saving ? 'Menyimpan…' : 'Buat User'}
          </button>
        </div>
      </form>

      {loading ? (
        <p className="admin-muted">Memuat…</p>
      ) : (
        <ul className="admin-list">
          {items.map((u) => (
            <li className="admin-list-item" key={u.id}>
              <div className="admin-list-text">
                <strong>
                  {u.username}{currentUser && u.id === currentUser.id ? ' (Anda)' : ''}
                </strong>
                <span>Dibuat: {u.created_at}</span>
              </div>
              <div className="admin-list-actions">
                {(!currentUser || u.id !== currentUser.id) && (
                  <button className="admin-btn danger" onClick={() => remove(u)}>Hapus</button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
