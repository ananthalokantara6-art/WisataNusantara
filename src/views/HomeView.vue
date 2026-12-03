<script setup>
import { ref } from 'vue'
import HeroSearch from '../components/HeroSearch.vue'
import DestinationCard from '../components/DestinationCard.vue'
import DestinationModal from '../components/DestinationModal.vue'
import { categories, cities, destinations } from '../data/destinations'

const featured = destinations.filter((d) => d.unggulan).slice(0, 6)
const selected = ref(null)

const stats = [
  { angka: destinations.length, label: 'Destinasi', ikon: 'fa-map-location-dot' },
  { angka: cities.length, label: 'Kota', ikon: 'fa-city' },
  { angka: categories.length, label: 'Kategori', ikon: 'fa-layer-group' }
]
</script>

<template>
  <div>
    <HeroSearch />

    <section class="container-page grid grid-cols-3 gap-3 py-8">
      <div v-for="item in stats" :key="item.label" class="flex flex-col items-center rounded-2xl bg-white p-4 shadow-sm">
        <i class="fa-solid text-xl text-amber-500" :class="item.ikon"></i>
        <p class="mt-1 text-2xl font-bold text-teal-800">{{ item.angka }}</p>
        <p class="text-sm text-slate-500">{{ item.label }}</p>
      </div>
    </section>

    <section class="container-page">
      <div class="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 class="text-2xl font-bold">Rekomendasi Destinasi Unggulan</h2>
          <p class="text-slate-500">Pilihan favorit untuk masuk daftar liburan Anda.</p>
        </div>
        <router-link to="/destinasi" class="font-semibold text-teal-700 hover:underline">
          Lihat semua <i class="fa-solid fa-arrow-right"></i>
        </router-link>
      </div>
      <div class="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <DestinationCard v-for="item in featured" :key="item.id" :destination="item" @preview="selected = $event" />
      </div>
    </section>

    <DestinationModal :destination="selected" @close="selected = null" />
  </div>
</template>
