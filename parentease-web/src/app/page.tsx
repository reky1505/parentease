import Link from "next/link";

export default function Page() {
  return (
    <main className="container-responsive py-12 space-y-10">
      <header className="text-center space-y-3">
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight">Selamat datang di <span className="text-brand-700">ParentEase</span>!</h1>
        <p className="text-slate-600 max-w-2xl mx-auto">
          Tempat di mana tumbuh kembang si kecil jadi lebih mudah, seru, dan penuh makna. Nikmati berbagai tips parenting, aktivitas stimulasi anak, dan panduan praktis untuk menemani setiap langkah tumbuh kembang buah hati Anda!
        </p>
        <div className="flex items-center justify-center gap-3 pt-2">
          <Link href="/login" className="btn-secondary">Log In</Link>
          <Link href="/signup" className="btn-primary">Sign Up</Link>
        </div>
      </header>

      <section className="grid md:grid-cols-3 gap-6">
        <Link href="/dashboard" className="card p-6 hover:shadow-md transition-shadow">
          <h3 className="text-lg font-semibold">Bingung? Lihat Rekomendasi</h3>
          <p className="text-sm text-slate-600 mt-1">Game, Kegiatan, Hewan AR, dan lainnya</p>
        </Link>
        <Link href="/age" className="card p-6 hover:shadow-md transition-shadow">
          <h3 className="text-lg font-semibold">Kategori Umur</h3>
          <p className="text-sm text-slate-600 mt-1">0-12 Bulan · 1-5 Tahun · 5-10 Tahun · 11-15 Tahun</p>
        </Link>
        <Link href="/animals" className="card p-6 hover:shadow-md transition-shadow">
          <h3 className="text-lg font-semibold">Hewan (AR)</h3>
          <p className="text-sm text-slate-600 mt-1">Belajar seru dengan AR & fakta lucu</p>
        </Link>
      </section>
    </main>
  );
}
