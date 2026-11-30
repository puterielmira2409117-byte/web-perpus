"use client";

import { useState, FormEvent } from "react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Konsultasi Penelusuran Referensi");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <main className="max-w-6xl mx-auto px-6 py-12">
      {/* Header Halaman (Wajib H1 sesuai Tugas 9) */}
      <div className="border-b border-[#14362B]/15 pb-8 mb-10">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C5A059]">
          Layanan Bantuan & Aspirasi
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#14362B] mt-2">
          Kontak & Tanya Pustakawan
        </h1>
        <p className="text-[#1C2522]/75 mt-2 max-w-2xl leading-relaxed">
          Sampaikan pertanyaan seputar penelusuran sumber ilmiah, layanan administrasi
          bebas pustaka, maupun usulan pengadaan koleksi buku baru.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Informasi Meja Layanan */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#14362B] text-[#FAF8F5] p-8 rounded-2xl space-y-5">
            <h2 className="font-serif text-2xl font-bold">
              Meja Layanan Referensi
            </h2>
            <p className="text-sm text-[#FAF8F5]/80 leading-relaxed">
              Tim pustakawan kami siap merespons pesan Anda pada hari kerja maksimal
              dalam waktu 1×24 jam.
            </p>

            <div className="space-y-3 text-sm pt-2 border-t border-[#FAF8F5]/15">
              <p>
                <span className="text-[#C5A059] block text-xs uppercase tracking-wider">
                  Alamat Gedung
                </span>
                Gedung Perpustakaan Pusat Lt. 1, Jl. Akademika No. 10
              </p>
              <p>
                <span className="text-[#C5A059] block text-xs uppercase tracking-wider">
                  Pos-el Resmi
                </span>
                layanan@pustakadigital.ac.id
              </p>
              <p>
                <span className="text-[#C5A059] block text-xs uppercase tracking-wider">
                  Telepon Meja Sirkulasi
                </span>
                (024) 7654-3210
              </p>
            </div>
          </div>
        </div>

        {/* Formulir Kontak Interaktif */}
        <div className="lg:col-span-7">
          <div className="bg-white p-8 rounded-2xl border border-[#14362B]/10 shadow-sm">
            {submitted && (
              <div
                role="status"
                className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm"
              >
                <strong>[Simulasi Terkirim]</strong> Terima kasih! Pesan Anda telah
                diterima oleh meja layanan pustakawan kami.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="name"
                  className="block text-xs font-bold uppercase tracking-wider text-[#14362B] mb-2"
                >
                  Nama Lengkap
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Masukkan nama lengkap Anda"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#14362B]"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-xs font-bold uppercase tracking-wider text-[#14362B] mb-2"
                >
                  Alamat Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@institusi.ac.id"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#14362B]"
                />
              </div>

              <div>
                <label
                  htmlFor="topic"
                  className="block text-xs font-bold uppercase tracking-wider text-[#14362B] mb-2"
                >
                  Topik Layanan
                </label>
                <select
                  id="topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#14362B]"
                >
                  <option value="Konsultasi Penelusuran Referensi">
                    Konsultasi Penelusuran Referensi
                  </option>
                  <option value="Usulan Pengadaan Buku Baru">
                    Usulan Pengadaan Buku Baru
                  </option>
                  <option value="Layanan Bebas Pustaka">
                    Layanan Bebas Pustaka
                  </option>
                  <option value="Reservasi Ruang Diskusi">
                    Reservasi Ruang Diskusi
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-bold uppercase tracking-wider text-[#14362B] mb-2"
                >
                  Detail Pertanyaan atau Usulan
                </label>
                <textarea
                  id="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tuliskan detail kebutuhan referensi atau judul buku yang diusulkan..."
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#14362B]"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto bg-[#14362B] hover:bg-[#1E4D3E] text-[#FAF8F5] px-8 py-3.5 rounded-xl text-sm font-semibold transition shadow-sm"
              >
                Kirim Pesan ke Pustakawan
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}