import type { T } from "./content";

export const UI = {
  skip: { id: "Lewati ke konten", en: "Skip to content" },
  menu: { id: "Menu", en: "Menu" },
  langLabel: { id: "Bahasa", en: "Language" },
  navLoka: { id: "Loka Kasir", en: "Loka Kasir" },
  navApps: { id: "App Store", en: "App Store" },
  navSissi: { id: "Sissi", en: "Sissi" },
  navWork: { id: "Proyek", en: "Projects" },
  navCv: { id: "Pengalaman", en: "Experience" },
  navContact: { id: "Kontak", en: "Contact" },

  heroTitle: { id: "Saya Odhi, founder dan developer Loka Kasir", en: "I'm Odhi, founder and developer of Loka Kasir" },
  heroSub: {
    id: "Aplikasi kasir untuk UMKM Indonesia. Backend, aplikasi, dan dashboardnya saya tulis sendiri dari Padang. Sejak 2019 saya juga membangun aplikasi untuk bank, rumah sakit, dan pemerintah daerah.",
    en: "A point-of-sale app for Indonesian small businesses. I write the backend, the apps, and the dashboard myself, from Padang. Since 2019 I have also built apps for banks, hospitals, and local government.",
  },
  cvDownload: { id: "Unduh CV", en: "Download CV" },
  heroWork: { id: "Lihat proyek", en: "See the work" },
  tableLabel: { id: "Aplikasi yang saya buat", en: "Apps I built" },

  lokaDesc: {
    id: "Aplikasi kasir (POS) untuk warung, toko, dan kafe. Mencakup transaksi, stok, HPP/BOM, pembayaran QRIS, web POS yang tetap jalan saat offline, dan pesan lewat QR di meja, semua dikelola dari satu dashboard.",
    en: "A point-of-sale app for warungs, shops, and cafés. Covers checkout, inventory, cost of goods (HPP/BOM), QRIS payments, a web POS that keeps working offline, and QR table ordering, all run from one dashboard.",
  },
  lokaSolo: {
    id: "Saya founder sekaligus satu-satunya developer: produk, desain, backend, mobile, web, dan deploy saya pegang sendiri.",
    en: "I'm the founder and the only developer: product, design, backend, mobile, web, and deployment are all mine.",
  },
  lokaVisit: { id: "Buka lokakasir.id", en: "Open lokakasir.id" },
  partBackend: { id: "Backend API", en: "Backend API" },
  partBackendD: { id: "Go, Gin, PostgreSQL, dan Redis. Arsitektur berlapis dengan JWT, rate limiting, dan akses berbasis peran.", en: "Go, Gin, PostgreSQL, and Redis. Layered architecture with JWT, rate limiting, and role-based access." },
  partApp: { id: "Aplikasi kasir", en: "Cashier app" },
  partAppD: { id: "Flutter dan Riverpod, bisa offline, untuk HP dan tablet.", en: "Flutter and Riverpod, works offline, for phones and tablets." },
  partDash: { id: "Dashboard admin", en: "Admin dashboard" },
  partDashD: { id: "React, TypeScript, Vite, dan Zustand untuk produk, outlet, laporan, dan karyawan.", en: "React, TypeScript, Vite, and Zustand for products, outlets, reports, and staff." },
  partSite: { id: "Situs pemasaran", en: "Marketing site" },
  partSiteD: { id: "Next.js App Router dengan konten yang dikelola lewat data.", en: "Next.js App Router with data-driven content." },

  appsTitle: { id: "Aplikasi saya di App Store", en: "My apps on the App Store" },
  appsSub: { id: "Empat aplikasi yang saya desain, bangun, dan rilis sendiri di 2026.", en: "Four apps I designed, built, and released on my own in 2026." },

  sissiTitle: { id: "Produk Sissi", en: "Sissi products" },
  sissiSub: { id: "Software untuk rental, pembukuan, dan sekolah yang saya bangun di ekosistem Sissi.", en: "Software for rentals, bookkeeping, and schools that I built in the Sissi ecosystem." },

  workTitle: { id: "Untuk klien dan tim", en: "For clients and teams" },
  workSub: { id: "Buka satu baris untuk melihat cerita dan layarnya.", en: "Open a row for the story and the screens." },

  cvTitle: { id: "Pengalaman", en: "Experience" },
  eduTitle: { id: "Pendidikan", en: "Education" },
  skillTitle: { id: "Yang saya pakai", en: "What I use" },

  contactTitle: { id: "Ngobrol aja", en: "Let's talk" },
  contactSub: { id: "Mau pakai Loka Kasir, kerja sama, atau punya proyek? Email paling cepat saya balas.", en: "Want to use Loka Kasir, partner up, or have a project? Email is the fastest way to reach me." },

  billTitle: { id: "Nota", en: "Receipt" },
  billOwn: { id: "Produk sendiri", en: "Own products" },
  billSissi: { id: "Produk Sissi", en: "Sissi products" },
  billSince: { id: "Mulai kerja", en: "Working since" },
  billTotal: { id: "Total proyek", en: "Total projects" },
  billThanks: { id: "Terima kasih sudah mampir", en: "Thanks for stopping by" },

  zoom: { id: "Perbesar", en: "Enlarge" },
  viewer: { id: "Penampil gambar", en: "Image viewer" },
  close: { id: "Tutup", en: "Close" },
  prev: { id: "Sebelumnya", en: "Previous" },
  next: { id: "Berikutnya", en: "Next" },
  newTab: { id: "buka di tab baru", en: "opens in a new tab" },
} satisfies Record<string, T>;
