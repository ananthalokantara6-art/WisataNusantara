<script setup>
import { categories } from '../data/destinations'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="mt-16 bg-slate-900 text-slate-300">
    <div class="container-page grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-3">
      <div>
        <h2 class="flex items-center gap-2 text-lg font-bold text-white">
          <i class="fa-solid fa-compass text-amber-400"></i> WisataNusantara
        </h2>
        <p class="mt-3 text-sm leading-relaxed">
          Direktori pencarian dan informasi tempat pariwisata di berbagai kota di Indonesia.
        </p>
      </div>

      <div>
        <h3 class="font-semibold text-white">Kategori Populer</h3>
        <ul class="mt-3 grid grid-cols-2 gap-2 text-sm">
          <li v-for="item in categories" :key="item.nama">
            <router-link :to="{ path: '/destinasi', query: { kategori: item.nama } }" class="hover:text-amber-300">
              {{ item.nama }}
            </router-link>
          </li>
        </ul>
      </div>

      <div>
        <h3 class="font-semibold text-white">Hubungi Kami</h3>
        <ul class="mt-3 space-y-2 text-sm">
          <li><i class="fa-solid fa-location-dot mr-2 w-4"></i> Balikpapan, Kalimantan Timur</li>
          <li><i class="fa-solid fa-envelope mr-2 w-4"></i> halo@wisatanusantara.example</li>
          <li>
            <router-link to="/kontak" class="hover:text-amber-300">
              <i class="fa-solid fa-paper-plane mr-2 w-4"></i> Kirim saran tempat wisata
            </router-link>
          </li>
        </ul>
      </div>
    </div>
    <p class="border-t border-slate-800 py-4 text-center text-xs text-slate-400">
      &copy; {{ year }} WisataNusantara. Dibuat untuk tugas Desain Web.
    </p>
  </footer>
</template>
