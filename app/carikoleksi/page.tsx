"use client";

import { useState, useMemo } from "react";
import { BOOKS_DATA, Book } from "../../data/books";

const CATEGORIES = [
  "Semua",
  "Teknologi & Desain",
  "Sains & Matematika",
  "Sastra & Humaniora",
  "Ekonomi & Bisnis",
];

export default function CatalogPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [notification, setNotification] = useState<string | null>(null);

  const filteredBooks = useMemo(() => {
    return BOOKS_DATA.filter((book) => {
      const matchesSearch =
        book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.isbn.includes(searchQuery);
      const matchesCategory =
        selectedCategory === "Semua" || book.category === selectedCategory;
      const matchesAvailability = !onlyAvailable || book.available;

      return matchesSearch && matchesCategory && matchesAvailability;
    });
  }, [searchQuery, selectedCategory, onlyAvailable]);

  const handleTransactionSimulation = (book: Book) => {
    const action = book.available ? "Peminjaman" : "Reservasi antrean";
    setNotification(
      `[Simulasi Berhasil] Permintaan ${action} untuk buku "${book.title}" (${book.location}) telah dicatat ke akun Anda.`
    );
    setSelectedBook(null);
    setTimeout(() => setNotification(null), 6000);
  };

  return (
    <main className="max-w-6xl mx-auto px-6 py-12">
      {/* Header Halaman (Wajib H1 sesuai Tugas 9) */}
      <div className="border-b border-[#14362B]/15 pb-8 mb-8">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C5A059]">
          Direktori Koleksi
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#14362B] mt-2">
          Katalog Koleksi Perpustakaan Digital
        </h1>
        <p className="text-[#1C2522]/75 mt-2 max-w-2xl leading-relaxed">
          Telusuri seluruh koleksi buku cetak dan digital berdasarkan judul, nama
          penulis, nomor ISBN, atau kelompok bidang keilmuan.
        </p>
      </div>

      {/* Notifikasi Interaktif */}
      {notification && (
        <div
          role="status"
          className="mb-8 p-4 rounded-xl bg-[#14362B] text-[#FAF8F5] border border-[#C5A059] flex items-center justify-between gap-4 shadow-md"
        >
          <p className="text-sm">{notification}</p>
          <button
            type="button"
            onClick={() => setNotification(null)}
            className="text-xs text-[#C5A059] font-semibold hover:underline"
          >
            Tutup
          </button>
        </div>
      )}

      {/* Panel Pencarian & Filter */}
      <div className="bg-white p-6 rounded-2xl border border-[#14362B]/10 shadow-sm mb-10 space-y-5">
        <div className="flex flex-col md:flex-row gap-4">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari judul buku, penulis, atau ISBN..."
            aria-label="Cari koleksi buku"
            className="flex-1 px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#14362B]"
          />
          <label className="inline-flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#FAF8F5] border border-slate-200 text-sm cursor-pointer select-none">
            <input
              type="checkbox"
              checked={onlyAvailable}
              onChange={(e) => setOnlyAvailable(e.target.checked)}
              className="accent-[#14362B] w-4 h-4"
            />
            <span>Hanya yang tersedia di rak</span>
          </label>
        </div>

        {/* Filter Kategori */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition ${
                  active
                    ? "bg-[#14362B] text-[#FAF8F5]"
                    : "bg-[#FAF8F5] text-[#1C2522]/80 hover:bg-[#14362B]/10"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Hasil Pencarian */}
      <p className="text-sm text-[#1C2522]/70 mb-6">
        Menampilkan <strong className="text-[#14362B]">{filteredBooks.length}</strong>{" "}
        koleksi buku
      </p>

      {filteredBooks.length === 0 ? (
        <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-12 text-center">
          <p className="font-serif text-xl font-bold text-[#14362B]">
            Koleksi tidak ditemukan
          </p>
          <p className="text-sm text-[#1C2522]/70 mt-2">
            Coba ubah kata kunci pencarian atau atur ulang filter kategori.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredBooks.map((book) => (
            <article
              key={book.id}
              className="bg-white rounded-2xl border border-[#14362B]/10 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col"
            >
              <div
                className={`h-40 bg-gradient-to-br ${book.coverGradient} p-5 flex flex-col justify-between text-[#FAF8F5]`}
              >
                <span className="text-[11px] uppercase tracking-wider text-[#C5A059] font-semibold">
                  {book.category}
                </span>
                <h2 className="font-serif text-lg font-bold leading-snug line-clamp-2">
                  {book.title}
                </h2>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <p className="text-sm font-semibold text-[#14362B]">{book.author}</p>
                  <p className="text-xs text-[#1C2522]/60 mt-1">
                    ISBN: {book.isbn} • {book.year}
                  </p>
                  <p className="text-xs text-[#1C2522]/70 mt-2">
                    Lokasi: <span className="font-medium">{book.location}</span>
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                  <span
                    className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                      book.available
                        ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                        : "bg-amber-50 text-amber-800 border border-amber-200"
                    }`}
                  >
                    {book.available ? "Tersedia" : "Dipinjam"}
                  </span>

                  <button
                    type="button"
                    onClick={() => setSelectedBook(book)}
                    className="bg-[#14362B] text-[#FAF8F5] hover:bg-[#1E4D3E] px-4 py-2 rounded-lg text-xs font-semibold transition"
                  >
                    Detail & Pinjam
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Modal Detail Koleksi & Simulasi Sirkulasi */}
      {selectedBook && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white max-w-lg w-full rounded-2xl overflow-hidden shadow-2xl border border-[#C5A059]/40">
            <div className={`bg-gradient-to-r ${selectedBook.coverGradient} p-6 text-[#FAF8F5]`}>
              <span className="text-xs uppercase tracking-widest text-[#C5A059] font-semibold">
                {selectedBook.category}
              </span>
              <h2 className="font-serif text-2xl font-bold mt-1">{selectedBook.title}</h2>
              <p className="text-sm text-[#FAF8F5]/85 mt-1">{selectedBook.author}</p>
            </div>

            <div className="p-6 space-y-4">
              <p className="text-sm text-[#1C2522]/80 leading-relaxed">
                {selectedBook.abstract}
              </p>

              <div className="grid grid-cols-2 gap-3 bg-[#FAF8F5] p-4 rounded-xl text-xs">
                <div>
                  <span className="text-[#1C2522]/60 block">Penerbit</span>
                  <strong className="text-[#14362B]">{selectedBook.publisher}</strong>
                </div>
                <div>
                  <span className="text-[#1C2522]/60 block">Tahun / Halaman</span>
                  <strong className="text-[#14362B]">
                    {selectedBook.year} ({selectedBook.pages} hlm)
                  </strong>
                </div>
                <div>
                  <span className="text-[#1C2522]/60 block">Nomor ISBN</span>
                  <strong className="text-[#14362B]">{selectedBook.isbn}</strong>
                </div>
                <div>
                  <span className="text-[#1C2522]/60 block">Lokasi Rak</span>
                  <strong className="text-[#14362B]">{selectedBook.location}</strong>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedBook(null)}
                  className="px-4 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold text-[#1C2522] hover:bg-slate-100"
                >
                  Tutup
                </button>
                <button
                  type="button"
                  onClick={() => handleTransactionSimulation(selectedBook)}
                  className="px-5 py-2.5 rounded-xl bg-[#C5A059] text-[#14362B] hover:bg-[#d8b46c] text-xs font-bold transition"
                >
                  {selectedBook.available
                    ? "Ajukan Peminjaman (Simulasi)"
                    : "Reservasi Antrean (Simulasi)"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}