export type AgeCategory = {
  slug: string;
  label: string;
  blurb: string;
};

export const ages: AgeCategory[] = [
  {
    slug: "0-12-bulan",
    label: "0–12 Bulan",
    blurb: "Periode bayi (0–11 bulan) sebelum memasuki masa balita. Fokus stimulasi motorik halus, sensori, dan bonding."
  },
  {
    slug: "1-5-tahun",
    label: "1–5 Tahun",
    blurb: "Balita adalah 1–5 tahun (12–59 bulan). Masa eksplorasi aktif sebelum prasekolah (60–72 bulan)."
  },
  {
    slug: "5-10-tahun",
    label: "5–10 Tahun",
    blurb: "Usia sekolah dasar awal: dorong kemandirian, koordinasi, dan belajar sosial."
  },
  {
    slug: "11-15-tahun",
    label: "11–15 Tahun",
    blurb: "Pra-remaja: dukung minat, tanggung jawab, serta literasi digital yang sehat."
  }
];
