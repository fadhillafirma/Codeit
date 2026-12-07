export interface HeroPackageOption {
  id: string;
  label: string;
  badge?: string;
  price: string;
  duration: string;
  summary: string;
  waMessage: string;
}

export const HERO_PACKAGES: HeroPackageOption[] = [
  {
    id: "landing",
    label: "Landing Page",
    badge: "Favorit",
    price: "Rp 750 rb",
    duration: "3 - 4 hari jadi",
    summary: "Satu halaman fokus promosi + tombol chat WA otomatis biar iklan dan bio makin cuan.",
    waMessage:
      "Halo Codeit! Saya tertarik buat *Landing Page* (mulai Rp 750 rb) yang terintegrasi chat WhatsApp. Boleh konsultasi dulu?",
  },
  {
    id: "profil",
    label: "Web Profil",
    price: "Rp 1,4 jt",
    duration: "5 - 7 hari jadi",
    summary: "Website resmi multi-bagian biar bisnismu kelihatan profesional dan gampang dipercaya.",
    waMessage:
      "Halo Codeit! Saya ingin bikin *Website Profil Bisnis* (mulai Rp 1,4 jt) dengan tombol WhatsApp pintar. Bisa bantu jelaskan detailnya?",
  },
  {
    id: "katalog",
    label: "Katalog WA",
    badge: "Lariss",
    price: "Rp 1,9 jt",
    duration: "6 - 8 hari jadi",
    summary: "Etalase produk lengkap dengan tombol pesan per item yang langsung ngirim format order ke WA.",
    waMessage:
      "Halo Codeit! Saya mau buat *Website Katalog + Order WA* (mulai Rp 1,9 jt) untuk jualan produk saya. Boleh lihat contohnya?",
  },
  {
    id: "event",
    label: "Web Event",
    price: "Rp 850 rb",
    duration: "3 - 5 hari jadi",
    summary: "Halaman khusus promo, workshop, atau launching produk dengan daftar cepat ke WhatsApp.",
    waMessage:
      "Halo Codeit! Saya butuh *Website Event / Promo* (mulai Rp 850 rb) yang langsung arahkan peserta daftar lewat WhatsApp.",
  },
  {
    id: "portofolio",
    label: "Portofolio",
    price: "Rp 950 rb",
    duration: "4 - 5 hari jadi",
    summary: "Tampilkan hasil karya terbaikmu secara visual dan ajak calon klien langsung chat buat booking.",
    waMessage:
      "Halo Codeit! Saya tertarik bikin *Website Portofolio* (mulai Rp 950 rb) plus tombol booking ke WhatsApp.",
  },
  {
    id: "custom",
    label: "Custom Web",
    price: "Sesuai Brief",
    duration: "Diskusi bareng",
    summary: "Punya ide fitur unik atau alur chat khusus? Ceritakan saja kebutuhanmu via WhatsApp.",
    waMessage:
      "Halo Codeit! Saya punya kebutuhan *Custom Website* dengan integrasi WhatsApp khusus. Boleh diskusi bareng tim?",
  },
];

export interface ProcessStep {
  id: string;
  tag: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: "cerita",
    tag: "Obrolan Awal",
    title: "Cerita Santai via WhatsApp",
    description:
      "Gak perlu ngerti istilah teknis. Ceritakan saja usahamu jualan apa, siapa pembelinya, dan gaya warna yang kamu suka.",
    image: "/images/step-1-chat.jpg",
    imageAlt: "Ilustrasi gelembung chat dan laptop untuk konsultasi santai via WhatsApp",
  },
  {
    id: "desain",
    tag: "Proses Kreatif",
    title: "Kami Desain & Sambungkan WA",
    description:
      "Tim kami merangkai tampilan yang seru, menulis kata-kata promosi yang ramah, dan memasang tombol WhatsApp pintar.",
    image: "/images/step-2-design.jpg",
    imageAlt: "Ilustrasi menyusun tampilan website penuh warna dengan ikon kuas dan blok UI",
  },
  {
    id: "online",
    tag: "Siap Cuan",
    title: "Web Online, Chat Siap Masuk",
    description:
      "Website langsung aktif di link pilihanmu. Pengunjung tinggal klik tombol, pesan rapi langsung masuk ke HP kamu.",
    image: "/images/step-3-launch.jpg",
    imageAlt: "Ilustrasi ponsel menerima banyak notifikasi chat WhatsApp dan bintang perayaan",
  },
];

