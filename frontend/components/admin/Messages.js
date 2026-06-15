'use client';

import { useEffect, useState, useCallback } from 'react';
import { apiFetch } from '@/lib/auth';
import Icon from '@/components/Icon';

export default function Messages() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setItems((await apiFetch('/api/messages')) || []);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const remove = async (id) => {
    if (!window.confirm('Hapus pesan ini?')) return;
    try {
      await apiFetch(`/api/messages/${id}`, { method: 'DELETE' });
      await load();
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <div className="admin-panel">
      <div className="admin-panel-head">
        <h2>Pesan Masuk <span className="admin-count">{items.length}</span></h2>
      </div>
      {error && <p className="admin-error">{error}</p>}
      {loading ? (
        <p className="admin-muted">Memuat…</p>
      ) : items.length === 0 ? (
        <p className="admin-muted">Belum ada pesan.</p>
      ) : (
        <ul className="admin-list">
          {items.map((m) => (
            <li className="admin-msg" key={m.id}>
              <div className="admin-msg-head">
                <strong>{m.name}</strong>
                <span>{m.email}</span>
                <span className="admin-muted">{m.created_at}</span>
                <button className="admin-btn danger" onClick={() => remove(m.id)}>Hapus</button>
              </div>
              {(m.institution || m.purpose) && (
                <div className="admin-msg-meta">
                  {m.institution && <span><Icon name="business" /> {m.institution}</span>}
                  {m.purpose && <span><Icon name="sell" /> {m.purpose}</span>}
                </div>
              )}
              <p className="admin-msg-body">{m.message}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
