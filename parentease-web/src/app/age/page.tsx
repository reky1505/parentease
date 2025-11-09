import Link from "next/link";

export default function AgePage() {
  return (
    <main className="container-responsive py-10 space-y-6">
      <h1 className="text-2xl font-bold">Kategori Umur</h1>
      <div className="grid md:grid-cols-4 gap-4">
        <Link href="/age/0-12-bulan" className="card p-4 text-center hover:shadow-md transition-shadow">0–12 Bulan</Link>
        <Link href="/age/1-5-tahun" className="card p-4 text-center hover:shadow-md transition-shadow">1–5 Tahun</Link>
        <Link href="/age/5-10-tahun" className="card p-4 text-center hover:shadow-md transition-shadow">5–10 Tahun</Link>
        <Link href="/age/11-15-tahun" className="card p-4 text-center hover:shadow-md transition-shadow">11–15 Tahun</Link>
      </div>
    </main>
  );
}
