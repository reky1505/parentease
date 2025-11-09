export type Animal = {
  slug: string;
  name: string;
  description: string[];
};

export const animals: Animal[] = [
  {
    slug: "kucing",
    name: "Kucing",
    description: [
      "Kucing lucu berbulu lembut, suka dimanja dan sering 'ngeong' untuk berkomunikasi. Mereka kerap tidur lama hingga 16 jam per hari.",
      "Kucing lincah, pandai memanjat dan melompat, serta punya penglihatan tajam di malam hari. Sifat penasaran membuatnya jadi teman bermain yang menyenangkan."
    ]
  },
  {
    slug: "anjing",
    name: "Anjing",
    description: [
      "Anjing setia dan cerdas, suka bermain dan mudah dilatih duduk, ambil bola, atau berjaga. Hidungnya sangat tajam membantu manusia dalam berbagai tugas.",
      "Mereka penyayang—menggoyang ekor saat gembira dan ramah pada keluarga. Dengan perawatan penuh kasih, anjing menjadi sahabat yang setia."
    ]
  },
  {
    slug: "panda",
    name: "Panda",
    description: [
      "Panda berbulu hitam-putih yang disukai banyak orang. Tinggal di pegunungan bambu Tiongkok dan bisa makan bambu puluhan kilogram per hari.",
      "Walau terlihat santai, panda kuat dan pandai memanjat. Bayi panda lahir kecil lalu tumbuh besar, mengajarkan kita menikmati hidup dengan tenang."
    ]
  },
  {
    slug: "kelinci",
    name: "Kelinci",
    description: [
      "Kelinci kecil bertelinga panjang, lincah, dan suka sayur segar. Saat nyaman, hidungnya bergerak lucu seolah tersenyum.",
      "Mereka ramah, suka punya teman, dan sering membuat lubang sebagai tempat tinggal. Kelinci adalah peliharaan manis yang bikin hati bahagia."
    ]
  }
];