export interface ServicePackage {
  id: string;
  name: string;
  subtitle: string;
  price: string;
  note: string;
  accent: "white" | "violet" | "lime";
  features: string[];
  waMessage: string;
}

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: "landing",
    name: "Paket Mulai Cepat",
    subtitle: "Cocok untuk promo jasa, iklan Instagram/TikTok, dan link di bio.",
    price: "Rp 750.000",
    note: "Sekali bayar, terima beres",
    accent: "white",
    features: [
      "1 halaman penuh desain custom sesuai warna brand",
      "Tombol chat WhatsApp pintar dengan pesan otomatis",
      "Gratis copywriting ringan biar penjelasan mudah dibaca",
      "Tampilan ngebut dan rapi di layar HP maupun laptop",
      "Bonus bantu sambung domain .com / .id pilihanmu",
    ],
    waMessage:
      "Halo Codeit! Saya mau ambil *Paket Mulai Cepat (Rp 750.000)* untuk website promosi bisnis saya. Boleh mulai konsultasi?",
  },
  {
    id: "profil",
    name: "Paket Bisnis Dipercaya",
    subtitle: "Pas untuk usaha jasa, klinik, konsultan, atau brand yang mau tampil bonafid.",
    price: "Rp 1.400.000",
    note: "Paling sering dipilih UMKM",
    accent: "violet",
    features: [
      "Hingga 5 bagian/halaman lengkap (Profil, Layanan, Galeri, FAQ)",
      "Multi-tombol WhatsApp berbeda di setiap layanan",
      "Integrasi Google Maps, Instagram, dan tombol telepon",
      "Animasi scroll halus yang nyaman dibaca pengunjung",
      "Gratis revisi desain 2x sampai kamu benar-benar sreg",
    ],
    waMessage:
      "Halo Codeit! Saya tertarik dengan *Paket Bisnis Dipercaya (Rp 1.400.000)*. Boleh diskusi konsep website untuk usaha saya?",
  },
  {
    id: "katalog",
    name: "Paket Katalog + Order WA",
    subtitle: "Bikin pelanggan pilih barang di web dan kirim list order langsung ke WhatsApp.",
    price: "Rp 1.900.000",
    note: "Tanpa potongan komisi marketplace",
    accent: "lime",
    features: [
      "Etalase produk rapi lengkap dengan foto, harga, dan varian",
      "Tombol Pesan via WhatsApp di setiap kartu produk",
      "Filter kategori produk biar pembeli gampang cari barang",
      "Panduan video singkat kalau mau tambah produk baru nanti",
      "Support penuh 30 hari setelah website resmi online",
    ],
    waMessage:
      "Halo Codeit! Saya mau bikin *Paket Katalog + Order WA (Rp 1.900.000)* biar pembeli bisa langsung order ke WhatsApp toko saya.",
  },
];

export interface WhyCard {
  id: string;
  title: string;
  description: string;
  badge: string;
  theme: "pink" | "violet" | "lime";
}

export const WHY_CARDS: WhyCard[] = [
  {
    id: "fun",
    badge: "Anti Kaku",
    title: "Desain Playful & Bikin Betah Scroll",
    description:
      "Pengunjung gak langsung kabur karena tampilan membosankan. Warna cerah, animasi halus, dan susunan teks yang santai bikin mereka baca sampai habis.",
    theme: "pink",
  },
  {
    id: "wa",
    badge: "Fokus Closing",
    title: "Semua Jalan Mengarah ke WhatsApp",
    description:
      "Bukan cuma pajangan online. Setiap bagian dirancang untuk meyakinkan pengunjung lalu mengarahkan jari mereka klik tombol chat ke WA kamu.",
    theme: "violet",
  },
  {
    id: "beres",
    badge: "Tanpa Ribet",
    title: "Terima Beres, Tinggal Pakai Jualan",
    description:
      "Gak perlu pusing mikirin coding, server, atau bikin kata-kata dari nol. Kamu kirim bahan seadanya lewat chat, kami sulap jadi web siap pakai.",
    theme: "lime",
  },
];

export const COMPARISON_LEFT = [
  "Tampilan standar, mirip ratusan web lain",
  "Harus atur coding, domain, dan hosting sendiri",
  "Tombol WA cuma satu di pojok, pesan masuk kosong melompong",
  "Berat dibuka di HP dan animasinya patah-patah",
  "Bingung nulis kalimat promosi biar orang mau beli",
  "Kalau ada error, cari solusi sendirian",
];

export const COMPARISON_RIGHT = [
  "Desain penuh karakter, serasi sama logo dan warna brandmu",
  "Dibantu sampai beres online, kamu tinggal terima link jadi",
  "Setiap layanan punya tombol WA dengan format pesan otomatis rapi",
  "Ringan, responsif di semua HP, plus animasi scroll yang halus",
  "Kalimat website kami rapikan agar jelas dan ramah buat pembaca",
  "Dapat pendampingan ramah dan garansi bantu kalau ada kendala",
];

