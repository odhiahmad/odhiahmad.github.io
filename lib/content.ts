export type Lang = "id" | "en";
export type T = { id: string; en: string };

export const SITE = {
  name: "Odhi Ahmad Hidayat",
  url: "https://odhiahmad.github.io",
  email: "odhiahmad15@gmail.com",
  wa: "6285272993360",
  waLabel: "0852-7299-3360",
  github: "https://github.com/odhiahmad",
  loka: "https://www.lokakasir.id/",
  cv: { id: "/cv-odhi-ahmad-id.pdf", en: "/cv-odhi-ahmad.pdf" } as T,
  desc: "Odhi Ahmad Hidayat, founder dan developer Loka Kasir (lokakasir.id), aplikasi kasir untuk UMKM Indonesia. Full stack developer yang membangun aplikasi Android, iOS, dan web dengan Go, Flutter, Swift, React, dan React Native untuk fintech, pemerintahan, kesehatan, dan retail.",
};

const same = (s: string): T => ({ id: s, en: s });

/** `src` may contain {lang}: the store artwork exists in Indonesian and English. */
export type Shot = { src: string; w: number; h: number; alt: T };
export type Project = {
  id: string;
  title: T;
  year: T;
  tag: T;
  desc: T;
  tags: string[];
  link?: { href: string; label: string };
  shots: Shot[];
};

const shot = (src: string, w: number, h: number, id: string, en: string): Shot => ({
  src: `/assets/${src}`,
  w,
  h,
  alt: { id, en },
});

/* ---------- Loka Kasir ---------- */

export const LOKA = {
  icon: "/assets/icon-loka.webp",
  stores: [
    { label: "App Store", href: "https://apps.apple.com/id/app/loka-kasir-pos-inventory/id6840350923" },
    { label: "Google Play", href: "https://play.google.com/store/apps/details?id=id.lokakasir.app" },
    { label: "Microsoft Store", href: "https://apps.microsoft.com/detail/9mxbj5l6rdp8" },
  ],
  hero: shot("loka-perangkat.webp", 1400, 1344, "Loka Kasir di mesin kasir, tablet, dan terminal genggam", "Loka Kasir on a till, a tablet, and a handheld terminal"),
  screens: [
    {
      ...shot("loka-transaksi.webp", 1600, 1051, "Layar transaksi Loka Kasir dengan menu dan detail pesanan", "Loka Kasir checkout screen with menu and order details"),
      caption: { id: "Transaksi: pilih menu, meja, dan pelanggan", en: "Checkout: pick items, table, and customer" },
    },
    {
      ...shot("loka-dapur.webp", 1600, 1051, "Layar pesanan dapur Loka Kasir", "Loka Kasir kitchen order screen"),
      caption: { id: "Dapur: status pesanan per meja", en: "Kitchen: order status per table" },
    },
    {
      ...shot("loka-jamramai.webp", 1600, 1051, "Laporan jam ramai Loka Kasir", "Loka Kasir busy-hours report"),
      caption: { id: "Laporan: jam ramai 30 hari terakhir", en: "Reports: busy hours over 30 days" },
    },
  ],
};

/* ---------- Own apps on the App Store ---------- */

export type AppPanel = Project & { icon: string; ground: string; dark: boolean; wide: boolean };

const POSTER_NAMES: Record<string, string> = { pastedeck: "PasteDeck", leanpdf: "LeanPDF", rapih: "Rapih" };

const store = (name: string, n: number) =>
  shot(`${name}-${n}-{lang}.webp`, 660, 1434, `Layar ${POSTER_NAMES[name]} ${n}`, `${POSTER_NAMES[name]} screen ${n}`);

