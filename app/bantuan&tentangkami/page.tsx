"use client";

import { useState, FormEvent } from "react";
import { LIBRARIANS_DATA, NEWS_DATA, FAQ_DATA } from "../../data/libraryData";

export default function BantuanPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [selectedNews, setSelectedNews] = useState<(typeof NEWS_DATA)[0] | null>(null);
  const [contactSent, setContactSent] = useState(false);

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    setContactSent(true);
  };

  return (
    <main className="max-w-7xl mx-auto px-6 py-12 space-y-20">
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
          Kategori 05 • Pusat Informasi & Dukungan
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 mt-1">
          Bantuan & Tentang Kami
        </h1>
        <p className="text-slate-600 mt-2 max-w-2xl text-sm sm:text-base">
          Hubungi tim pustakawan kami, temukan jawaban atas pertanyaan umum, kenal
          lebih dekat pengelola perpustakaan, serta ikuti agenda literasi terbaru.
        </p>
      </div>

      {/* 5.1 Tanya Pustakawan & 5.2 FAQ */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Tanya / Kontak Pustakawan */}
        <section id="kontak" className="lg:col-span-6 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-5">
          <div>
            <span className="text-xs font-bold uppercase text-blue-600">5.1 • Meja Referensi</span>
            <h2 className="font-serif text-2xl font-bold text-slate-900 mt-1">
              Tanya / Kontak Pustakawan
            </h2>
          </div>

          {contactSent && (
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm">
              <strong>[Simulasi Terkirim]</strong> Pertanyaan Anda telah diteruskan ke pustakawan bertugas.
            </div>
          )}

          <form onSubmit={handleContactSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Nama Lengkap</label>
              <input type="text" required placeholder="Masukkan nama Anda" className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Email</label>
              <input type="email" required placeholder="email@kampus.ac.id" className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Pertanyaan / Kebutuhan Referensi</label>
              <textarea rows={4} required placeholder="Tuliskan pertanyaan Anda..." className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm" />
            </div>
            <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl text-sm font-semibold">
              Kirim Pesan ke Pustakawan
            </button>
          </form>
        </section>

        {/* FAQ / Bantuan */}
        <section id="faq" className="lg:col-span-6 space-y-5">
          <div>
            <span className="text-xs font-bold uppercase text-blue-600">5.2 • Pusat Bantuan</span>
            <h2 className="font-serif text-2xl font-bold text-slate-900 mt-1">
              Pertanyaan yang Sering Diajukan (FAQ)
            </h2>
          </div>

          <div className="space-y-3">
            {FAQ_DATA.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question} className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-bold text-sm text-slate-900 hover:bg-slate-50 cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <span className="text-blue-600 text-lg">{isOpen ? "−" : "+"}</span>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-2 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* 5.3 Profil Pustakawan */}
      <section id="pustakawan" className="space-y-6">
        <div>
          <span className="text-xs font-bold uppercase text-blue-600">5.3 • Sumber Daya Manusia</span>
          <h2 className="font-serif text-2xl font-bold text-slate-900 mt-1">
            Profil Pustakawan Profesional
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {LIBRARIANS_DATA.map((lib) => (
            <div key={lib.email} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-950 text-sky-300 flex items-center justify-center font-bold text-base shrink-0">
                {lib.initials}
              </div>
              <div className="space-y-1">
                <h3 className="font-bold text-base text-slate-900">{lib.name}</h3>
                <p className="text-xs font-semibold text-blue-600">{lib.role}</p>
                <p className="text-xs text-slate-500">{lib.specialty}</p>
                <p className="text-xs text-slate-400 pt-1">{lib.email}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5.4 Berita & Agenda Kegiatan */}
      <section id="berita" className="space-y-6">
        <div>
          <span className="text-xs font-bold uppercase text-blue-600">5.4 • Informasi Terkini</span>
          <h2 className="font-serif text-2xl font-bold text-slate-900 mt-1">
            Berita & Agenda Kegiatan
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {NEWS_DATA.map((item) => (
            <article key={item.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="font-bold text-blue-600">{item.category}</span>
                  <span className="text-slate-400">{item.date}</span>
                </div>
                <h3 className="font-bold text-base text-slate-900">{item.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{item.summary}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedNews(item)}
                className="self-start text-xs font-bold text-blue-600 hover:underline cursor-pointer"
              >
                Baca Selengkapnya →
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* Modal Detail Berita */}
      {selectedNews && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white max-w-lg w-full rounded-3xl p-7 shadow-2xl space-y-4">
            <span className="text-xs font-bold text-blue-600 uppercase">
              {selectedNews.category} • {selectedNews.date}
            </span>
            <h3 className="font-serif text-2xl font-bold text-slate-900">{selectedNews.title}</h3>
            <p className="text-sm text-slate-700 leading-relaxed">{selectedNews.content}</p>
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedNews(null)}
                className="px-5 py-2.5 rounded-xl bg-blue-600 text-white text-xs font-bold"
              >
                Tutup Berita
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}