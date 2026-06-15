'use client';

import { useEffect, useState, useCallback } from 'react';
import { apiFetch, uploadFile } from '@/lib/auth';
import { resolveImage } from '@/lib/media';
import { toISODate } from '@/lib/format';
import { TEAM_LINKS } from '@/lib/links';
import Icon from '@/components/Icon';

// Daftar tahun 1950 .. tahun sekarang (terbaru di atas)
const CURRENT_YEAR = new Date().getFullYear();
const YEARS = [];
for (let y = CURRENT_YEAR; y >= 1950; y--) YEARS.push(y);

// Ubah satu item DB -> nilai form (string) sesuai tipe field
function itemToForm(fields, item) {
  const form = {};
  for (const f of fields) {
    const v = item ? item[f.name] : undefined;
    if (f.type === 'json') form[f.name] = v != null ? JSON.stringify(v, null, 2) : '';
    else if (f.type === 'date') form[f.name] = toISODate(v);
    else if (f.type === 'year') form[f.name] = v != null && v !== '' ? String(v) : String(CURRENT_YEAR);
    else if (f.type === 'links') {
      const arr = Array.isArray(v) ? v : [];
      const obj = {};
      for (const l of TEAM_LINKS) {
        const found = arr.find((x) => x && x.title === l.key);
        obj[l.key] = found && found.url ? String(found.url) : '';
      }
      form[f.name] = obj;
    } else form[f.name] = v != null ? String(v) : '';
  }
  return form;
}

// Ubah nilai form -> payload yang dikirim ke API
function formToPayload(fields, form) {
  const payload = {};
  for (const f of fields) {
    const raw = form[f.name];
    if (f.type === 'links') {
      const obj = raw || {};
      payload[f.name] = TEAM_LINKS
        .filter((l) => String(obj[l.key] || '').trim())
        .map((l) => ({ title: l.key, url: String(obj[l.key]).trim() }));
    } else if (f.type === 'number' || f.type === 'year') {
      payload[f.name] = raw === '' ? 0 : Number(raw);
    } else if (f.type === 'json') {
      payload[f.name] = raw.trim() === '' ? [] : JSON.parse(raw); // bisa throw -> ditangkap caller
    } else {
      payload[f.name] = raw;
    }
  }
  return payload;
}

