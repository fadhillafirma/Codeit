export interface HeroPackageOption {
  id: string;
  label: string;
  badge?: string;
  subLabel: string;
  duration: string;
  summary: string;
  waMessage: string;
}

export const HERO_PACKAGES: HeroPackageOption[] = [
  {
    id: "landing",
    label: "Landing Page",
    badge: "Favorit",
    subLabel: "Fokus Promosi",
    duration: "3 - 4 hari jadi",
    summary: "Satu halaman fokus promosi + tombol chat WA otomatis biar iklan dan link di bio makin maksimal.",
    waMessage:
      "Halo Codeit! Saya tertarik buat *Landing Page* yang terintegrasi chat WhatsApp. Boleh konsultasi kebutuhan & estimasinya dulu?",
  },
  {
    id: "profil",
    label: "Web Profil",
    subLabel: "Bisnis & Lembaga",
    duration: "5 - 7 hari jadi",
    summary: "Website resmi multi-bagian biar usaha, yayasan, atau instansimu tampil profesional dan terpercaya.",
    waMessage:
      "Halo Codeit! Saya ingin bikin *Website Profil Bisnis / Lembaga* dengan tombol WhatsApp pintar. Bisa bantu jelaskan detailnya?",
  },
  {
    id: "katalog",
    label: "Katalog WA",
    badge: "Populer",
    subLabel: "Order ke WA",
    duration: "6 - 8 hari jadi",
    summary: "Etalase produk lengkap dengan tombol pesan per item yang langsung kirim format order ke WhatsApp.",
    waMessage:
      "Halo Codeit! Saya mau buat *Website Katalog + Order WA* untuk jualan produk saya. Boleh diskusi konsepnya?",
  },
  {
    id: "crm",
    label: "Sistem CRM",
    badge: "Bisnis",
    subLabel: "Kelola Pelanggan",
    duration: "Sesuai Modul",
    summary: "Pantau data prospek masuk, riwayat chat pelanggan, dan jadwal follow-up tim sales dalam satu tempat rapi.",
    waMessage:
      "Halo Codeit! Saya tertarik konsultasi pembuatan *Sistem CRM* yang terhubung ke alur chat WhatsApp bisnis saya.",
  },
  {
    id: "erp",
    label: "Sistem ERP",
    subLabel: "Operasional Usaha",
    duration: "Sesuai Modul",
    summary: "Rapikan operasional dari stok gudang, pencatatan transaksi, keuangan, sampai laporan tim dalam satu sistem.",
    waMessage:
      "Halo Codeit! Saya ingin diskusi pembuatan *Sistem ERP* custom untuk merapikan operasional usaha saya.",
  },
  {
    id: "custom",
    label: "Custom Web",
    subLabel: "",
    duration: "Diskusi Bareng",
    summary: "Butuh sistem khusus seperti Peta WebGIS, portal internal tim, atau fitur unik lainnya? Ceritakan saja ke kami.",
    waMessage:
      "Halo Codeit! Saya punya kebutuhan *Custom Website / Web App* khusus. Boleh diskusi bareng tim?",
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
    image: "/images/step-1-chat.webp",
    imageAlt: "Ilustrasi gelembung chat dan laptop untuk konsultasi santai via WhatsApp",
  },
  {
    id: "desain",
    tag: "Proses Kreatif",
    title: "Kami Desain & Sambungkan WA",
    description:
      "Tim kami merangkai tampilan yang seru, menulis kata-kata promosi yang ramah, dan memasang tombol WhatsApp pintar.",
    image: "/images/step-2-design.webp",
    imageAlt: "Ilustrasi menyusun tampilan website penuh warna dengan ikon kuas dan blok UI",
  },
  {
    id: "online",
    tag: "Siap Cuan",
    title: "Web Online",
    description:
      "Website langsung aktif di link pilihanmu.",
    image: "/images/step-3-launch.webp",
    imageAlt: "Ilustrasi ponsel menerima banyak notifikasi chat WhatsApp dan bintang perayaan",
  },
];

