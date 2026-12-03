# WisataNusantara

Website pencarian dan informasi tempat pariwisata (Vue 3, Vite, Tailwind CSS v4, Vue Router, Font Awesome).

## Cara Menjalankan
Syarat: Node.js 20.19+ atau 22.12+ (cek dengan `node -v`).

    npm install
    npm run dev

Buka http://localhost:5173

Build produksi: `npm run build` lalu `npm run preview`.

## Struktur Folder

    wisata-nusantara/
    ├── index.html
    ├── package.json
    ├── package-lock.json
    ├── vite.config.js          # plugin Vue + Tailwind
    ├── public/images/          # ilustrasi SVG lokal
    └── src/
        ├── main.js
        ├── App.vue
        ├── assets/main.css
        ├── router/index.js
        ├── data/destinations.js
        ├── components/
        │   ├── Navbar.vue
        │   ├── Footer.vue
        │   ├── HeroSearch.vue
        │   ├── SearchFilterBar.vue
        │   ├── CategoryFilterChips.vue
        │   ├── DestinationCard.vue
        │   ├── DestinationModal.vue
        │   └── SuggestionForm.vue
        └── views/
            ├── HomeView.vue
            ├── DestinationsView.vue
            ├── DestinationDetailView.vue
            ├── CategoriesView.vue
            ├── ContactView.vue
            └── NotFoundView.vue

## Pemenuhan Spesifikasi

| Syarat | Implementasi |
|---|---|
| Vue 3 Composition API | Semua file .vue memakai `<script setup>` |
| Tailwind CSS | Instalasi npm (`@tailwindcss/vite`), tanpa `tailwind.config.js` karena memakai v4 |
| Layout | Flexbox dan Grid, tanpa `<table>` |
| Routing | `/`, `/destinasi`, `/destinasi/:id`, `/kategori`, `/kontak`, ditambah halaman 404 |
| Komponen | 8 komponen di `src/components` |
| Responsif | Breakpoint `sm:`, `md:`, `lg:` dan hamburger menu |
| Interaktif | Filter real-time (`computed`), modal, form dengan validasi dan notifikasi |
| Aset | Font Awesome dan ilustrasi SVG lokal |

## Pemetaan Use Case

| Use case | Fitur |
|---|---|
| Mencari tempat wisata | Kotak search di Home dan Daftar Wisata |
| Melihat harga tiket | Kartu, modal, halaman detail |
| Memilih range harga tiket | Dropdown "Rentang Harga Tiket" |
| Memilih lokasi wisata | Dropdown kota |
| Melihat informasi tempat wisata | Modal dan halaman detail |

## Catatan
- Harga tiket, jam buka, rating, dan alamat adalah data contoh; verifikasi sebelum dipakai sebagai informasi nyata.
- Form hanya simulasi (tidak ada backend).