export const APPS: AppPanel[] = [
  {
    id: "pastedeck",
    title: same("PasteDeck"),
    year: same("2026"),
    icon: "/assets/icon-pastedeck.webp",
    ground: "#0b0a0a",
    dark: true,
    wide: true,
    tag: { id: "Clipboard manager untuk Mac, iPhone, iPad, dan Apple Watch", en: "Clipboard manager for Mac, iPhone, iPad, and Apple Watch" },
    desc: {
      id: "Menyimpan semua yang disalin, dari teks, link, kode, sampai screenshot, dan memanggilnya lagi lewat satu shortcut. Ada alat untuk developer, vault biometrik, dan sinkronisasi lewat iCloud milik pengguna sendiri, tanpa server pihak ketiga.",
      en: "Keeps everything you copy, from text, links, and code to screenshots, and brings it back with one shortcut. Includes developer tools, a biometric vault, and sync through the user's own iCloud, with no third-party server.",
    },
    tags: ["Swift", "SwiftUI", "AppKit", "CloudKit"],
    link: { href: "https://apps.apple.com/app/id6841028519", label: "App Store" },
    shots: [store("pastedeck", 1), store("pastedeck", 2), store("pastedeck", 3)],
  },
  {
    id: "leanpdf",
    title: same("LeanPDF"),
    year: same("2026"),
    icon: "/assets/icon-leanpdf.webp",
    ground: "#b23419",
    dark: true,
    wide: false,
    tag: { id: "Kompres dan gabung PDF untuk iPhone, iPad, dan Mac", en: "PDF compressor and merger for iPhone, iPad, and Mac" },
    desc: {
      id: "Mengecilkan PDF sampai ukuran yang diminta, misalnya untuk portal lowongan atau formulir pemerintah, plus gabung, pisah, dan atur halaman. Semua file diproses di perangkat, tanpa upload dan tanpa akun.",
      en: "Shrinks PDFs to a requested size, such as a job portal or government form limit, and merges, splits, and organizes pages. Every file is processed on the device, with no upload and no account.",
    },
    tags: ["Swift", "SwiftUI", "PDFKit", "StoreKit 2"],
    link: { href: "https://apps.apple.com/app/id6843338624", label: "App Store" },
    shots: [store("leanpdf", 1), store("leanpdf", 2), store("leanpdf", 3)],
  },
  {
    id: "rapih",
    title: same("Rapih"),
    year: same("2026"),
    icon: "/assets/icon-rapih.webp",
    ground: "#2445d4",
    dark: true,
    wide: false,
    tag: { id: "Pembersih foto dan penyimpanan untuk iPhone dan iPad", en: "Photo and storage cleaner for iPhone and iPad" },
    desc: {
      id: "Menemukan foto duplikat, mirip, dan buram, lalu memilihkan foto terbaik untuk disimpan. Bisa juga mengompres foto dan video serta menyimpan file pribadi di vault terenkripsi. Semua analisis berjalan di perangkat.",
      en: "Finds duplicate, similar, and blurry photos and picks the best shot to keep. It also compresses photos and videos and stores private files in an encrypted vault. All analysis runs on the device.",
    },
    tags: ["Swift", "SwiftUI", "Vision", "StoreKit 2"],
    link: { href: "https://apps.apple.com/app/id6843243858", label: "App Store" },
    shots: [store("rapih", 1), store("rapih", 2), store("rapih", 3)],
  },
  {
    id: "taman-ceria",
    title: same("Taman Ceria"),
    year: same("2026"),
    icon: "/assets/icon-taman-ceria.webp",
    ground: "#bfe4ff",
    dark: false,
    wide: true,
    tag: { id: "Game edukasi prasekolah untuk iPhone dan iPad", en: "Preschool learning game for iPhone and iPad" },
    desc: {
      id: "Taman bermain belajar untuk anak 2–6 tahun: huruf, suku kata, angka, warna, bentuk, hewan, dan musik. Setiap instruksi dibacakan dalam Bahasa Indonesia atau Inggris. Bisa dimainkan offline, tanpa iklan.",
      en: "A learning playground for children aged 2–6: letters, syllables, numbers, colours, shapes, animals, and music. Every instruction is read aloud in Indonesian or English. Plays offline, with no ads.",
    },
    tags: ["Godot 4", "GDScript"],
    link: { href: "https://apps.apple.com/app/id6843505800", label: "App Store" },
    shots: [
      shot("taman-ceria-1-{lang}.webp", 1280, 589, "Peta petualangan Taman Ceria", "Taman Ceria adventure map"),
      shot("taman-ceria-2-{lang}.webp", 1280, 589, "Latihan menulis huruf di Taman Ceria", "Letter tracing in Taman Ceria"),
      shot("taman-ceria-3-{lang}.webp", 1280, 589, "Latihan membaca suku kata di Taman Ceria", "Syllable reading in Taman Ceria"),
    ],
  },
];

/* ---------- Sissi ---------- */