export default function AdminResource({ resource, label, fields }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null); // null = tidak ada form, 'new' = tambah
  const [form, setForm] = useState({});
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(null); // nama field yang sedang upload

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await apiFetch(`/api/${resource}`);
      setItems(data || []);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [resource]);

  useEffect(() => { load(); }, [load]);

  const startCreate = () => {
    setEditingId('new');
    setForm(itemToForm(fields, null));
    setError('');
  };

  const startEdit = (item) => {
    setEditingId(item.id);
    setForm(itemToForm(fields, item));
    setError('');
  };

  const cancel = () => { setEditingId(null); setError(''); };

  const onChange = (name, value) => setForm((f) => ({ ...f, [name]: value }));

  const onChangeLink = (field, key, value) =>
    setForm((f) => ({ ...f, [field]: { ...(f[field] || {}), [key]: value } }));

  const handleUpload = async (name, file) => {
    if (!file) return;
    setUploading(name);
    setError('');
    try {
      const url = await uploadFile(file);
      onChange(name, url);
    } catch (e) {
      setError(e.message);
    } finally {
      setUploading(null);
    }
  };

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      let payload;
      try {
        payload = formToPayload(fields, form);
      } catch {
        throw new Error('Format JSON pada salah satu field tidak valid.');
      }
      if (editingId === 'new') {
        await apiFetch(`/api/${resource}`, { method: 'POST', body: JSON.stringify(payload) });
      } else {
        await apiFetch(`/api/${resource}/${editingId}`, { method: 'PUT', body: JSON.stringify(payload) });
      }
      setEditingId(null);
      await load();
    } catch (e2) {
      setError(e2.message);
    } finally {
      setSaving(false);
    }
  };

  const remove = async (item) => {
    if (!window.confirm(`Hapus item ini?\n\n${item[fields[0].name]}`)) return;
    setError('');
    try {
      await apiFetch(`/api/${resource}/${item.id}`, { method: 'DELETE' });
      await load();
    } catch (e) {
      setError(e.message);
    }
  };

  const primary = fields[0].name;
  const secondary = fields[1] ? fields[1].name : null;

  return (
    <div className="admin-panel">
      <div className="admin-panel-head">
        <h2>{label} <span className="admin-count">{items.length}</span></h2>
        {editingId === null && (
          <button className="admin-btn primary" onClick={startCreate}>+ Tambah</button>
        )}
      </div>

      {error && <p className="admin-error">{error}</p>}

      {editingId !== null && (
        <form className="admin-form" onSubmit={save}>
          <h3>{editingId === 'new' ? `Tambah ${label}` : `Edit ${label} #${editingId}`}</h3>
          {fields.map((f) => (
            <div className="admin-field" key={f.name}>
              <label htmlFor={`${resource}-${f.name}`}>{f.label}</label>
              {f.type === 'image' ? (
                <div className="admin-image-field">
                  <div className="admin-image-row">
                    <input
                      id={`${resource}-${f.name}`}
                      type="text"
                      value={form[f.name] ?? ''}
                      placeholder="https://... atau klik Upload"
                      onChange={(e) => onChange(f.name, e.target.value)}
                    />
                    <label className="admin-upload-btn">
                      <Icon name="upload" />
                      {uploading === f.name ? 'Mengunggah…' : 'Upload'}
                      <input
                        type="file"
                        accept="image/*"
                        hidden
                        disabled={uploading === f.name}
                        onChange={(e) => handleUpload(f.name, e.target.files[0])}
                      />
                    </label>
                  </div>
                  {form[f.name] && (
                    <div className="admin-image-preview">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={resolveImage(form[f.name])} alt="" />
                    </div>
                  )}
                </div>
              ) : f.type === 'date' ? (
                <input
                  id={`${resource}-${f.name}`}
                  type="date"
                  value={form[f.name] ?? ''}
                  onChange={(e) => onChange(f.name, e.target.value)}
                />
              ) : f.type === 'year' ? (
                <select
                  id={`${resource}-${f.name}`}
                  value={form[f.name] ?? ''}
                  onChange={(e) => onChange(f.name, e.target.value)}
                >
                  <option value="">— Pilih Tahun —</option>
                  {YEARS.map((y) => (
                    <option key={y} value={y}>{y}</option>
                  ))}
                </select>
              ) : f.type === 'links' ? (
                <div className="admin-links-field">
                  {TEAM_LINKS.map((l) => (
                    <div className="admin-links-row" key={l.key}>
                      <span className="admin-links-label">
                        <Icon name={l.icon} /> {l.label}
                      </span>
                      <input
                        type="text"
                        value={(form[f.name] && form[f.name][l.key]) || ''}
                        placeholder={l.placeholder}
                        onChange={(e) => onChangeLink(f.name, l.key, e.target.value)}
                      />
                    </div>
                  ))}
                </div>
              ) : f.type === 'textarea' || f.type === 'json' ? (
                <textarea
                  id={`${resource}-${f.name}`}
                  value={form[f.name] ?? ''}
                  placeholder={f.placeholder || ''}
                  rows={f.type === 'json' ? 5 : 3}
                  onChange={(e) => onChange(f.name, e.target.value)}
                />
              ) : (
                <input
                  id={`${resource}-${f.name}`}
                  type={f.type === 'number' ? 'number' : 'text'}
                  value={form[f.name] ?? ''}
                  placeholder={f.placeholder || ''}
                  onChange={(e) => onChange(f.name, e.target.value)}
                />
              )}
            </div>
          ))}
          <div className="admin-form-actions">
            <button className="admin-btn primary" type="submit" disabled={saving}>
              {saving ? 'Menyimpan…' : 'Simpan'}
            </button>
            <button className="admin-btn" type="button" onClick={cancel}>Batal</button>
          </div>
        </form>
      )}

      {loading ? (
        <p className="admin-muted">Memuat…</p>
      ) : (
        <ul className="admin-list">
          {items.length === 0 && <li className="admin-muted">Belum ada data.</li>}
          {items.map((item) => (
            <li className="admin-list-item" key={item.id}>
              <div className="admin-list-text">
                <strong>{String(item[primary])}</strong>
                {secondary && <span>{String(item[secondary] ?? '')}</span>}
              </div>
              <div className="admin-list-actions">
                <button className="admin-btn" onClick={() => startEdit(item)}>Edit</button>
                <button className="admin-btn danger" onClick={() => remove(item)}>Hapus</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