export interface PortfolioGalleryItem {
  label: string;
  image: string;
  alt: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: string;
  url: string;
  displayUrl: string;
  image: string;
  imageAlt: string;
  summary: string;
  highlights: string[];
  featured?: boolean;
  gallery?: PortfolioGalleryItem[];
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "upz-nagari-guguak",
    title: "UPZ Nagari Guguak Sijunjung",
    category: "Website Lembaga & Layanan",
    url: "https://upz.nagariguguaksijunjung.id/",
    displayUrl: "upz.nagariguguaksijunjung.id",
    image: "/images/portfolio-upz.png",
    imageAlt:
      "Tampilan halaman utama website resmi Unit Pengumpul Zakat (UPZ) Nagari Guguak Sijunjung",
    summary:
      "Website resmi Unit Pengumpul Zakat (UPZ) Nagari Guguak, Kabupaten Sijunjung. Menampilkan transparansi penyaluran zakat dan donasi, berita kegiatan terkini, serta panduan mudah menunaikan zakat yang rapi dibuka dari HP maupun laptop.",
    highlights: [
      "Transparansi Penyaluran",
      "Berita & Kegiatan",
      "Panduan Zakat",
      "Responsif di HP",
    ],
  },
  {
    id: "perkumpulan-galapagos",
    title: "Perkumpulan Galapagos",
    category: "Profil Yayasan & Komunitas",
    url: "https://www.galapagos.id/",
    displayUrl: "galapagos.id",
    image: "/images/portfolio-galapagos.png",
    imageAlt:
      "Tampilan halaman utama website Perkumpulan Galapagos - Dari Ranah Minang untuk Bumi Sejak 1986",
    summary:
      "Website resmi Perkumpulan Galapagos di Padang yang bergerak sejak 1986. Menyajikan cerita yayasan, program komunitas SISPALA, berita konservasi lingkungan, serta tautan langsung menuju portal Festival Tanam Hulu.",
    highlights: [
      "Profil Yayasan & Organisasi",
      "Sejak 1986",
      "Komunitas & Relawan",
      "Responsif di HP",
    ],
  },
  {
    id: "festival-tanam-hulu",
    title: "Festival Tanam Hulu & Peta WebGIS",
    category: "Program Konservasi & WebGIS",
    url: "https://www.galapagos.id/festival-tanam-hulu",
    displayUrl: "galapagos.id/festival-tanam-hulu",
    image: "/images/portfolio-fth-hero.jpg",
    imageAlt:
      "Halaman utama Festival Tanam Hulu Kota Padang - Menyemai Lereng, Selamatkan Padang",
    featured: true,
    gallery: [
      {
        label: "Beranda",
        image: "/images/portfolio-fth-hero.jpg",
        alt: "Halaman utama Festival Tanam Hulu Kota Padang - Menyemai Lereng, Selamatkan Padang",
      },
      {
        label: "Peta WebGIS",
        image: "/images/portfolio-fth-webgis.jpg",
        alt: "Peta WebGIS Konservasi pemantauan titik tanam pohon di Kecamatan Pauh dan Kuranji, Kota Padang",
      },
    ],
    summary:
      "Platform digital program restorasi ekosistem hulu DAS Batang Kuranji, Kota Padang. Dilengkapi Peta WebGIS interaktif untuk memantau titik tanam pohon, pencarian lokasi, filter jenis pohon, serta Portal Tim & Admin.",
    highlights: [
      "Peta WebGIS Interaktif",
      "Filter Lokasi & Pohon",
      "Portal Tim & Admin",
      "Responsif di HP",
    ],
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "tech",
    question: "Saya gaptek dan belum punya materi lengkap, apakah tetap bisa dibantu?",
    answer:
      "Bisa banget! Cukup ceritakan usahamu lewat WhatsApp dan kirim foto produk atau layanan seadanya. Tim kami bantu susun kalimatnya biar enak dibaca dan rapi.",
  },
  {
    id: "wa-auto",
    question: "Maksudnya website terintegrasi chat WhatsApp itu seperti apa?",
    answer:
      "Setiap tombol pesan di website akan langsung membuka aplikasi WhatsApp menuju nomormu dengan isi chat yang sudah terketik otomatis sesuai paket atau barang yang dipilih pembeli.",
  },
  {
    id: "domain",
    question: "Apakah harga paket sudah termasuk nama link (.com / .id) dan hosting?",
    answer:
      "Kami bantu pilihkan dan pasangkan domain serta hosting terbaik sesuai anggaranmu agar tidak ada biaya tersembunyi. Mau pakai domain gratis atau domain .com/.id resmi, semua dijelaskan transparan di awal.",
  },
  {
    id: "durasi",
    question: "Berapa lama proses pengerjaan sampai website bisa dipakai promosi?",
    answer:
      "Untuk Landing Page rata-rata 3 sampai 4 hari kerja setelah bahan terkumpul. Untuk Company Profile atau Katalog sekitar 5 sampai 8 hari kerja.",
  },
  {
    id: "revisi",
    question: "Kalau nanti ada tulisan atau harga yang berubah, apakah bisa diedit?",
    answer:
      "Tentu bisa! Setiap paket sudah termasuk gratis revisi sebelum launching, dan setelah online kamu tetap bisa chat kami kapan saja kalau mau update harga, foto, atau promo baru.",
  },
  {
    id: "tanya",
    question: "Boleh tanya-tanya dan konsultasi dulu sebelum bayar?",
    answer:
      "Silakan banget. Konsultasi via WhatsApp 100% gratis tanpa kewajiban langsung order. Kami bantu hitungkan estimasi dan konsep yang paling pas dulu buat bisnismu.",
  },
];
