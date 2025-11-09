# ParentEase (Next.js + Tailwind)

Implementasi awal dari desain ParentEase: login, signup, dashboard, rekomendasi kegiatan, kategori umur, dan halaman hewan (AR).

## Menjalankan
```bash
npm install
npm run dev
```

## Struktur
```
src/
  app/
    (auth) login, signup
    dashboard/
    animals/ and animals/[slug]/
    activities/[slug]/
    age/ and age/[slug]/
  components/
    Section.tsx
  data/
    activities.ts
    animals.ts
    ages.ts
```

Semua teks dapat diubah di file `src/data/*`.
