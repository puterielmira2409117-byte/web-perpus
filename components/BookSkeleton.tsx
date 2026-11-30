export default function BookSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-sm flex flex-col animate-pulse"
    >
      {/* Placeholder Sampul Buku (Tinggi identik h-44 dengan BookCard) */}
      <div className="h-44 bg-slate-200/90 p-6 flex flex-col justify-between">
        <div className="flex items-center justify-between gap-2">
          <div className="h-6 w-32 bg-slate-300 rounded-md" />
          <div className="h-4 w-14 bg-slate-300 rounded" />
        </div>
        <div className="space-y-2">
          <div className="h-5 w-11/12 bg-slate-300 rounded-lg" />
          <div className="h-5 w-3/4 bg-slate-300 rounded-lg" />
        </div>
      </div>

      {/* Placeholder Detail & Tombol Aksi */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
        <div className="space-y-2">
          <div className="h-4 w-2/3 bg-slate-200 rounded" />
          <div className="h-3.5 w-1/2 bg-slate-100 rounded" />
        </div>

        <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
          <div className="h-6 w-20 bg-slate-200 rounded-full" />
          <div className="h-8 w-24 bg-slate-200 rounded-xl" />
        </div>
      </div>
    </div>
  );
}