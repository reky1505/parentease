import Link from "next/link";
import Section from "@/components/Section";
import { activities } from "@/data/activities";

export default function DashboardPage() {
  return (
    <main className="container-responsive py-8 space-y-8">
      <header className="space-y-1">
        <h1 className="text-2xl font-bold">Hello, Alexandra Cio</h1>
        <p className="text-slate-600">Mau ngapain hari ini? Bingung? Ini rekomendasi kegiatan anak untukmu</p>
      </header>

      <Section title="Rekomendasi Game" subtitle="Aplikasi Permainan Anak Anak ABC · Mari belajar Membaca!">
        <div className="grid md:grid-cols-3 gap-4">
          {[1,2,3].map(i => (
            <div key={i} className="card p-4">
              <h3 className="font-semibold">Aplikasi Permainan Anak Anak ABC</h3>
              <p className="text-sm text-slate-600">Dapat didapatkan di App Store / Play Store</p>
              <button className="btn-ghost mt-3">Lihat</button>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Rekomendasi Kegiatan">
        <div className="grid md:grid-cols-2 gap-4">
          {activities.map(a => (
            <Link key={a.slug} href={`/activities/${a.slug}`} className="card p-4 hover:shadow-md transition-shadow">
              <h3 className="font-semibold">{a.title}</h3>
              <p className="text-sm text-slate-600 mt-1">{a.summary}</p>
            </Link>
          ))}
        </div>
      </Section>

      <Section title="Kategori Umur">
        <div className="grid md:grid-cols-4 gap-4">
          <Link href="/age/0-12-bulan" className="card p-4 text-center hover:shadow-md transition-shadow">0–12 Bulan</Link>
          <Link href="/age/1-5-tahun" className="card p-4 text-center hover:shadow-md transition-shadow">1–5 Tahun</Link>
          <Link href="/age/5-10-tahun" className="card p-4 text-center hover:shadow-md transition-shadow">5–10 Tahun</Link>
          <Link href="/age/11-15-tahun" className="card p-4 text-center hover:shadow-md transition-shadow">11–15 Tahun</Link>
        </div>
      </Section>
    </main>
  );
}