export interface ServicePackage {
  id: string;
  name: string;
  subtitle: string;
  idealFor: string;
  note: string;
  accent: "white" | "violet" | "lime" | "dark";
  features: string[];
  waMessage: string;
}

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: "landing",
    name: "Landing Page Promosi",
    subtitle: "Cocok untuk promo jasa, iklan Instagram/TikTok, dan link utama di bio.",
    idealFor: "Iklan Sosmed & Kampanye Promo",
    note: "Cepat Tayang",
    accent: "white",
    features: [
      "1 halaman penuh desain custom sesuai warna brand",
      "Tombol chat WhatsApp pintar dengan pesan otomatis",
      "Dibantu susun kalimat promosi agar mudah dimengerti",
      "Tampilan ringan dan rapi di layar HP maupun laptop",
      "Dibantu sambung domain .com / .id pilihanmu",
    ],
    waMessage:
      "Halo Codeit! Saya mau konsultasi pembuatan *Landing Page Promosi* untuk bisnis saya. Boleh tanya detail & estimasinya?",
  },
  {
    id: "profil",
    name: "Website Profil & Lembaga",
    subtitle: "Pas untuk perusahaan, yayasan, instansi, atau brand yang mau tampil bonafid.",
    idealFor: "Perusahaan, Yayasan & Instansi",
    note: "Paling Sering Dipilih",
    accent: "violet",
    features: [
      "Multi-halaman lengkap (Profil, Layanan, Berita, Galeri, FAQ)",
      "Multi-tombol WhatsApp sesuai bagian layanan",
      "Integrasi Google Maps, media sosial, dan kontak cepat",
      "Animasi scroll halus yang nyaman dibaca pengunjung",
      "Gratis revisi desain sampai tampilan benar-benar pas",
    ],
    waMessage:
      "Halo Codeit! Saya tertarik membuat *Website Profil & Lembaga*. Boleh diskusi konsep dan estimasinya untuk organisasi/usaha saya?",
  },
  {
    id: "katalog",
    name: "Katalog Produk + Order WA",
    subtitle: "Bikin pelanggan pilih barang di web dan kirim rincian pesanan langsung ke WhatsApp.",
    idealFor: "UMKM, Kuliner & Toko Retail",
    note: "Jualan Tanpa Komisi",
    accent: "lime",
    features: [
      "Etalase produk rapi lengkap dengan foto, info, dan varian",
      "Tombol Pesan via WhatsApp di setiap kartu produk",
      "Filter kategori produk biar pembeli gampang cari barang",
      "Panduan singkat kalau mau tambah produk baru nanti",
      "Pendampingan penuh setelah website resmi online",
    ],
    waMessage:
      "Halo Codeit! Saya mau konsultasi *Website Katalog + Order WA* biar pembeli bisa langsung pesan ke WhatsApp toko saya.",
  },
  {
    id: "crm-erp",
    name: "Sistem CRM, ERP & Web App",
    subtitle: "Rapikan pengelolaan pelanggan, stok, transaksi, hingga laporan tim dalam satu sistem web.",
    idealFor: "Tim Sales & Operasional Bisnis",
    note: "Sistem Bisnis Custom",
    accent: "dark",
    features: [
      "CRM custom: rekap prospek masuk, riwayat klien, dan pengingat follow-up WA",
      "Modul ERP sesuai usaha: stok barang, pencatatan order, hingga laporan keuangan",
      "Dashboard multi-admin, portal tim internal, atau pemantauan peta WebGIS",
      "Akses aman lewat browser HP maupun laptop kapan saja",
      "Fitur dirancang fleksibel mengikuti alur kerja bisnismu",
    ],
    waMessage:
      "Halo Codeit! Saya ingin diskusi pembuatan *Sistem CRM / ERP / Web App* custom untuk kebutuhan operasional bisnis saya.",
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

export type PortfolioFilterGroup = "lembaga" | "profil" | "webgis";

export interface PortfolioProject {
  id: string;
  title: string;
  category: string;
  filterGroup: PortfolioFilterGroup;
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
    filterGroup: "lembaga",
    url: "https://upz.nagariguguaksijunjung.id/",
    displayUrl: "upz.nagariguguaksijunjung.id",
    image: "/images/portfolio-upz.webp",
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
    filterGroup: "profil",
    url: "https://www.galapagos.id/",
    displayUrl: "galapagos.id",
    image: "/images/portfolio-galapagos.webp",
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
    filterGroup: "webgis",
    url: "https://www.galapagos.id/festival-tanam-hulu",
    displayUrl: "galapagos.id/festival-tanam-hulu",
    image: "/images/portfolio-fth-hero.webp",
    imageAlt:
      "Halaman utama Festival Tanam Hulu Kota Padang - Menyemai Lereng, Selamatkan Padang",
    featured: true,
    gallery: [
      {
        label: "Beranda",
        image: "/images/portfolio-fth-hero.webp",
        alt: "Halaman utama Festival Tanam Hulu Kota Padang - Menyemai Lereng, Selamatkan Padang",
      },
      {
        label: "Peta WebGIS",
        image: "/images/portfolio-fth-webgis.webp",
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
    question: "Apakah pembuatan sudah termasuk nama link (.com / .id) dan server hosting?",
    answer:
      "Bisa sekalian terima beres! Kami bantu pilihkan serta pasangkan domain (.com / .id) dan server hosting sesuai kebutuhan website atau sistem CRM/ERP kamu. Semua rinciannya dijelaskan transparan saat konsultasi.",
  },
  {
    id: "durasi",
    question: "Berapa lama proses pengerjaan sampai website atau sistem siap dipakai?",
    answer:
      "Untuk Landing Page rata-rata 3 sampai 4 hari kerja, Company Profile atau Katalog sekitar 5 sampai 8 hari kerja, sedangkan sistem custom seperti CRM dan ERP menyesuaikan ruang lingkup modul yang disepakati.",
  },
  {
    id: "revisi",
    question: "Kalau nanti ada tulisan atau fitur yang ingin disesuaikan, apakah bisa dibantu?",
    answer:
      "Tentu bisa! Setiap proyek sudah termasuk sesi revisi sebelum tayang, dan setelah online kamu tetap bisa chat tim kami kapan saja untuk update konten maupun pengembangan fitur lanjutan.",
  },
  {
    id: "tanya",
    question: "Boleh tanya-tanya dan minta estimasi dulu sebelum mulai?",
    answer:
      "Silakan banget. Konsultasi via WhatsApp 100% gratis tanpa kewajiban langsung order. Ceritakan saja kebutuhan usahamu, nanti kami bantu arahkan solusi serta estimasi yang paling pas.",
  },
];
