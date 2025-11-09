import { ages } from "@/data/ages";
import Link from "next/link";

export default function AgeDetail({ params }: { params: { slug: string } }) {
  const age = ages.find(a => a.slug === params.slug);
  if (!age) return <main className="container-responsive py-10">Tidak ditemukan.</main>;
  return (
    <main className="container-responsive py-10 space-y-6">
      <Link href="/age" className="text-sm text-brand-700 hover:underline">← Kembali</Link>
      <h1 className="text-2xl font-bold">{age.label}</h1>
      <p className="text-slate-700">{age.blurb}</p>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="card p-4"><h3 className="font-semibold">Rekomendasi Makanan</h3><p className="text-sm text-slate-600">Segera isi sesuai panduan gizi usiamu.</p></div>
        <div className="card p-4"><h3 className="font-semibold">Rekomendasi Kegiatan</h3><p className="text-sm text-slate-600">Sesuaikan aktivitas stimulasi & bermain.</p></div>
      </div>
    </main>
  );
}
