import Link from "next/link";
import { animals } from "@/data/animals";

export default function AnimalsPage() {
  return (
    <main className="container-responsive py-10 space-y-6">
      <h1 className="text-2xl font-bold">Hewan (AR)</h1>
      <p className="text-slate-600">Arahkan kamera ke gambar hewan, lalu biarkan si kecil melihat hewan 'hidup' di ruang tamu sambil mendengarkan suara dan fakta lucunya!</p>
      <div className="grid md:grid-cols-2 gap-4">
        {animals.map(an => (
          <Link key={an.slug} href={`/animals/${an.slug}`} className="card p-4 hover:shadow-md transition-shadow">
            <h3 className="font-semibold">{an.name}</h3>
            <p className="text-sm text-slate-600 line-clamp-2">{an.description[0]}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