export const SISSI_LEAD: Project = {
  id: "sissi-billing",
  title: same("Sissi Billing"),
  year: same("2026"),
  tag: { id: "Billing rental PlayStation dan warnet", en: "Billing for PlayStation rentals and internet cafés" },
  desc: {
    id: "Satu server untuk kasir web, aplikasi Android TV, aplikasi PC warnet, dan aplikasi pemilik. Begitu sesi dimulai dari kasir, TV menghitung mundur dan PC terbuka. Saat waktu habis, layar terkunci dan tagihan siap dibayar. Pesanan makanan dari TV atau QR meja masuk ke tagihan yang sama, dan rental tetap berjalan di server lokal saat internet putus.",
    en: "One server for the web cashier, the Android TV app, the café PC app, and the owner app. When the cashier starts a session, the TV counts down and the PC unlocks. When time runs out, the screen locks and the bill is ready. Food orders from the TV or a table QR join the same bill, and the shop keeps running on a local server when the internet drops.",
  },
  tags: ["Go", "PostgreSQL", "WebSocket", "React", "Flutter"],
  link: { href: "https://billing.sissi.id/", label: "billing.sissi.id" },
  shots: [
    shot("sissi-billing-1.webp", 1996, 1250, "Monitor stasiun di kasir Sissi Billing", "Station monitor in the Sissi Billing cashier"),
    shot("sissi-billing-2.webp", 1246, 692, "Hitung mundur dan tagihan di layar TV", "Countdown and bill on the TV screen"),
    shot("sissi-billing-3.webp", 1246, 692, "Layar waktu habis di TV", "Time-up screen on the TV"),
  ],
};

export const SISSI: Project[] = [
  {
    id: "sissi-accounting",
    title: same("Sissi Accounting"),
    year: same("2026"),
    tag: { id: "Software akuntansi online", en: "Online accounting software" },
    desc: {
      id: "Software akuntansi online untuk bisnis Indonesia: jurnal, buku besar, kas dan bank, persediaan, aset, sampai laporan laba rugi dan neraca. Akses tim diatur per peran, dan penjualan dari Sissi Kasir otomatis masuk ke pembukuan.",
      en: "Online accounting software for Indonesian businesses: journals, general ledger, cash and bank, inventory, fixed assets, and profit and loss and balance sheet reports. Team access is set per role, and sales from Sissi Kasir flow straight into the books.",
    },
    tags: ["Go", "Gin", "PostgreSQL", "Redis", "Flutter", "React"],
    link: { href: "https://accounting.sissi.id/", label: "accounting.sissi.id" },
    shots: [
      shot("sissi-accounting-1.jpg", 1200, 750, "Halaman depan Sissi Accounting", "Sissi Accounting landing page"),
      shot("sissi-accounting-2.jpg", 1200, 750, "Halaman masuk Sissi Accounting", "Sissi Accounting sign-in page"),
      shot("sissi-accounting-3.jpg", 554, 1200, "Sissi Accounting di HP", "Sissi Accounting on a phone"),
    ],
  },
  {
    id: "pustaka-seto",
    title: { id: "Perpustakaan Sekolah Kak Seto", en: "Sekolah Kak Seto Library" },
    year: same("2026"),
    tag: { id: "Perpustakaan digital sekolah di Pekanbaru", en: "Digital school library in Pekanbaru" },
    desc: {
      id: "Siswa mencari buku dan membaca e-book langsung dari katalog, masuk pakai nomor anggota atau NIS, sementara petugas mengelola koleksi dan keanggotaan. Katalog bisa dijelajahi tanpa login, dengan tampilan ramah anak.",
      en: "Students search for books and read e-books right from the catalog, signing in with their member number or student ID, while librarians manage the collection and memberships. The catalog is browsable without logging in, with a kid-friendly design.",
    },
    tags: ["Go", "Gin", "PostgreSQL", "Redis", "Flutter", "React"],
    link: { href: "https://pustaka-seto.sissi.id/", label: "pustaka-seto.sissi.id" },
    shots: [
      shot("pustaka-seto-1.jpg", 1200, 750, "Halaman masuk Perpustakaan Sekolah Kak Seto", "Sekolah Kak Seto Library sign-in page"),
      shot("pustaka-seto-2.jpg", 554, 1200, "Perpustakaan Sekolah Kak Seto di HP", "Sekolah Kak Seto Library on a phone"),
    ],
  },
  {
    id: "pustaka-sissi",
    title: { id: "Perpustakaan Sissi", en: "Sissi Library" },
    year: same("2026"),
    tag: { id: "Perpustakaan digital untuk sekolah", en: "Digital library for schools" },
    desc: {
      id: "Versi umum dari sistem perpustakaan untuk sekolah: cari buku lewat judul, penulis, atau lokasi rak, pinjam koleksi, dan baca e-book. Siswa mendaftar jadi anggota sendiri, petugas masuk dengan email.",
      en: "The general edition of the library system for schools: search by title, author, or shelf, borrow from the collection, and read e-books. Students register as members themselves, and librarians sign in by email.",
    },
    tags: ["Go", "Flutter", "TypeScript"],
    link: { href: "https://pustaka.sissi.id/", label: "pustaka.sissi.id" },
    shots: [shot("pustaka-sissi-1.webp", 1440, 900, "Halaman masuk Perpustakaan Sissi", "Sissi Library sign-in page")],
  },
  {
    id: "akademika",
    title: same("Akademika"),
    year: same("2026"),
    tag: { id: "Sistem informasi akademik sekolah dan kampus", en: "Academic information system for schools and campuses" },
    desc: {
      id: "Dashboard web untuk mengelola penerimaan siswa baru, jadwal, presensi, nilai, KRS, UKT, tugas akhir, sampai wisuda. Menu menyesuaikan peran admin kampus, dosen, dan mahasiswa.",
      en: "A web dashboard for admissions, schedules, attendance, grades, course registration, tuition, final projects, and graduation. Menus adapt to campus admins, lecturers, and students.",
    },
    tags: ["React", "TypeScript", "Vite", "Zustand"],
    shots: [shot("akademika-1.webp", 1440, 900, "Halaman masuk Akademika", "Akademika sign-in page")],
  },
];

