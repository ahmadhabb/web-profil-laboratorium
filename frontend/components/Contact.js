'use client';

import { useState } from 'react';
import Icon from '@/components/Icon';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

const EMPTY = { name: '', email: '', institution: '', purpose: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState({ state: 'idle', message: '' });

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus({ state: 'sending', message: '' });
    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Gagal mengirim pesan.');
      setStatus({ state: 'success', message: 'Pesan berhasil dikirim. Terima kasih!' });
      setForm(EMPTY);
    } catch (err) {
      setStatus({ state: 'error', message: err.message });
    }
  };

  return (
    <section id="kontak">
      <div className="container">
        <span className="section-eyebrow">Kontak</span>
        <h2 className="section-title">Mari Berkolaborasi</h2>
        <p className="section-sub">
          Kami terbuka untuk kerjasama riset, magang, dan kemitraan dengan industri
          maupun institusi.
        </p>

        <div className="contact-grid">
          <div className="contact-info">
            <div className="cinfo-item">
              <div className="cinfo-icon"><Icon name="location_on" /></div>
              <div>
                <h4>Alamat</h4>
                <p>
                  Gedung Teknik Informatika, Lantai 3, Ruang 301
                  <br />
                  Fakultas Teknik, Universitas Negeri
                  <br />
                  Jl. Kampus Raya No. 1, Kota
                </p>
              </div>
            </div>
            <div className="cinfo-item">
              <div className="cinfo-icon"><Icon name="mail" /></div>
              <div>
                <h4>Email</h4>
                <p>lab.riset@ft.universitas.ac.id</p>
              </div>
            </div>
            <div className="cinfo-item">
              <div className="cinfo-icon"><Icon name="call" /></div>
              <div>
                <h4>Telepon</h4>
                <p>(0123) 456-7890 ext. 301</p>
              </div>
            </div>
            <div className="cinfo-item">
              <div className="cinfo-icon"><Icon name="schedule" /></div>
              <div>
                <h4>Jam Operasional</h4>
                <p>Senin – Jumat: 08.00 – 17.00 WIB</p>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={onSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Nama Lengkap</label>
                <input
                  id="name" name="name" type="text" required
                  placeholder="Dr. Budi Santoso"
                  value={form.name} onChange={onChange}
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  id="email" name="email" type="email" required
                  placeholder="budi@institusi.ac.id"
                  value={form.email} onChange={onChange}
                />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="institution">Institusi / Perusahaan</label>
              <input
                id="institution" name="institution" type="text"
                placeholder="Universitas / Perusahaan Anda"
                value={form.institution} onChange={onChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="purpose">Keperluan</label>
              <select id="purpose" name="purpose" value={form.purpose} onChange={onChange}>
                <option value="">— Pilih Keperluan —</option>
                <option>Kolaborasi Riset</option>
                <option>Magang / Penelitian Mahasiswa</option>
                <option>Kemitraan Industri</option>
                <option>Undangan Seminar / Workshop</option>
                <option>Lainnya</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="message">Pesan</label>
              <textarea
                id="message" name="message" required
                placeholder="Ceritakan proposal atau kebutuhan Anda..."
                value={form.message} onChange={onChange}
              />
            </div>
            <button type="submit" className="btn-send" disabled={status.state === 'sending'}>
              {status.state === 'sending' ? 'Mengirim…' : 'Kirim Pesan →'}
            </button>
            {status.message && (
              <p className={`form-status ${status.state}`}>{status.message}</p>
            )}
          </form>
        </div>

        <div className="map-embed">
          <iframe
            title="Lokasi Universitas Bengkulu"
            src="https://maps.google.com/maps?q=Universitas%20Bengkulu&z=15&hl=id&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
