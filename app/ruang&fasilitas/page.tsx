"use client";

import { useState, FormEvent } from "react";

const FLOORS = [
  {
    floor: "Lantai 1",
    title: "Area Sirkulasi, Loker Pintar & Ruang Baca Komunal",
    facilities: [
      "Meja Layanan Sirkulasi & Peminjaman Mandiri",
      "Ruang Baca Komunal (Kapasitas 150 Kursi + Stopkontak)",
      "Area Koleksi Local Content & Terbitan Berkala",
    ],
  },
  {
    floor: "Lantai 2",
    title: "Koleksi Buku Teks Utama & Bilik Diskusi Kelompok",
    facilities: [
      "Rak Koleksi Buku Teks (Klasifikasi DDC 000–999)",
      "6 Ruang Diskusi Kolaboratif Kedap Suara",
      "Terminal OPAC Pencarian Katalog Cepat",
    ],
  },
  {
    floor: "Lantai 3",
    title: "Zona Riset Tenang, E-Skripsi & Klinik Literasi",
    facilities: [
      "Ruang Baca Tenang Khusus Penulisan Tugas Akhir",
      "Laboratorium Komputer Akses E-Journal & E-Skripsi",
      "Meja Konsultasi Klinik Sitasi Pustakawan",
    ],
  },
];

export default function RuangPage() {
  const [selectedFloor, setSelectedFloor] = useState(0);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const handleBooking = (e: FormEvent) => {
    e.preventDefault();
    setBookingSuccess(true);
  };

  return (
    <main className="max-w-7xl mx-auto px-6 py-12 space-y-16">
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
          Kategori 04 • Infrastruktur Fisik & Kenyamanan
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 mt-1">
          Ruang & Fasilitas Perpustakaan
        </h1>
        <p className="text-slate-600 mt-2 max-w-2xl text-sm sm:text-base">
          Informasi jam operasional layanan fisik, denah tata ruang tiap lantai,
          serta formulir pemesanan ruang baca komunal dan bilik diskusi.
        </p>
      </div>

      {/* 4.1 Jam Layanan & 4.3 Denah Fasilitas */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Jam Layanan */}
        <section id="jam" className="lg:col-span-5 bg-blue-950 text-white p-8 rounded-3xl flex flex-col justify-between space-y-6">
          <div>
            <span className="text-xs font-bold uppercase text-sky-300">4.1 • Waktu Operasional</span>
            <h2 className="font-serif text-2xl font-bold mt-1">Jam Layanan Gedung</h2>
            <p className="text-xs text-blue-200/80 mt-2">
              Portal katalog dan repositori digital tetap beroperasi 24 jam penuh di luar jam buka gedung.
            </p>
          </div>

          <div className="space-y-3 text-sm border-t border-blue-800 pt-5">
            <div className="flex justify-between">
              <span className="text-blue-200">Senin – Kamis</span>
              <span className="font-bold text-sky-300">07.30 – 20.00 WIB</span>
            </div>
            <div className="flex justify-between">
              <span className="text-blue-200">Jumat</span>
              <span className="font-bold text-sky-300">07.30 – 19.00 WIB</span>
            </div>
            <div className="flex justify-between">
              <span className="text-blue-200">Sabtu</span>
              <span className="font-bold text-sky-300">08.00 – 15.00 WIB</span>
            </div>
            <div className="flex justify-between">
              <span className="text-blue-200">Minggu & Libur Nasional</span>
              <span className="text-blue-300/60">Tutup</span>
            </div>
          </div>
        </section>

        {/* Denah & Fasilitas Interaktif */}
        <section id="denah" className="lg:col-span-7 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
          <div>
            <span className="text-xs font-bold uppercase text-blue-600">4.3 • Pemetaan Gedung</span>
            <h2 className="font-serif text-2xl font-bold text-slate-900 mt-1">
              Denah & Fasilitas Per Lantai
            </h2>
          </div>

          <div className="flex gap-2">
            {FLOORS.map((f, idx) => (
              <button
                key={f.floor}
                type="button"
                onClick={() => setSelectedFloor(idx)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                  selectedFloor === idx
                    ? "bg-blue-600 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-blue-50"
                }`}
              >
                {f.floor}
              </button>
            ))}
          </div>

          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-4">
            <h3 className="font-bold text-lg text-blue-950">
              {FLOORS[selectedFloor].floor}: {FLOORS[selectedFloor].title}
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-700">
              {FLOORS[selectedFloor].facilities.map((fac) => (
                <li key={fac} className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-blue-600" />
                  <span>{fac}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      {/* 4.2 Ruang Baca Komunal & Formulir Reservasi */}
      <section id="reservasi-ruang" className="bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-sm">
        <div className="max-w-2xl space-y-6">
          <div>
            <span className="text-xs font-bold uppercase text-blue-600">4.2 • Pemesanan Tempat</span>
            <h2 className="font-serif text-2xl font-bold text-slate-900 mt-1">
              Reservasi Ruang Baca Komunal & Bilik Diskusi
            </h2>
          </div>

          {bookingSuccess && (
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm">
              <strong>[Simulasi Berhasil]</strong> Reservasi ruang Anda telah tercatat. Tunjukkan kode booking kepada petugas lobi saat kedatangan.
            </div>
          )}

          <form onSubmit={handleBooking} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Nama Pemesan</label>
                <input type="text" required placeholder="Nama lengkap" className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Pilihan Zona Ruang</label>
                <select className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm bg-white">
                  <option>Ruang Baca Komunal (Lantai 1)</option>
                  <option>Bilik Diskusi Kelompok A (Lantai 2)</option>
                  <option>Zona Riset Tenang (Lantai 3)</option>
                </select>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Tanggal Penggunaan</label>
                <input type="date" required defaultValue="2026-12-01" className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Sesi Waktu</label>
                <select className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm bg-white">
                  <option>Sesi Pagi (08.00 – 12.00 WIB)</option>
                  <option>Sesi Siang (13.00 – 16.30 WIB)</option>
                  <option>Sesi Sore (17.00 – 20.00 WIB)</option>
                </select>
              </div>
            </div>
            <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl text-sm font-semibold">
              Konfirmasi Reservasi Ruang
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}