/* ---------- Client and team work ---------- */

const since2021: T = { id: "2021–sekarang", en: "2021–present" };
const since2026: T = { id: "2026–sekarang", en: "2026–present" };
const play = (id: string) => ({ href: `https://play.google.com/store/apps/details?id=${id}`, label: "Google Play" });

export const WORK: { id: string; title: T; items: Project[] }[] = [
  {
    id: "btpn",
    title: same("BTPN Syariah"),
    items: [
      {
        id: "warung",
        title: same("Warung Tepat"),
        year: since2021,
        tag: { id: "Marketplace dan pembayaran tagihan untuk pemilik warung", en: "Marketplace and bill payments for shop owners" },
        desc: {
          id: "Aplikasi untuk pemilik warung: belanja stok dagangan lewat katalog, isi saldo, setor dan tarik tunai, pembayaran pulsa, PLN, dan BPJS (PPOB), sampai pantauan komisi penjualan. Live di Google Play dan masih aktif saya kembangkan.",
          en: "An app for warung owners: stock shopping through a catalog, balance top-up, cash deposit and withdrawal, phone credit, electricity, and BPJS payments (PPOB), and sales commission tracking. Live on Google Play and still actively developed by me.",
        },
        tags: ["React Native", "Redux", "Firebase"],
        link: play("com.btpns.lmd"),
        shots: [
          shot("warung-tepat-1.jpg", 520, 1155, "Beranda Warung Tepat", "Warung Tepat home screen"),
          shot("warung-tepat-2.jpg", 520, 1155, "Halaman masuk Warung Tepat", "Warung Tepat sign-in screen"),
        ],
      },
      {
        id: "sitepat",
        title: same("Sitepat"),
        year: since2021,
        tag: { id: "Aplikasi nasabah pembiayaan syariah", en: "Sharia financing app for customers" },
        desc: {
          id: "Nasabah mengecek saldo rekening, mengajukan pembiayaan hingga belasan juta rupiah, mengelola angsuran, dan mengklaim hadiah tanpa harus lewat agen. Live di Google Play dan masih aktif saya kembangkan.",
          en: "Customers check their balance, apply for financing worth millions of rupiah, manage installments, and claim rewards without going through an agent. Live on Google Play and still actively developed by me.",
        },
        tags: ["React Native", "Redux", "Firebase"],
        link: play("com.btpns.individualfinancing"),
        shots: [
          shot("sitepat-1.jpg", 520, 1155, "Beranda akun Sitepat", "Sitepat account home"),
          shot("sitepat-2.jpg", 520, 1155, "Halaman masuk Sitepat", "Sitepat sign-in screen"),
        ],
      },
      {
        id: "tepati",
        title: same("Tepati"),
        year: since2021,
        tag: { id: "Aplikasi internal akuisisi nasabah", en: "Internal customer acquisition app" },
        desc: {
          id: "Aplikasi internal untuk agen lapangan: verifikasi dokumen, jadwal kunjungan, pencarian nasabah, dan pipeline akuisisi lengkap dengan survei dan wawancara. Dirancang offline-first dengan sinkronisasi SQLite karena agen sering bertugas di daerah minim sinyal.",
          en: "An internal app for field agents: document verification, visit schedules, customer search, and an acquisition pipeline with survey and interview stages. Offline-first with SQLite sync, because agents often work in low-signal areas.",
        },
        tags: ["React Native", "Redux", "SQLite"],
        shots: [
          shot("tepati-2.jpg", 520, 1155, "Pipeline akuisisi Tepati", "Tepati acquisition pipeline"),
          shot("tepati-1.jpg", 520, 1155, "Halaman masuk Tepati", "Tepati sign-in screen"),
        ],
      },
      {
        id: "websitepat",
        title: same("Web Sitepat"),
        year: same("2021"),
        tag: { id: "Dashboard manajemen", en: "Management dashboard" },
        desc: {
          id: "Dashboard web pendamping Sitepat untuk manajemen: analitik pencairan pembiayaan per wilayah dan periode, tabel eligibilitas nasabah, dan grafik tren 6 bulan terakhir. Repo React modular dengan autentikasi JWT.",
          en: "The web companion to Sitepat for management: financing disbursement analytics by region and period, customer eligibility tables, and 6-month trend charts. A modular React repo with JWT authentication.",
        },
        tags: ["React", "Redux", "JWT"],
        shots: [
          shot("web-sitepat-1.jpg", 900, 430, "Tabel analitik Web Sitepat", "Web Sitepat analytics tables"),
          shot("web-sitepat-3.jpg", 765, 368, "Grafik tren Web Sitepat", "Web Sitepat trend charts"),
          shot("web-sitepat-2.jpg", 900, 430, "Halaman masuk Web Sitepat", "Web Sitepat sign-in page"),
        ],
      },
    ],
  },
  {
    id: "public",
    title: { id: "Pemerintah, rumah sakit, dan BUMN", en: "Government, hospital, and state company" },
    items: [
      {
        id: "madani",
        title: same("Sumbar Madani"),
        year: same("2021"),
        tag: { id: "Aplikasi layanan publik Sumatera Barat", en: "Public services app for West Sumatra" },
        desc: {
          id: "Aplikasi layanan publik yang saya bangun dari nol untuk Diskominfo Sumatera Barat: berita daerah, statistik kesehatan dan COVID harian, dokumen hukum JDIH, pariwisata, lowongan kerja, survei warga, dan pelaporan insiden dalam satu aplikasi.",
          en: "A public services app I built from scratch for Diskominfo West Sumatra: regional news, daily health and COVID statistics, JDIH legal documents, tourism, job listings, citizen surveys, and incident reporting in one app.",
        },
        tags: ["React Native", "Firebase"],
        link: play("com.kominfosumbar.sumbarmadani"),
        shots: [
          shot("sumbar-madani-1.jpg", 393, 848, "Beranda Sumbar Madani", "Sumbar Madani home screen"),
          shot("sumbar-madani-2.jpg", 396, 857, "Sumbar Madani di App Store", "Sumbar Madani on the App Store"),
          shot("sumbar-madani-3.jpg", 478, 847, "Sumbar Madani di Google Play", "Sumbar Madani on Google Play"),
        ],
      },
      {
        id: "abon",
        title: same("ABON"),
        year: same("2020"),
        tag: { id: "Absensi online berbasis GPS", en: "GPS-based online attendance" },
        desc: {
          id: "Aplikasi absensi online untuk ASN Pemprov Sumatera Barat. Absen hanya sah di dalam radius GPS kantor, dilengkapi laporan kerja harian, pengajuan izin, dan riwayat kehadiran, menggantikan mesin fingerprint di masa pandemi.",
          en: "An online attendance app for West Sumatra civil servants. Check-ins are only valid within the office's GPS radius, with daily work reports, leave requests, and attendance history, replacing fingerprint machines during the pandemic.",
        },
        tags: ["React Native", "Geolocation", "Axios"],
        shots: [
          shot("abon-2.jpg", 496, 907, "Dashboard absensi ABON", "ABON attendance dashboard"),
          shot("abon-1.jpg", 405, 903, "ABON di App Store", "ABON on the App Store"),
        ],
      },
      {
        id: "simrs",
        title: same("SIM RS"),
        year: same("2020"),
        tag: { id: "Pendaftaran pasien RSUD Padang Panjang", en: "Patient registration for Padang Panjang hospital" },
        desc: {
          id: "Pasien mendaftar dari rumah, memilih poliklinik dan jadwal, lalu datang sesuai nomor antrean, dari awal berobat sampai obat diterima. Saya bangun sendirian dari nol dalam ±6 bulan dengan React Native dan backend Laravel.",
          en: "Patients register from home, pick a clinic and schedule, then show up for their number, from the first visit until the medicine is in hand. Built solo from scratch in about 6 months with React Native and a Laravel backend.",
        },
        tags: ["React Native", "Laravel", "Axios"],
        shots: [
          shot("sim-rs-1.jpg", 514, 914, "SIM RS di Google Play", "SIM RS on Google Play"),
          shot("sim-rs-2.jpg", 514, 915, "Rincian aplikasi SIM RS", "SIM RS app details"),
        ],
      },
      {
        id: "simpen",
        title: same("SIMPEN"),
        year: same("2020–2021"),
        tag: { id: "Sistem pengadaan PLN UPDK Pekanbaru", en: "Procurement system for PLN UPDK Pekanbaru" },
        desc: {
          id: "Sistem pengadaan barang: pencatatan dan monitoring kontrak, realisasi anggaran (EBB), status proses pengadaan, dan dashboard ringkasan bernilai ratusan miliar rupiah untuk manajemen. Dibangun full stack dengan Laravel.",
          en: "A goods procurement system: contract records and monitoring, budget realization (EBB), procurement status, and a management dashboard summarizing hundreds of billions of rupiah. Built full stack with Laravel.",
        },
        tags: ["Laravel", "MySQL"],
        shots: [
          shot("simpen-2.jpg", 900, 562, "Dashboard pengadaan SIMPEN", "SIMPEN procurement dashboard"),
          shot("simpen-1.jpg", 900, 562, "Halaman masuk SIMPEN", "SIMPEN sign-in page"),
        ],
      },
    ],
  },
  {
    id: "studio",
    title: { id: "Kreativita, Sagara, dan lainnya", en: "Kreativita, Sagara, and others" },
    items: [
      {
        id: "klinika",
        title: same("Klinika"),
        year: since2026,
        tag: { id: "Sistem manajemen klinik, produk Kreativita", en: "Clinic management system, a Kreativita product" },
        desc: {
          id: "Pendaftaran dan antrean pasien per poli dengan notifikasi WhatsApp, rekam medis elektronik (SOAP, ICD-10, resep digital), apotek dengan kartu stok, dan kasir bershift dengan billing, laporan laba rugi, dan komisi dokter. Mendukung multi-cabang dan multi-peran.",
          en: "Patient registration and queues per clinic with WhatsApp notifications, electronic medical records (SOAP, ICD-10, digital prescriptions), a pharmacy with stock cards, and shift-based cashiering with billing, profit and loss, and doctor commissions. Supports multiple branches and roles.",
        },
        tags: ["Go", "React", "TypeScript", "PostgreSQL"],
        link: { href: "https://www.kreativitasinergi.com/#klinika", label: "Kreativita Sinergi" },
        shots: [
          shot("klinika-2.jpg", 1600, 764, "Dashboard Klinika", "Klinika dashboard"),
          shot("klinika-1.jpg", 1600, 705, "Halaman produk Klinika", "Klinika product page"),
        ],
      },
      {
        id: "inventra",
        title: same("Inventra"),
        year: since2026,
        tag: { id: "Manajemen gudang dan stok, produk Kreativita", en: "Warehouse and stock management, a Kreativita product" },
        desc: {
          id: "Memantau stok di banyak gudang: transaksi masuk, keluar, penyesuaian, dan transfer antar gudang, dengan peringatan stok tipis via Telegram dan web serta hak akses per gudang.",
          en: "Tracks stock across multiple warehouses: inbound, outbound, adjustments, and transfers, with low-stock alerts via Telegram and web and per-warehouse access control.",
        },
        tags: ["Go", "React", "TypeScript", "Telegram Bot"],
        link: { href: "https://www.kreativitasinergi.com/#inventra", label: "Kreativita Sinergi" },
        shots: [
          shot("inventra-2.jpg", 1600, 764, "Ringkasan stok Inventra", "Inventra stock summary"),
          shot("inventra-1.jpg", 1600, 711, "Halaman produk Inventra", "Inventra product page"),
        ],
      },
      {
        id: "nexa",
        title: same("NexaCloud"),
        year: since2026,
        tag: { id: "Landing page dari desain Figma", en: "Landing page from a Figma design" },
        desc: {
          id: "Menerjemahkan desain Figma menjadi halaman HTML untuk platform cloud: hero dengan ilustrasi berlapis, statistik pengguna, marketplace aplikasi (n8n, WordPress, Nginx, Uptime Kuma), dan bagian blog, setia pada spacing dan tipografi aslinya.",
          en: "Turned a Figma design into HTML for a cloud platform: a layered hero illustration, user stats, an app marketplace (n8n, WordPress, Nginx, Uptime Kuma), and a blog section, faithful to the original spacing and typography.",
        },
        tags: ["Figma", "HTML", "CSS", "JavaScript"],
        link: { href: "https://odhiahmad.github.io/nexa-cloud/", label: "Demo" },
        shots: [
          shot("nexa-cloud-1.jpg", 1600, 929, "Hero NexaCloud", "NexaCloud hero"),
          shot("nexa-cloud-2.jpg", 1600, 1596, "Marketplace aplikasi NexaCloud", "NexaCloud app marketplace"),
          shot("nexa-cloud-3.jpg", 1600, 732, "Bagian blog NexaCloud", "NexaCloud blog section"),
        ],
      },
      {
        id: "rece",
        title: same("BRI RECE"),
        year: same("2021"),
        tag: { id: "Dompet digital Bank BRI, lewat Sagara Technology", en: "Bank BRI digital wallet, at Sagara Technology" },
        desc: {
          id: "Alur registrasi lengkap (data KTP, rekening, dan verifikasi) serta login e-wallet RECE. Dibangun dengan React dan TypeScript sebagai web view untuk HP.",
          en: "The full registration flow (ID card, account details, and verification) and login for the RECE e-wallet. Built with React and TypeScript as a mobile web view.",
        },
        tags: ["React", "TypeScript"],
        shots: [
          shot("bri-rece-2.jpg", 900, 562, "Layar selamat datang BRI RECE", "BRI RECE welcome screen"),
          shot("bri-rece-1.jpg", 900, 562, "Layar registrasi BRI RECE", "BRI RECE registration screen"),
        ],
      },
      {
        id: "engine",
        title: same("Engine Vue & Express"),
        year: same("2020–2021"),
        tag: { id: "Kerangka aplikasi admin, V12 Metaindigo", en: "Admin app framework, V12 Metaindigo" },
        desc: {
          id: "Fondasi untuk berbagai aplikasi admin: menu dinamis, manajemen peran dan pengguna, serta kerangka CRUD, sehingga tim bisa langsung mengerjakan logika bisnis tiap proyek baru.",
          en: "The base for several admin apps: dynamic menus, role and user management, and CRUD scaffolding, so the team can go straight to each new project's business logic.",
        },
        tags: ["Vue", "Express", "Node.js"],
        shots: [
          shot("engine-2.jpg", 900, 562, "Manajemen pengguna Engine V12", "Engine V12 user management"),
          shot("engine-1.jpg", 884, 553, "Halaman depan Engine V12", "Engine V12 landing page"),
        ],
      },
    ],
  },
];

