'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { apiFetch, logout } from '@/lib/auth';
import { SCHEMAS, RESOURCE_ORDER } from '@/lib/adminSchemas';
import AdminResource from '@/components/admin/AdminResource';
import Messages from '@/components/admin/Messages';
import Users from '@/components/admin/Users';
import Icon from '@/components/Icon';

const ICONS = {
  research: 'science',
  team: 'groups',
  publications: 'menu_book',
  facilities: 'apartment',
  news: 'newspaper',
  messages: 'mail',
  users: 'key',
};

export default function AdminPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);
  const [tab, setTab] = useState('research');
  const [sidebarOpen, setSidebarOpen] = useState(false);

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

  const contentTabs = RESOURCE_ORDER.map((key) => ({ key, label: SCHEMAS[key].label }));
  const otherTabs = [
    { key: 'messages', label: 'Pesan Masuk' },
    { key: 'users', label: 'Akun User' },
  ];

  const select = (key) => {
    setTab(key);
    setSidebarOpen(false);
  };

  const MenuItem = ({ item }) => (
    <button
      className={`admin-menu-item ${tab === item.key ? 'active' : ''}`}
      onClick={() => select(item.key)}
    >
      <Icon name={ICONS[item.key]} className="admin-menu-icon" />
      {item.label}
    </button>
  );

  return (
    <div className="admin-shell">
      <button
        className="admin-burger-float"
        onClick={() => setSidebarOpen(true)}
        aria-label="Buka menu"
      >
        <Icon name="menu" />
      </button>

      <aside className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="admin-sidebar-brand">
          <Icon name="settings" /> Admin LabRiset
        </div>

        <nav className="admin-menu">
          <p className="admin-menu-label">Konten</p>
          {contentTabs.map((item) => <MenuItem key={item.key} item={item} />)}

          <p className="admin-menu-label">Lainnya</p>
          {otherTabs.map((item) => <MenuItem key={item.key} item={item} />)}

          <p className="admin-menu-label">Navigasi</p>
          <a className="admin-sidebar-link" href="/" target="_blank" rel="noreferrer">
            <Icon name="language" className="admin-menu-icon" />
            Lihat Situs
          </a>
        </nav>

        <div className="admin-sidebar-foot">
          <div className="admin-sidebar-user">
            <div className="admin-avatar">
              {user?.username?.charAt(0).toUpperCase()}
            </div>
            <div>
              <div className="name">{user?.username}</div>
              <div className="sub">Administrator</div>
            </div>
          </div>
          <button className="admin-btn block" onClick={logout}>
            <Icon name="logout" /> Keluar
          </button>
        </div>
      </aside>

      <div
        className={`admin-overlay ${sidebarOpen ? 'show' : ''}`}
        onClick={() => setSidebarOpen(false)}
      />

      <div className="admin-content">
        <main className="admin-main">
          {RESOURCE_ORDER.includes(tab) && (
            <AdminResource resource={tab} label={SCHEMAS[tab].label} fields={SCHEMAS[tab].fields} />
          )}
          {tab === 'messages' && <Messages />}
          {tab === 'users' && <Users currentUser={user} />}
        </main>
      </div>
    </div>
  );
}
