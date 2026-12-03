# Xeenaps — Standalone Static App Tour (Full Pro Demo)

Proyek ini adalah paket **100% Static Frontend** khusus untuk **App Tour & Demo Interaktif Xeenaps (Full Pro)** tanpa backend (`/api`), tanpa database (`/database` / Supabase), tanpa S3 Storage, dan tanpa API Key AI.

Seluruh 15 modul terbuka langsung dalam mode **Pro** menggunakan data *fixture* lokal sehingga aman disebarkan ke publik dan tidak membebani kuota server produksi Anda.

---

## Cara Menjalankan di Lokal

```bash
npm install
npm run dev
```

Build produksi statis (`dist/`):

```bash
npm run build
```

---

## Cara Deploy (Gratis, Tanpa Kartu Kredit)

### 1. Cloudflare Workers / Pages *(Direkomendasikan — Unlimited Bandwidth & Bebas Komersial)*
1. Upload seluruh isi repository ini langsung ke root repository GitHub baru (jangan dibungkus dalam subfolder tambahan; abaikan `node_modules/` dan `dist/`).
2. **Jika memakai Cloudflare Workers (`npx wrangler deploy`):**
   - File `wrangler.jsonc` sudah otomatis mengonfigurasi build (`npm run build`), folder output (`./dist`), dan routing SPA (`not_found_handling: "single-page-application"`).
   - Pastikan **Root directory** kosong (`/`) dan **Deploy command** adalah `npx wrangler deploy`.
3. **Jika memakai Cloudflare Pages:**
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - Routing SPA otomatis ditangani oleh `public/_redirects`.
4. Tambahkan custom subdomain gratis (misal `demo.domainanda.com`) di tab **Custom Domains**.

### 2. Vercel *(Static SPA)*
1. Hubungkan repository ini ke `vercel.com` dengan **Root Directory** kosong (`/`).
2. **Framework Preset:** `Vite` | **Build Command:** `npm run build` | **Output Directory:** `dist`
3. Routing SPA sudah dikonfigurasi di `vercel.json`.

### 3. Netlify
1. Hubungkan repository ini ke Netlify (atau drag & drop folder `dist/` setelah `npm run build`).
2. Pengaturan build & SPA fallback sudah otomatis terbaca dari `netlify.toml` dan `public/_redirects`.

---

## Menggabungkan dengan Website Landing Page Anda
* **Terpisah (Subdomain):** Deploy Landing Page Anda di `domainanda.com` dan deploy project ini di `demo.domainanda.com`, lalu arahkan tombol **"Coba App Tour"** ke `https://demo.domainanda.com/app-tour`.
* **Terpadu (1 Repo):** Anda dapat menambahkan halaman Landing Page Anda di rute `/` pada `App.tsx`, lalu memindahkan App Tour ini ke rute `/app-tour` dan rute demo modul lainnya.
