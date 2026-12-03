<script setup>
import SuggestionForm from '../components/SuggestionForm.vue'

const features = [
  { ikon: 'fa-magnifying-glass', teks: 'Cari wisata berdasarkan nama, alamat, atau deskripsi' },
  { ikon: 'fa-city', teks: 'Pilih lokasi wisata berdasarkan kota' },
  { ikon: 'fa-ticket', teks: 'Lihat harga tiket dan pilih rentang harga' },
  { ikon: 'fa-circle-info', teks: 'Baca informasi lengkap tiap tempat wisata' }
]
</script>

<template>
  <div class="container-page grid gap-8 py-8 lg:grid-cols-5">
    <section class="lg:col-span-2">
      <h1 class="text-3xl font-bold">Tentang & Kontak</h1>
      <p class="mt-3 leading-relaxed text-slate-600">
        WisataNusantara membantu wisatawan menemukan informasi tempat pariwisata di berbagai kota di Indonesia.
        Data pada website ini adalah data contoh untuk keperluan tugas.
      </p>
      <ul class="mt-6 flex flex-col gap-3">
        <li v-for="item in features" :key="item.teks" class="flex items-center gap-3 rounded-xl bg-white p-3 shadow-sm">
          <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal-100 text-teal-800">
            <i class="fa-solid" :class="item.ikon"></i>
          </span>
          <span class="text-sm">{{ item.teks }}</span>
        </li>
      </ul>
    </section>

    <section class="lg:col-span-3">
      <h2 class="mb-4 text-xl font-bold">Kirim Saran atau Pesan</h2>
      <SuggestionForm />
    </section>
  </div>
</template>
