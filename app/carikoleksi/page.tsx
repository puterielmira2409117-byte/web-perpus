"use client";

import { useState, useEffect } from "react";
import booksJson from "../../data/books.json";
import BookCard, { BookItem } from "../../components/BookCard";
import BookSkeleton from "../../components/BookSkeleton";

export default function CatalogPage() {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [books, setBooks] = useState<BookItem[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");
  const [notification, setNotification] = useState<string | null>(null);

  // Simulasi pengambilan data asynchronous dari data/books.json (delay 600 ms)
  const loadBooksData = () => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setBooks(booksJson as BookItem[]);
      setIsLoading(false);
    }, 600);

    return timer;
  };

  useEffect(() => {
    const timer = loadBooksData();
    return () => clearTimeout(timer);
  }, []);

  const categories = [
    "Semua",
    "Teknologi & Desain",
    "Sistem Informasi",
    "Interaksi Manusia & Komputer",
    "Rekayasa Perangkat Lunak",
    "Sains & Matematika",
  ];

  const filteredBooks = books.filter((book) => {
    const matchesQuery =
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "Semua" || book.category === selectedCategory;

    return matchesQuery && matchesCategory;
  });

  const handleBookAction = (book: BookItem) => {
    const actionType = book.isAvailable ? "Peminjaman" : "Reservasi antrean";
    setNotification(
      `[Simulasi Berhasil] ${actionType} untuk "${book.title}" (${book.id}) telah dicatat.`
    );
    setTimeout(() => setNotification(null), 5000);
  };

  return (
    <main className="max-w-7xl mx-auto px-6 py-12">
      {/* Header Halaman */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-8 mb-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
            Katalog Dinamis & Umpan Balik Visual
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 mt-1">
            Katalog Koleksi Perpustakaan Digital
          </h1>
          <p className="text-slate-600 mt-2 max-w-2xl text-sm sm:text-base">
            Data koleksi dimuat secara asinkron dari berkas JSON dengan indikator
            skeleton screen untuk menjaga persepsi kecepatan sistem.
          </p>
        </div>

        {/* Tombol Uji Ulang Animasi Skeleton saat Demo */}
        <button
          type="button"
          onClick={() => loadBooksData()}
          className="self-start md:self-auto px-4 py-2.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 text-xs font-bold transition cursor-pointer"
        >
          ↻ Simulasi Muat Ulang (600 ms)
        </button>
      </div>

      {/* Notifikasi Transaksi */}
      {notification && (
        <div
          role="status"
          className="mb-6 p-4 rounded-2xl bg-blue-950 text-white border border-sky-400/50 flex items-center justify-between gap-4 shadow-lg"
        >
          <p className="text-sm">{notification}</p>
          <button
            type="button"
            onClick={() => setNotification(null)}
            className="text-xs text-sky-300 font-bold hover:underline"
          >
            Tutup
          </button>
        </div>
      )}

      {/* Bilah Pencarian & Filter Kategori */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/90 shadow-sm mb-8 space-y-4">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Cari judul buku, nama penulis, atau kode ID..."
          className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-blue-600"
        />

        <div className="flex flex-wrap gap-2">
          {categories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
                  active
                    ? "bg-blue-600 text-white shadow-sm"
                    : "bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-blue-700"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Info Status Pemuatan */}
      <div className="mb-6 text-sm text-slate-600">
        {isLoading ? (
          <span>Memuat data koleksi dari server...</span>
        ) : (
          <span>
            Menampilkan{" "}
            <strong className="text-blue-700">{filteredBooks.length}</strong>{" "}
            koleksi e-book
          </span>
        )}
      </div>

      {/* Grid Katalog dengan Render Kondisional (isLoading) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {isLoading
          ? Array.from({ length: 4 }).map((_, index) => (
              <BookSkeleton key={index} />
            ))
          : filteredBooks.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                onSelect={handleBookAction}
              />
            ))}
      </div>
    </main>
  );
}