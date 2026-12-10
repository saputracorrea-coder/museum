# Museum Virtual Perang Dunia 1 (1914–1918)

Museum virtual interaktif yang menghadirkan dokumentasi visual Perang Dunia Pertama melalui pengalaman **Tur VR 360°**. Dibangun dengan Next.js 14, React 18, dan Tailwind CSS.

## Fitur

- **22 pameran** dalam 6 kategori: Perang Parit, Infanteri & Prajurit, Artileri & Tank, Pesawat & Udara, Kavaleri, Peringatan & Damai
- **VR Tour Viewer** immersive dengan:
  - Hotspot navigasi antar sudut pameran
  - Tombol STORYLINE (dropdown daftar sudut)
  - Zoom +/− dan pan/seret gambar
  - Gallery thumbnail strip
  - Loading animation & intro PLAY overlay
- **Filter kategori** dan **pencarian** pameran
- **Linimasa 1914–1918** dengan milestone historis
- **Quote** "In Flanders Fields" oleh John McCrae
- Estetika museum vintage (parchment cream, khaki militer, brass emas, blood merah)

## Teknologi

- [Next.js 14](https://nextjs.org/) (App Router)
- [React 18](https://react.dev/)
- [Tailwind CSS 3](https://tailwindcss.com/)
- [TypeScript 5](https://www.typescriptlang.org/)
- Google Fonts: Playfair Display, Inter, Roboto Slab

## Struktur Project

```
ww1-museum/
├── app/
│   ├── components/
│   │   ├── Header.tsx          # Header minimalis + nav
│   │   ├── Footer.tsx          # Footer dengan kontak & tautan
│   │   ├── ExhibitCard.tsx     # Kartu galeri (image + badge + judul)
│   │   ├── CategoryFilter.tsx  # Filter kategori horizontal
│   │   └── ExhibitViewer.tsx   # VR tour viewer (hotspot, storyline, zoom)
│   ├── data/
│   │   └── exhibits.ts         # Data 22 pameran + tipe TypeScript
│   ├── exhibit/[id]/
│   │   └── page.tsx            # Halaman detail per pameran
│   ├── globals.css             # Tailwind + animasi VR tour
│   ├── layout.tsx              # Root layout & metadata
│   └── page.tsx                # Halaman utama (galeri + linimasa)
├── public/
│   └── images/                 # 23 gambar WW1 (3 user + 20 hasil pencarian)
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## Cara Menjalankan

### Prasyarat
- Node.js 18.17 atau lebih baru
- npm 9+ atau yarn atau pnpm

### Instalasi

```bash
# Clone repository
git clone https://github.com/USERNAME/ww1-museum.git
cd ww1-museum

# Install dependencies
npm install
```

### Development

```bash
# Jalankan dev server
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

### Build Production

```bash
# Build untuk production
npm run build

# Jalankan production server
npm run start
```

## Deployment

### Vercel (Direkomendasikan)

1. Push project ke GitHub
2. Buka [vercel.com](https://vercel.com) dan import repository
3. Vercel akan otomatis mendeteksi Next.js dan melakukan deploy
4. Selesai — situs online di `https://ww1-museum.vercel.app`

### Netlify

1. Push ke GitHub
2. Buat site baru di [netlify.com](https://netlify.com) dan connect repository
3. Build command: `npm run build`
4. Publish directory: `.next`
5. Deploy

### GitHub Pages

Untuk GitHub Pages, perlu konfigurasi tambahan:

1. Edit `next.config.js`:
   ```js
   const nextConfig = {
     output: 'export',
     basePath: '/REPO-NAME',
     images: { unoptimized: true }
   };
   ```
2. Build: `npm run build` (akan menghasilkan folder `out/`)
3. Push folder `out/` ke branch `gh-pages` atau gunakan GitHub Actions

## Kategori Pameran

| Kategori | Jumlah | Contoh |
|---|---|---|
| Perang Parit | 4 | Going Over the Top (Somme 1916) |
| Infanteri & Prajurit | 4 | Barisan Infanteri Menuju Front |
| Artileri & Tank | 4 | Tank Mark IV (Cambrai 1917) |
| Pesawat & Udara | 3 | Pesawat Biplane Tempur |
| Kavaleri | 3 | Kavaleri Berbaris (Timur Tengah) |
| Peringatan & Damai | 4 | Gencatan Senjata 11 Nov 1918 |

## Sumber Gambar

- 3 gambar diunggah oleh pengguna (parit, tank Mark IV, perayaan Armistice 1918)
- 20 gambar tambahan diperoleh melalui layanan pencarian gambar ZAI untuk dokumentasi visual WW1

## Tujuan

Project ini dibuat untuk **tujuan pendidikan sejarah**. Mengenang, belajar, dan mendamaikan.

## Lisensi

[MIT](LICENSE) — bebas digunakan, dimodifikasi, dan didistribusikan untuk tujuan pendidikan.

---

© 2026 Museum Virtual Perang Dunia 1. Mengenang · Belajar · Mendamaikan.