/* ---------- Experience ---------- */

export type CvItem = { date: T; title: T; place: T; desc?: T; points?: T[] };

export const CV: CvItem[] = [
  {
    date: { id: "2025–sekarang", en: "2025–present" },
    title: same("Founder & Full Stack Developer"),
    place: same("Loka Kasir"),
    desc: { id: "Membangun seluruh produk seorang diri, dari konsep di 2025 sampai rilis Juli 2026.", en: "Building the whole product solo, from concept in 2025 to launch in July 2026." },
    points: [
      { id: "Backend Go (Gin, PostgreSQL, Redis) dengan arsitektur berlapis dan dukungan multi-outlet", en: "Go backend (Gin, PostgreSQL, Redis) with layered architecture and multi-outlet support" },
      { id: "Aplikasi kasir Flutter yang rilis di App Store, Google Play, dan Microsoft Store", en: "Flutter cashier app released on the App Store, Google Play, and the Microsoft Store" },
      { id: "Dashboard admin React serta situs pemasaran Next.js", en: "React admin dashboard and Next.js marketing site" },
      { id: "Pembayaran QRIS, web POS offline-first, pesan lewat QR meja, dan perhitungan HPP/BOM", en: "QRIS payments, offline-first web POS, QR table ordering, and cost-of-goods (HPP/BOM) calculation" },
    ],
  },
  {
    date: { id: "2026–sekarang", en: "2026–present" },
    title: { id: "Developer Aplikasi Independen", en: "Independent App Developer" },
    place: same("App Store"),
    desc: { id: "Membuat dan merilis PasteDeck, LeanPDF, Rapih, dan Taman Ceria di App Store, dengan Swift/SwiftUI dan Godot.", en: "Built and released PasteDeck, LeanPDF, Rapih, and Taman Ceria on the App Store, using Swift/SwiftUI and Godot." },
  },
  {
    date: { id: "Jan 2022–sekarang", en: "Jan 2022–present" },
    title: same("Full Stack Developer"),
    place: same("BTPN Syariah"),
    desc: { id: "Mengembangkan aplikasi untuk nasabah dan agen: Warung Tepat, Web Warung Tepat, Sitepat, dan Tepati.", en: "Developing apps for customers and agents: Warung Tepat, Warung Tepat Web, Sitepat, and Tepati." },
    points: [
      { id: "Membangun fitur dengan React Native, React, dan Go, dengan deploy lewat GitLab CI/CD", en: "Building features with React Native, React, and Go, shipped through GitLab CI/CD" },
      { id: "Menganalisis tiket setiap sprint dan mengawal kualitas hingga rilis", en: "Analyzing sprint tickets and owning quality through release" },
    ],
  },
  {
    date: { id: "Agu 2021–Feb 2023", en: "Aug 2021–Feb 2023" },
    title: same("Frontend Developer"),
    place: same("Sagara Technology"),
    points: [
      { id: "BRI RECE, dompet digital Bank BRI, dengan React dan TypeScript", en: "BRI RECE, Bank BRI's digital wallet, in React and TypeScript" },
      { id: "Back office operasional untuk perusahaan pembiayaan BAF, dengan Next.js", en: "Operations back office for the financing company BAF, in Next.js" },
    ],
  },
  {
    date: { id: "Jan–Mar 2022", en: "Jan–Mar 2022" },
    title: same("Full Stack Facilitator"),
    place: same("Binar Academy"),
    desc: { id: "Mengajar ±20 peserta bootcamp Node.js, React, dan Next.js, dari membuat aplikasi sampai deploy ke server dengan CI/CD, sekitar 3 pertemuan per minggu.", en: "Taught about 20 bootcamp students Node.js, React, and Next.js, from building an app to deploying it with CI/CD, about 3 sessions a week." },
  },
  {
    date: { id: "Nov 2020–Des 2021", en: "Nov 2020–Dec 2021" },
    title: same("Mobile Programmer"),
    place: same("KOMINFO Sumatera Barat"),
    points: [
      { id: "ABON, absensi online berbasis GPS untuk ASN Sumbar (React Native, Redux, Geolocation)", en: "ABON, GPS-based attendance for West Sumatra civil servants (React Native, Redux, Geolocation)" },
      { id: "Sumbar Madani, aplikasi informasi dan layanan publik Sumatera Barat, dari nol", en: "Sumbar Madani, West Sumatra's public information and services app, from scratch" },
    ],
  },
  {
    date: { id: "Mar–Okt 2020", en: "Mar–Oct 2020" },
    title: same("Mobile Programmer"),
    place: { id: "RSUD Padang Panjang", en: "Padang Panjang Regional Hospital" },
    desc: { id: "Membangun aplikasi pendaftaran pasien SIM RS dengan React Native seorang diri, dari awal berobat sampai pasien menerima obat, dan merilisnya di Google Play.", en: "Built the SIM RS patient registration app in React Native, solo, from first visit until the patient receives their medicine, and released it on Google Play." },
  },
  {
    date: { id: "Jan 2019–Jan 2020", en: "Jan 2019–Jan 2020" },
    title: same("Web Programmer"),
    place: same("PTIPD UIN SUSKA Riau"),
    desc: { id: "Membangun aplikasi web pencatatan poin kinerja pegawai, dasar tunjangan tambahan, dengan Yii2 dan Vue.js, dan menjaganya tetap berjalan selama periode pencatatan.", en: "Built a web app for recording employee performance points, the basis for extra allowances, with Yii2 and Vue.js, and kept it running throughout the recording period." },
  },
];

