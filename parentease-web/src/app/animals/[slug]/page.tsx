import { animals } from "@/data/animals";
import Link from "next/link";

export default function AnimalPage({ params }: { params: { slug: string } }) {
  const an = animals.find(a => a.slug === params.slug);
  if (!an) return <main className="container-responsive py-10">Tidak ditemukan.</main>;
  return (
    <main className="container-responsive py-10 space-y-6">
      <Link href="/animals" className="text-sm text-brand-700 hover:underline">← Kembali</Link>
      <h1 className="text-2xl font-bold">{an.name}</h1>
      <div className="space-y-3">
        {an.description.map((p, i) => <p key={i} className="text-slate-700">{p}</p>)}
      </div>
      <div className="card p-4">
        <h2 className="font-semibold mb-1">Mode AR</h2>
        <p className="text-slate-600 text-sm">Arahkan kamera ke gambar hewan untuk melihatnya muncul di ruang tamu dengan suara dan fakta lucunya.</p>
      </div>
    </main>
  );
}
