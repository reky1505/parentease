export type Activity = {
  slug: string;
  title: string;
  summary: string;
  steps: string[];
};

export const activities: Activity[] = [
  {
    slug: "petak-umpet",
    title: "Petak Umpet",
    summary: "Permainan seru di mana satu pemain mencari teman-temannya yang bersembunyi hingga semuanya ditemukan.",
    steps: [
      "Tentukan satu pemain sebagai pencari (jaga) dan yang lain sebagai pemain yang bersembunyi.",
      "Pencari menutup mata dan menghitung sampai angka yang disepakati (misalnya 10 atau 20).",
      "Sementara itu, pemain lain bersembunyi di berbagai tempat.",
      "Setelah selesai menghitung, pencari mulai mencari dan menemukan teman-temannya.",
      "Pemain pertama yang ditemukan menjadi pencari berikutnya, dan permainan diulang."
    ]
  },
  {
    slug: "gobak-sodor",
    title: "Gobak Sodor",
    summary: "Permainan tradisional yang menguji ketangkasan dan strategi dua tim saling berhadapan.",
    steps: [
      "Bentuk dua tim dengan jumlah pemain yang sama.",
      "Buat lapangan berpola garis kotak-kotak di tanah.",
      "Satu tim menjaga garis, tim lain berusaha melewati hingga garis akhir dan kembali tanpa tersentuh.",
      "Jika pemain tersentuh penjaga, ia keluar dari permainan.",
      "Tim yang semua anggotanya melewati bolak-balik tanpa tertangkap menjadi pemenang."
    ]
  },
  {
    slug: "lompat-tali",
    title: "Lompat Tali",
    summary: "Permainan yang melatih kelincahan dan kekompakan dengan melompat melewati tali yang diayun.",
    steps: [
      "Siapkan tali yang cukup panjang dan kuat.",
      "Dua orang memegang ujung tali dan mengayunkannya berirama.",
      "Pemain lain melompat masuk dan keluar dari ayunan tali tanpa menyentuhnya.",
      "Jika tali tersentuh atau lompatan gagal, pemain bergantian.",
      "Bisa dibuat lebih seru dengan irama, lagu, atau tantangan tertentu."
    ]
  },
  {
    slug: "bersepeda",
    title: "Bermain Sepeda",
    summary: "Kegiatan menyenangkan yang melatih keseimbangan, ketahanan fisik, dan keberanian.",
    steps: [
      "Orang tua menemani dan mengawasi anak selama bersepeda agar aman.",
      "Mulai dengan berlatih bersama: mengayuh dan menjaga keseimbangan.",
      "Pilih tempat yang aman seperti taman atau jalan sekitar rumah.",
      "Nikmati momen kebersamaan dan olahraga ringan bersama keluarga."
    ]
  }
];