export const EDUCATION = {
  date: same("2014–2019"),
  title: { id: "S1 Teknik Informatika", en: "Bachelor of Informatics Engineering" },
  place: { id: "UIN Sultan Syarif Kasim Riau, Fakultas Sains dan Teknologi", en: "UIN Sultan Syarif Kasim Riau, Faculty of Science and Technology" },
  desc: {
    id: "IPK 3,51/4,00 (145 SKS). Tiga kali menjadi asisten dosen: Struktur Data, Teknologi Informasi Web, dan Algoritma Pemrograman.",
    en: "GPA 3.51/4.00 (145 credits). Teaching assistant three times: Data Structures, Web Information Technology, and Programming Algorithms.",
  },
};

export const SKILLS: { title: T; items: string[] }[] = [
  { title: same("Backend"), items: ["Go (Gin)", "Node.js, Express", "Laravel, PHP", "REST API", "JWT Auth"] },
  { title: same("Mobile"), items: ["Flutter, Dart, Riverpod", "React Native, Redux", "Swift, SwiftUI", "Kotlin", "Firebase"] },
  { title: same("Web"), items: ["React, TypeScript", "Next.js", "Vue.js", "Zustand", "Tailwind CSS"] },
  { title: { id: "Data dan infra", en: "Data and infra" }, items: ["PostgreSQL, MySQL", "Redis, SQLite", "Git", "GitLab CI/CD", "GitHub Actions"] },
];

/** Totals on the closing receipt, always counted from the lists above. */
export const TALLY = {
  own: 1 + APPS.length,
  sissi: 1 + SISSI.length,
  work: WORK.map((g) => ({ title: g.title, count: g.items.length })),
  get total() {
    return this.own + this.sissi + this.work.reduce((n, g) => n + g.count, 0);
  },
};
