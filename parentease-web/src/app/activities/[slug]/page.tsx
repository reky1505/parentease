import { activities } from "@/data/activities";
import Link from "next/link";

export default function ActivityPage({ params }: { params: { slug: string } }) {
  const act = activities.find(a => a.slug === params.slug);
  if (!act) {
    return <main className="container-responsive py-10">Tidak ditemukan.</main>
  }
  return (
    <main className="container-responsive py-10 space-y-6">
      <Link href="/dashboard" className="text-sm text-brand-700 hover:underline">← Kembali</Link>
      <h1 className="text-2xl font-bold">{act.title}</h1>
      <p className="text-slate-700">{act.summary}</p>
      <div className="card p-4">
        <h2 className="font-semibold mb-2">Cara bermain:</h2>
        <ol className="list-decimal pl-5 space-y-2 text-slate-700">
          {act.steps.map((s, i) => <li key={i}>{s}</li>)}
        </ol>
      </div>
    </main>
  );
}
