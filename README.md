# odhiahmad.github.io

Portfolio & CV Odhi Ahmad Hidayat. Dibangun dengan **Next.js 15 (App Router) + Tailwind CSS v4**, dua bahasa (ID/EN), dengan SEO lengkap (metadata, Open Graph, Twitter card, JSON-LD `Person`, `sitemap.xml`, `robots.txt`).

Memakai **static export** (`output: "export"`) sehingga satu codebase bisa di-deploy ke **Vercel** sekaligus tetap hidup di **GitHub Pages**.

## Menjalankan lokal

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # menghasilkan folder out/ (static)
```

## Deploy ke Vercel

1. Buka https://vercel.com → **Add New → Project** → import repo `odhiahmad/odhiahmad.github.io`.
2. Framework otomatis terdeteksi **Next.js**. Biarkan default (Build: `next build`).
3. **Deploy**. Nanti dapat URL `*.vercel.app`.
4. (Opsional) Pasang domain sendiri di **Settings → Domains**. Domain `*.github.io` tidak bisa dipindah ke Vercel (dikontrol GitHub) — beli domain sendiri mis. `odhiahmad.com`.

## GitHub Pages (tetap hidup untuk trafik/SEO)

Workflow `.github/workflows/deploy-pages.yml` otomatis mem-build dan deploy ke Pages tiap push ke `main`.
Aktifkan sekali: **repo Settings → Pages → Source: GitHub Actions**.

## Mengubah konten

- Proyek, aplikasi, produk Sissi, pengalaman, dan skill: `lib/content.ts`. Jumlah proyek di nota (bagian kontak) dihitung otomatis dari sini
- Teks antarmuka dua bahasa: `lib/dict.ts`
- Identitas dan URL kanonik: `SITE` di `lib/content.ts`
- Screenshot: `public/assets/`. Nama file yang memuat `{lang}` di `content.ts` punya versi `-id` dan `-en`
- Warna, huruf, dan komponen: `app/globals.css`, aturannya di `DESIGN.md`
- Ikon: sumbernya `components/icons/icons.json`, hasil build di `components/icons/src`

## CV PDF dan gambar preview

Sumber CV ada di `scripts/cv/cv-id.html` dan `cv-en.html`, dengan gaya bersama di `cv.css`. Ubah kedua bahasa bersamaan (dua halaman A4, isi yang kepanjangan akan terpotong), gambar preview link di `scripts/cv/og.html`. Setelah diubah, jalankan (butuh Google Chrome, macOS):

```bash
scripts/cv/build.sh
```

Hasilnya `public/cv-odhi-ahmad.pdf` (Inggris), `public/cv-odhi-ahmad-id.pdf` (Indonesia), `public/og-cv.png`, dan `public/apple-touch-icon.png`.

Versi lama (single-file HTML) disimpan sebagai `legacy-index.html.bak`.
