export interface BookItem {
  id: string;
  title: string;
  author: string;
  category: string;
  isAvailable: boolean;
}

interface BookCardProps {
  book: BookItem;
  onSelect?: (book: BookItem) => void;
}

export default function BookCard({ book, onSelect }: BookCardProps) {
  return (
    <article className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
      {/* Bagian Sampul Buku (Tinggi tetap h-44 agar bebas layout shift) */}
      <div className="h-44 bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-900 p-6 flex flex-col justify-between text-white">
        <div className="flex items-center justify-between gap-2">
          <span className="px-2.5 py-1 rounded-md bg-white/15 text-[11px] font-bold uppercase tracking-wider text-sky-200 line-clamp-1">
            {book.category}
          </span>
          <span className="text-xs font-mono text-blue-200 shrink-0">
            {book.id}
          </span>
        </div>
        <h2 className="font-serif text-lg font-bold leading-snug line-clamp-2">
          {book.title}
        </h2>
      </div>

      {/* Bagian Detail & Status Ketersediaan */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
        <div className="space-y-1.5">
          <p className="text-sm font-bold text-slate-900 line-clamp-1">
            {book.author}
          </p>
          <p className="text-xs text-slate-500">
            Koleksi E-Book & Referensi Akademik
          </p>
        </div>

        <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
          <span
            className={`text-xs font-semibold px-3 py-1 rounded-full ${
              book.isAvailable
                ? "bg-emerald-50 text-emerald-700 border border-emerald-200/70"
                : "bg-amber-50 text-amber-700 border border-amber-200/70"
            }`}
          >
            {book.isAvailable ? "Tersedia" : "Dipinjam"}
          </span>

          <button
            type="button"
            onClick={() => onSelect?.(book)}
            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition cursor-pointer"
          >
            {book.isAvailable ? "Pinjam Buku" : "Reservasi"}
          </button>
        </div>
      </div>
    </article>
  );
}
