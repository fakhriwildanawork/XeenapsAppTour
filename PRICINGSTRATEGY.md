# XEENAPS PKM — DOKUMENTASI STRATEGI HARGA, MODEL BISNIS, & GO-TO-MARKET (`PRICINGSTRATEGY.md`)

> **Status Dokumen:** Master Blueprint Komersialisasi & Monetisasi  
> **Model Bisnis:** *Single-User / Single-Tenant Done-For-You Private Workspace ("Pay Once, Own Your Stack")*  
> **Cakupan:** Target Audiens, Strategi *Decoy Pricing* (Indonesia & Global), Paket Add-On Sekali Bayar, Strategi MRR Opsional, Proteksi Source Code, serta Funnel Promosi & *Zero-Backend Interactive Demo*.

---

## DAFTAR ISI

1. [Positioning Produk & Unique Selling Proposition (USP)](#1-positioning-produk--unique-selling-proposition-usp)
2. [Segmentasi & Target Audiens (Indonesia & Global)](#2-segmentasi--target-audiens-indonesia--global)
3. [Struktur 3 Tier & Strategi Decoy Pricing (Basic, Plus, Pro)](#3-struktur-3-tier--strategi-decoy-pricing-basic-plus-pro)
4. [Strategi Add-On Sekali Bayar (Storage & AI Limit) & Mitigasi Risiko ToS](#4-strategi-add-on-sekali-bayar-storage--ai-limit--mitigasi-risiko-tos)
5. [Strategi Pendapatan Bulanan (MRR) Tanpa Merusak USP](#5-strategi-pendapatan-bulanan-mrr-tanpa-merusak-usp)
6. [Arsitektur Delivery Tanpa Source Code & SOP Setup Klien](#6-arsitektur-delivery-tanpa-source-code--sop-setup-klien)
7. [Strategi Website, Promosi & Zero-Backend Interactive App Tour](#7-strategi-website-promosi--zero-backend-interactive-app-tour)
8. [Simulasi Unit Economics & Roadmap Peluncuran Bertahap](#8-simulasi-unit-economics--roadmap-peluncuran-bertahap)

---

## 1. Positioning Produk & Unique Selling Proposition (USP)

Berdasarkan kapabilitas aktual di dalam kode aplikasi (15 modul terintegrasi di `src/logic/constants/tourCatalog.ts` dan `src/logic/utils/accessModeUtils.ts`), Xeenaps **tidak boleh diposisikan sebagai aplikasi catatan biasa** (*note-taking app*). Xeenaps adalah:

> **"Personal Academic & Research Operating System — Done-For-You Private Cloud."**

### 3 Pilar USP Utama (Pembeda Mutlak dari Kompetitor SaaS)
1. **Zero Mandatory Subscription (Anti-Sandera Langganan):**
   * Kompetitor (Notion Plus, Elicit, SciSpace, Zotero Storage, Quizlet) memaksa pengguna membayar bulanan seumur hidup; berhenti bayar = fitur terkunci atau kuota file tercekik.
   * Xeenaps menggunakan skema **sekali bayar untuk setup & akses seumur hidup** (*Pay Once, Use Forever*).
2. **100% Data Sovereignty & Stack Terisolasi:**
   * Setiap pembeli memiliki instans aplikasi, database relasional (**Supabase PostgreSQL**), *object storage* (**Tigris S3 / B2 / R2**), dan roster **AI API Keys** sendiri yang terpisah total dari pengguna lain. Tidak ada data riset/naskah publikasi yang tercampur di server vendor.
3. **Done-For-You Engineering (Siap Pakai Tanpa Koding):**
   * Pembeli tidak perlu mengerti cara *deploy* Vercel, menulis skema SQL, mengatur enkripsi AES-256-GCM node storage, maupun merangkai *multi-provider AI failover*. Semua dikonfigurasi penuh oleh developer; user tinggal login dan langsung bekerja.

---

## 2. Segmentasi & Target Audiens (Indonesia & Global)

Jangan memasarkan Xeenaps ke segmen pelajar umum (SD/SMP/SMA) karena kedalaman fiturnya tidak relevan dan daya belinya rendah. Fokuskan 100% pada segmen yang memiliki **pain point manajemen literatur, publikasi, pengajaran, serta kelelahan biaya langganan riset**.

### A. Pasar Indonesia (IDR)

| Segmen Audiens | Prioritas | Modul Xeenaps yang Paling Dibutuhkan | Alasan *Willingness-to-Pay* Tinggi |
| :--- | :---: | :--- | :--- |
| **Dosen & Peneliti Kampus (PTN/PTS)** | **Utama (Tier PRO)** | *Teaching & BKD Workload Report*, *Publication* (DOI/LoA/Sitasi), *Research Tracer + Finance Ledger*, *Question Bank + CBT*, *Activities*, *CV Generator* | Menghemat puluhan jam administrasi BKD/akreditasi, punya dana riset/serdos, dan enggan mengurus teknis server. |
| **Mahasiswa S2, S3, & PPDS Kedokteran** | **Utama (Tier PLUS / PRO)** | *Literature Review* (PRISMA, *Study Cards*, *Matrix*), *Brainstorming* (*Gap Guardrail*, OpenAlex), *Library 7-Tab Study Studio*, *Verbatim Quote Finder* | Sedang menyusun tesis/disertasi/jurnal Scopus; terbiasa bayar Rp 1–3 juta untuk bootcamp olah data/publikasi atau langganan AI bulanan. |
| **Mahasiswa S1 Akhir (Skripsi)** | **Sekunder (Tier BASIC / PLUS)** | *Library*, *Find Literature* (PICO/PEO/Boolean), *Notebook*, *Folders* | Pintu masuk volume pasar; berpotensi *upgrade* saat menempuh jenjang pascasarjana atau masuk dunia kerja. |

### B. Pasar Global (USD)

| Segmen Audiens | Prioritas | Modul & Positioning Utama |
| :--- | :---: | :--- |
| **PhD Candidates, Postdocs & Independent Researchers** | **Utama (Tier PRO)** | *"Replace $35–$60/mo in Zotero Storage + Elicit + SciSpace + Notion with a $149 private workspace you own."* |
| **Medical, Law & STEM Graduate Students** | **Utama (Tier PRO)** | *Active Recall Arena*, *Bloom-Calibrated Question Bank*, *CBT Focus Mode*, serta manajemen ribuan PDF tanpa batas kuota cloud SaaS. |

---

## 3. Struktur 3 Tier & Strategi Decoy Pricing (Basic, Plus, Pro)

Di dalam kode (`src/logic/utils/accessModeUtils.ts`), hak akses 3 tier sudah tersedia melalui `access_mode` (`'basic' | 'plus' | 'pro'`). Karena **biaya marginal developer untuk membuka flag `pro` dibanding `plus` adalah Rp 0**, strategi yang paling menguntungkan adalah menjadikan **PLUS sebagai Decoy** untuk mendorong >75% pembeli memilih **PRO**.

### 3.1 Pembagian Fitur Per Tier (Sesuai Arsitektur Kode Aktual)

* **BASIC (`access_mode = 'basic'`) — *"Core Study Workspace"***
  * Modul Aktif: `Dashboard`, `Featured / Collaboration`, `Library` (7-Tab Active Study Studio: PDF/Office Viewer, Extracted Text, Explanation, Mindmap, Audio, Visual, Consultation), `Folders`, `Find Literature` (Boolean, PICO, PEO, SPIDER), `Notebook`.
  * Konfigurasi: 1 Node S3 Storage standar + 1 Provider AI aktif.
* **PLUS (`access_mode = 'plus'`) — *"Researcher Suite" [THE DECOY]***
  * Semua fitur **BASIC** + 4 Modul Riset Inti:
    1. `Literature Review` (PRISMA Screening, Study Cards, Matrix Extraction, Thematic Synthesis, CSL Export)
    2. `Brainstorming` (Observed Gap Guardrail, Discussion Pillars, OpenAlex Validation)
    3. `Research Tracer` (Project Workspace, 14-Day Agenda, Reference Notes, Verbatim Quote Finder, FX Finance Ledger)
    4. `Publication` (Multi-Axis Filter, Crossref DOI Import, APA/Vancouver Citation, LoA Vault)
* **PRO (`access_mode = 'pro'`) — *"Complete Academic OS" [TARGET UTAMA / BEST VALUE]***
  * Semua fitur **PLUS** + 4 Modul Produktivitas & Karir Akademik:
    1. `Teaching` (Monthly Calendar, Schedule/Substance/Report, BKD Workload Analytics Export)
    2. `Question Bank` (Bloom-Calibrated AI Question Generator, Question Groups, CBT Focus Mode, Verbatim PDF Evidence)
    3. `Activities` (Academic Portfolio, Event Registry, Certificate Vault)
    4. `CV Generator` (Modern, Academic, & Professional A4 Layouts synced from Profile/Publications + Exact-Parity PDF Export)
  * Nilai Tambah Kemasan (Biaya 0, Nilai Persepsi Tinggi): *Priority Setup*, *Pre-configured Multi-Provider AI Roster (Gemini + Groq + Cerebras/OpenRouter)*, serta jaminan konfigurasi awal *Keep-Alive Cron*.

### 3.2 Matriks Harga Resmi & Harga Peluncuran (IDR & USD)

Mengingat model bisnis Anda adalah **Done-For-You Private Infrastructure Setup** (bukan sekadar jual file PDF/template), harga **PRO wajib dipasang di angka mepet Rp 1 juta hingga Rp 1,5 juta** agar:
1. Menghargai waktu engineering setup per klien.
2. Menyisakan margin sehat untuk komisi afiliasi (20–30%) dan anggaran iklan.
3. Membangun *Price-Quality Heuristic* (audiens dosen/S3 percaya bahwa sistem privat bernilai serius).

#### A. Harga Resmi Permanen (*Standard Anchor Price* — Direkomendasikan)

| Tier | Pasar Indonesia (IDR) | Pasar Global (USD) | Peran Psikologis |
| :--- | :---: | :---: | :--- |
| **BASIC** | **Rp 499.000** | **$59** | *Low Anchor*: Menunjukkan harga entry, tetapi terasa kurang lengkap bagi peneliti/dosen. |
| **PLUS** *(Decoy)* | **Rp 1.099.000** | **$129** | **Umpan Decoy**: Harga sudah >2x Basic, namun selisih ke Pro sangat tipis! |
| **PRO** *(Best Value)* | **Rp 1.299.000 – Rp 1.490.000** | **$149 – $179** | **Target Utama**: Selisih hanya Rp 200rb–390rb ($20–$50) dari Plus, langsung dapat 4 modul besar ekstra + AI Roster penuh. |

#### B. Harga Peluncuran / *Early Bird* (Batch 1: 20–50 Pembeli Pertama)
Gunakan strategi *Price Anchoring* dengan mencoret harga resmi di atas untuk mengumpulkan testimoni & studi kasus pertama:

| Tier | Harga Promo Launch (IDR) | Harga Promo Launch (USD) | Catatan |
| :--- | :---: | :---: | :--- |
| **BASIC** | **Rp 399.000** | **$49** | Tetap menguntungkan, jarang dipilih. |
| **PLUS** *(Decoy)* | **Rp 849.000** | **$109** | Selisih hanya **Rp 150.000 ($20)** ke Pro! |
| **PRO** *(Early Bird)* | **Rp 999.000** *(Coret Rp 1.490.000)* | **$129** *(Coret $199)* | Angka psikologis **"Mepet 1 Juta"** yang memicu konversi cepat di Batch 1 tanpa terlihat murahan. |

### 3.3 Argumen Balik Modal (*ROI Anchoring*) untuk Halaman Penjualan
Pada harga Rp 999.000 – Rp 1.490.000 ($129–$179), calon pembeli membutuhkan pembenaran rasional sebelum transfer. Tampilkan tabel komparasi biaya tahunan ini di *Landing Page*:

* **Biaya Alat Akademik Terpisah (Langganan Bulanan):**
  * AI Research Reader (Elicit / SciSpace): ~$20/bln (±Rp 320.000/bln)
  * Cloud Storage Referensi (Zotero / Mendeley): ~$6/bln (±Rp 95.000/bln)
  * Workspace & Catatan AI (Notion Plus + AI): ~$18/bln (±Rp 285.000/bln)
  * **Total Pengeluaran SaaS:** **±Rp 700.000/bulan** (**Rp 8.400.000/tahun**).
* **Xeenaps PRO (Sekali Bayar):**
  * **Rp 1.299.000 ($149) sekali bayar** → **Balik modal dalam < 2 bulan pemakaian**, tahun ke-2 dan seterusnya **Rp 0 biaya langganan aplikasi**.

---

## 4. Strategi Add-On Sekali Bayar (Storage & AI Limit) & Mitigasi Risiko ToS

### 4.1 ⚠️ Peringatan Risiko Kritis (*Multi-Account Free Tier Farming*)
Pada arsitektur `STORAGE_QUOTA_PLAN.md` dan `aiKeyRosterService.ts`, aplikasi mendukung banyak node storage (`node-01`, `node-02`, `node-03`) dan banyak API key AI. Namun ada risiko serius yang **wajib dihindari**:

1. **Risiko Pelanggaran *Terms of Service* (ToS):** Jika Anda sebagai developer membuat puluhan/ratusan akun *free tier* Tigris/Supabase/Google AI Studio atas nama atau kartu/IP Anda sendiri lalu menjual kapasitas gratis tersebut sebagai produk "Add-On Lifetime", penyedia cloud dapat mendeteksi pola *multi-account abuse* dan melakukan **suspend massal secara mendadak**. Pembeli yang merasa sudah membeli "selamanya" akan menuntut Anda.
2. **Risiko Perubahan Kuota Penyedia AI:** Penyedia AI (Google/Groq/Cerebras) sewaktu-waktu dapat menurunkan limit RPM/RPD *free tier*. Menjanjikan "Extra AI Limit unlimited selamanya" dari API key milik Anda pribadi akan menjadi beban komplain di masa depan.

### 4.2 Solusi Aman & Legal untuk Add-On Sekali Bayar
Ubah skema dari *"menjual kuota gratisan milik developer"* menjadi **"Jasa Konfigurasi, Konektor Multi-Node, & Ekspansi Engine"** menggunakan akun cloud/provider yang **terdaftar legal atas email/kredensial user sendiri**:

1. **Add-On Storage Node (Legal & Skalabel):**
   * User memakai akun cloud pribadi mereka (misalnya **Cloudflare R2** yang memberi **10 GB gratis/bulan dengan 0 egress fee**, **Backblaze B2** yang sudah didukung tipe `'B2_S3'` di `ApiKeyManagerPage.tsx` dengan 10 GB gratis dan biaya lanjutan sangat murah ~$0.006/GB/bln, atau node Tigris terpisah milik user).
   * Anda menagih **Configuration & Activation Fee (Sekali Bayar)** untuk membuka slot node di `storage_nodes`, mengatur enkripsi AES-256-GCM, menguji koneksi presigned URL, dan mengkalibrasi *ledger* `used_bytes`.
2. **Add-On Extra AI Limit ("AI Roster Expansion Pack"):**
   * Anda menagih **Configuration Fee (Sekali Bayar)** untuk mengintegrasikan hingga **5 provider AI sekaligus** (Gemini + Groq + Cerebras + OpenRouter + Zhipu/GLM) beserta kunci API yang didaftarkan memakai akun user sendiri + tuning daftar model di `aiModelConfigService.ts`, sehingga saat 1 provider terkena limit 429, sistem langsung melakukan *failover* otomatis ke provider lain tanpa gangguan riset.

### 4.3 Daftar Harga Add-On & Upgrade (Sekali Transaksi)

| Jenis Add-On | Indonesia (IDR) | Global (USD) | Cakupan Pekerjaan Konfigurasi |
| :--- | :---: | :---: | :--- |
| **Add-On Storage Node Connector** *(per 1 Node tambahan)* | **Rp 99.000** | **$15** | Setup & enkripsi 1 node S3 baru (`node-02+`) di `storage_nodes`, verifikasi *read/write*, & kalibrasi ambang batas kuota. |
| **Paket Hemat 3 Storage Nodes** | **Rp 249.000** | **$39** | Setup 3 slot node tambahan sekaligus (siap untuk ekspansi 15–30 GB+ aset PDF/audio). |
| **Add-On AI Roster Expansion Pack** | **Rp 149.000** | **$25** | Integrasi & tes koneksi multi-provider (Gemini, Groq, Cerebras, OpenRouter, GLM) + konfigurasi *auto-failover* anti-429. |
| **Power Bundle (2 Node Storage + Full AI Roster)** | **Rp 249.000** | **$45** | Paket ekspansi penuh untuk peneliti berat / penulis disertasi. |
| **Upgrade Tier Susulan** *(mis. Basic → Plus atau Plus → Pro)* | **Selisih harga tier + Rp 100.000** *(biaya admin/re-config)* | **Selisih harga tier + $15** | *Upgrade penalty* ini sengaja dibuat agar calon pembeli lebih memilih **langsung ambil PRO di awal**. |

---

## 5. Strategi Pendapatan Bulanan (MRR) Tanpa Merusak USP

Untuk mendapatkan arus kas bulanan (*Monthly Recurring Revenue*) yang stabil **tanpa memaksa user berlangganan agar aplikasinya tetap hidup**, terapkan 4 sumber pendapatan opsional berikut:

### 5.1 "Xeenaps Care" — *Optional Update, Health & Support Pass*
* **Harga:** **Rp 25.000 – Rp 29.000/bulan** atau **Rp 249.000/tahun** *(Global: **$4/bulan** atau **$39/tahun**)*.
* **Prinsip Anti-Sandera:** Jika user tidak berlangganan (atau berhenti berlangganan), aplikasi mereka **tetap hidup selamanya** pada versi stabil saat mereka beli (*frozen version*).
* **Benefit bagi Pelanggan Care Pass:**
  1. **Always-Latest Feature & Model Updates:** Mendapat pembaruan modul baru, perbaikan prompt AI, dan *schema sync* setiap kali ada rilis versi baru.
  2. **Proactive Keep-Alive & Health Monitoring:** Pemantauan status cron ping (mencegah database Supabase auto-pause), verifikasi kesehatan node S3, dan pengingat berkala backup `.xeenaps`.
  3. **Priority WhatsApp / Discord Support:** Bantuan prioritas saat ganti HP, reset passcode (`devResetUserPassword`), atau kendala ekstraksi jurnal.

### 5.2 "Managed AI Pool" (Khusus User Non-Teknis)
* **Harga:** **Rp 39.000 – Rp 59.000/bulan** *(Global: **$5 – $8/bulan**)*.
* **Target:** Dosen atau peneliti yang sama sekali tidak mau mengurus pembuatan/tagihan API key sendiri dan butuh jaminan AI tetap lancar saat puncak penyusunan laporan/hibah.
* **Mekanisme:** Anda menyediakan *pool* API key berbayar Anda dengan pembatasan wajar per bulan (disarankan menambahkan counter kuota per-instance bila produk ini dibuka massal).

### 5.3 Monetisasi Slot `Featured / Collaboration` & `VipAdModal`
Di codebase Xeenaps sudah tertanam fitur `CollaborationMain.tsx`, `VipAdModal.tsx`, dan `landingConfigService.ts` yang mengambil konten promosi dinamis dari Google Sheet.
* **Strategi:** Begitu basis pengguna aktif mencapai **300–1.000+ akademisi**, sewakan slot *Featured Partner* secara bulanan kepada ekosistem bisnis yang sangat relevan (bukan iklan acak):
  * Jasa *proofreading / editing* manuskrip Scopus,
  * Lembaga pelatihan statistik/olah data (SPSS, SmartPLS, R, NVivo),
  * Penerbit buku ajar ber-ISBN, atau penyelenggara konferensi internasional.
* **Potensi Harga Slot:** **Rp 300.000 – Rp 1.500.000/bulan** per mitra.
* **Catatan UX:** Untuk pengguna tier **PRO**, kemas konten ini sebagai *"Academic Opportunities, Grants & Partner Perks"* yang elegan dan tidak mengganggu alur kerja.

### 5.4 Program Afiliasi / Referral Akademik
* Dengan harga Pro **Rp 1.299.000**, Anda bisa memberikan **komisi 20–25% (Rp 260.000 – Rp 325.000 per penjualan)** kepada dosen pembimbing, kreator konten skripsi/jurnal di TikTok/X, atau admin komunitas beasiswa. Ini mendorong pertumbuhan penjualan tanpa biaya iklan di muka.

---

## 6. Arsitektur Delivery Tanpa Source Code & SOP Setup Klien

### 6.1 Cara Menyerahkan Aplikasi Tanpa Membocorkan Source Code
* **Aturan Mutlak #1:** **Jangan pernah** menghubungkan repositori GitHub privat Anda ke akun Vercel milik pembeli.
* **Aturan Mutlak #2 — Gunakan Pola *Prebuilt CLI Deployment*:**
  1. Di mesin lokal/CI Anda, jalankan `vercel build --prod` untuk mengompilasi aplikasi ke folder `.vercel/output` (hasilnya berupa bundel JS minified dan fungsi serverless terkompilasi, **bukan** kode sumber `.tsx`/`.ts` mentah).
  2. Hubungkan CLI ke project Vercel milik instans klien, set Environment Variables (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `TIGRIS_*`, `APP_ACCESS_PASSCODE`, `DB_ENCRYPTION_KEY`, `CRON_SECRET`), lalu jalankan `vercel deploy --prebuilt --prod`.
  3. **Manajemen Pasca-Deploy Tanpa Sentuh Dashboard Vercel:** Karena Xeenaps sudah memiliki sistem **Developer Lock (`DEV_SECRET_SPREADSHEET_ID`)** di `api/auth/session.ts`, seluruh pengelolaan lanjutan (`access_mode`, `storage_nodes`, `app_api_keys`, `db-sync`, `devResetUserPassword`) dapat Anda lakukan langsung dari UI browser melalui menu Developer Settings.
* **Alternatif Jangka Panjang (Jika Skala >100 Klien & Care Pass Laris):**
  * Gunakan **1 Server VPS milik Anda** (misalnya Coolify/Docker seharga ~$10/bulan) untuk men-deploy build aplikasi per subdomain (`klienA.xeenaps.app`), sambil tetap meletakkan **Supabase & S3 pada akun masing-masing klien**.
  * *Keuntungan:* Source code 100% berada di infrastruktur Anda, bebas batas non-komersial Vercel Hobby, dan Anda bisa mendorong update ke seluruh pelanggan *Xeenaps Care* dengan 1 kali pipeline. *(Pastikan tidak memakai paket Vercel Hobby milik pribadi untuk menampung klien komersial).*

### 6.2 SOP Onboarding Klien (*Done-For-You Checklist* — Target 20–30 Menit/Klien)
1. Klien melakukan pembayaran & mengisi formulir onboarding singkat (Nama lengkap, email khusus ekosistem, pilihan tier, dan kode akses awal yang diinginkan).
2. Developer menyiapkan instans Supabase + menjalankan 1-klik `db-sync` untuk seluruh skema idempotent di `/database/*.sql`.
3. Developer menyiapkan bucket Tigris S3 / B2 / R2 + mendaftarkan key AI awal ke `app_api_keys`.
4. Developer mengatur `access_mode` (`basic` / `plus` / `pro`) di tabel `access` dan men-deploy build via `--prebuilt`.
5. Developer melakukan *Smoke Test* cepat (Login, Upload 1 PDF uji coba lalu hapus, Tes AI Generate, Cek Cron Ping).
6. Penyerahan paket akses kepada klien (URL Aplikasi Privat, Passcode Login + panduan ganti passcode mandiri, serta link *Interactive App Tour*).

---

## 7. Strategi Website, Promosi & Zero-Backend Interactive App Tour

### 7.1 Solusi Mencoba Full App Tour dengan Beban Server 0% (`demo.xeenaps.com`)
Kekhawatiran terbesar saat membuka demo publik adalah membengkaknya kuota Vercel, Supabase Egress, Storage S3, dan token AI. Kabar baiknya, **arsitektur Xeenaps sudah siap 90% untuk demo tanpa backend**:
* `GuidedTourContext.tsx`, `tourCatalog.ts`, `AppTourHubPage.tsx`, seluruh hook `use*TourDemo.ts`, dan `*DemoFixtures.ts` sudah memakai isolasi state `view*` dengan aset SVG/JSON inline lokal.

**Blueprint Teknis `VITE_PUBLIC_DEMO_MODE=true` (Static Sandbox):**
1. Buat mode build khusus ketika `import.meta.env.VITE_PUBLIC_DEMO_MODE === 'true'`, lalu host hasil static `dist/` ke **Cloudflare Pages** (gratis dengan **unlimited bandwidth**) di subdomain seperti `demo.xeenaps.com`.
2. **Perilaku saat Demo Mode aktif:**
   * **Bypass Login & API Auth:** Langsung masuk ke aplikasi tanpa memanggil `/api/auth/session`.
   * **Fixture-First Data Layer:** Seluruh fetch awal di `App.tsx` langsung mengembalikan data sampel dari `*DemoFixtures.ts` di memori browser (**0 request ke Supabase & S3**).
   * **Tier Preview Switcher:** Sediakan kontrol mengambang kecil (*Preview Tier: Basic / Plus / Pro*) agar calon pembeli bisa melihat langsung layar terkunci di `Basic`/`Plus` serta mencoba tombol **"Tour"** di `AccessModeRouteGuard`.
   * **Mutation Guard:** Tombol simpan/hapus/AI di luar tur menampilkan modal ramah: *"Anda sedang berada di Interactive Demo (Zero-Server Mode). Miliki Workspace Pribadi Anda untuk mengaktifkan Cloud Storage & AI Engine."* beserta tombol ke halaman harga.
3. **Dampak Infrastruktur:** Walau demo diakses 100.000 pengunjung sekaligus saat konten viral, beban ke Vercel, Supabase, Tigris S3, dan AI API Anda tetap **0**.

### 7.2 Struktur Website Landing Page (`xeenaps.com`)
Karena harga Pro berada di kisaran **Rp 999.000 – Rp 1.490.000 ($129–$179)**, website harus memancarkan kredibilitas tinggi:
1. **Hero Section:**
   * Headline jelas: *"Satu Workspace Akademik & Riset Seumur Hidup. Tanpa Langganan Bulanan, 100% Data Milik Anda."*
   * 2 CTA utama: **[Coba Live App Tour (Tanpa Daftar)]** → `demo.xeenaps.com/app-tour`, dan **[Pilih Paket Workspace]** → *Pricing Table*.
2. **Interactive Cost Calculator:** Perbandingan visual pengeluaran tahunan SaaS konvensional (~Rp 8,4 jt/thn) vs sekali bayar Xeenaps Pro.
3. **Showcase Modul Berbasis Hasil Kerja:** Tampilkan video pendek / GIF nyata untuk alur *PRISMA Literature Review Matrix*, *Question Bank CBT Focus Mode*, *Rekap BKD Dosen*, dan *CV Generator A4 Exact PDF*.
4. **Pricing Table dengan Decoy:** Sorot paket **PRO** secara visual (*Best Value*), letakkan **PLUS** tepat di sebelahnya dengan jarak harga tipis, dan sediakan opsi pembayaran lengkap (QRIS, Virtual Account, Kartu Kredit/PayLater untuk cicilan).
5. **Garansi & Transparansi:** Jelaskan apa yang klien dapatkan (akses privat seumur hidup atas instans v2 saat pembelian, data tersimpan di akun database/storage milik klien sendiri, plus opsi *Xeenaps Care* untuk pembaruan fitur).

### 7.3 Kanal Promosi Prioritas
* **Pasar Indonesia:**
  * **TikTok / Instagram Reels / YouTube Shorts (Video Demo 45 detik berbasis masalah spesifik):**
    * *"Cara bikin matriks Literature Review PRISMA dari 20 PDF tanpa langganan Elicit."*
    * *"Dosen wajib tahu: kelola jadwal ajar & ekspor rekap BKD otomatis."*
    * *"Cara ubah PDF materi kuliah jadi soal ujian & simulasi CBT."*
  * **Komunitas & Afiliasi:** Kolaborasi dengan kreator edukasi skripsi/tesis/Scopus, grup dosen muda, dan komunitas penerima beasiswa (LPDP/BPI) dengan sistem kode kupon afiliasi.
* **Pasar Global:**
  * **Product Hunt & Hacker News (*Show HN*):** Tonjolkan sudut pandang teknis *"Self-Hosted Academic OS with Zero-Backend Interactive Tour"*.
  * **Reddit (`r/PhD`, `r/GradSchool`, `r/PKMS`, `r/ObsidianMD`, `r/Zotero`, `r/MedicalSchool`):** Bagikan studi kasus alur kerja riset (manajemen PDF + *Verbatim Quote* + PRISMA) lalu cantumkan link `demo.xeenaps.com` agar pembaca bisa langsung mencoba tanpa registrasi.

---

## 8. Simulasi Unit Economics & Roadmap Peluncuran Bertahap

### 8.1 Simulasi Proyeksi Pendapatan (Ilustrasi Konservatif)

| Fase | Target Penjualan | Harga Rata-Rata (Dominan PRO) | Pendapatan Kotor Utama | Tambahan Add-On & Care Pass | Estimasi Total |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Fase 1: Early Bird (Bulan 1)** | 20 klien ID + 5 klien Global | Rp 999rb / $129 | Rp 19,98 jt + ~$645 (~Rp 10,3 jt) | ~Rp 2 jt (Add-On) | **± Rp 32.000.000** |
| **Fase 2: Harga Normal + Afiliasi (Bulan 2–3)** | 35 klien/bln *(campuran ID & Global)* | Rp 1,29 jt / $149 | ± Rp 48 jt *(setelah potong komisi afiliasi 25% pada sebagian order)* | ~Rp 5 jt Add-On + Rp 1,5 jt Care Pass | **± Rp 45 – 55 jt / bln** |
| **Fase 3: Skala Ekosistem (Bulan 6+, 200+ User Aktif)** | 40 klien baru/bln | Rp 1,35 jt / $159 | ± Rp 55 jt | 100 user *Care Pass* (~Rp 2,9 jt/bln) + 2–3 *Sponsor Collaboration* (~Rp 2,5 jt/bln) + Add-On (~Rp 5 jt/bln) | **MRR Dasar ~Rp 5,4 jt/bln** + Penjualan Baru **~Rp 60 jt/bln** |

### 8.2 Urutan Eksekusi yang Disarankan
1. **Tahap 1 (Teknis Demo & Payment):** Bangun mode `VITE_PUBLIC_DEMO_MODE=true` dan deploy ke Cloudflare Pages (`demo.xeenaps.com`) agar seluruh *App Tour* bisa dicoba gratis tanpa membebani server.
2. **Tahap 2 (Landing Page & Payment Gateway):** Siapkan landing page + formulir onboarding otomatis + payment gateway (support QRIS, VA, PayLater untuk ID; LemonSqueezy / Paddle / Gumroad / Stripe untuk Global).
3. **Tahap 3 (Batch 1 Early Bird — 20 Pembeli Pertama):** Buka harga *Early Bird* **Rp 999.000 / $129** khusus untuk menguji SOP setup, mengumpulkan 10–15 testimoni video/teks dari dosen dan mahasiswa S2/S3, serta menyempurnakan materi promosi.
4. **Tahap 4 (Aktivasi Harga Resmi & Afiliasi):** Naikkan harga ke **Rp 1.299.000–Rp 1.490.000 / $149–$179**, aktifkan program afiliasi 25% untuk kreator akademik, dan tawarkan *Xeenaps Care Pass* sebagai perpanjangan opsional.
