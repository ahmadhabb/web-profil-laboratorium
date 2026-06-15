'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { apiFetch, logout } from '@/lib/auth';
import { SCHEMAS, RESOURCE_ORDER } from '@/lib/adminSchemas';
import AdminResource from '@/components/admin/AdminResource';
import Messages from '@/components/admin/Messages';
import Users from '@/components/admin/Users';

export default function AdminPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);
  const [tab, setTab] = useState('research');

  useEffect(() => {
    apiFetch('/api/auth/me')
      .then((data) => {
        setUser(data.user);
        setChecking(false);
      })
      .catch(() => router.push('/admin/login'));
  }, [router]);

  if (checking) {
    return <div className="admin-login-wrap"><p className="admin-muted">Memeriksa sesi…</p></div>;
  }

  const tabs = [
    ...RESOURCE_ORDER.map((key) => ({ key, label: SCHEMAS[key].label })),
    { key: 'messages', label: 'Pesan' },
    { key: 'users', label: 'User' },
  ];

  return (
    <div className="admin-wrap">
      <header className="admin-header">
        <div className="admin-brand">⚙️ Admin LabRiset</div>
        <div className="admin-header-right">
          <a className="admin-link" href="/" target="_blank" rel="noreferrer">Lihat Situs ↗</a>
          <span className="admin-user">👤 {user?.username}</span>
          <button className="admin-btn" onClick={logout}>Keluar</button>
        </div>
      </header>

      <nav className="admin-tabs">
        {tabs.map((t) => (
          <button
            key={t.key}
            className={`admin-tab ${tab === t.key ? 'active' : ''}`}
            onClick={() => setTab(t.key)}
          >
            {t.label}
          </button>
        ))}
      </nav>

      <main className="admin-main">
        {RESOURCE_ORDER.includes(tab) && (
          <AdminResource resource={tab} label={SCHEMAS[tab].label} fields={SCHEMAS[tab].fields} />
        )}
        {tab === 'messages' && <Messages />}
        {tab === 'users' && <Users currentUser={user} />}
      </main>
    </div>
  );
}
