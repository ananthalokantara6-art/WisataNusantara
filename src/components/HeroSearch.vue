<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { cities } from '../data/destinations'

const router = useRouter()
const keyword = ref('')
const city = ref('')
const quickPicks = ['Pantai', 'Pegunungan', 'Mall', 'Wisata Budaya', 'Taman Hiburan']

function submitSearch() {
  const query = {}
  if (keyword.value.trim()) query.q = keyword.value.trim()
  if (city.value) query.kota = city.value
  router.push({ path: '/destinasi', query })
}
</script>

<template>
  <section class="relative overflow-hidden bg-teal-900">
    <img src="/images/bromo.svg" alt="" class="absolute inset-0 h-full w-full object-cover opacity-40" />
    <div class="container-page relative flex flex-col items-center py-16 text-center sm:py-24">
      <h1 class="max-w-3xl text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
        Temukan tempat wisata untuk liburan berikutnya
      </h1>
      <p class="mt-4 max-w-xl text-teal-50">
        Cari destinasi, cek harga tiket, dan lihat alamat lengkapnya di berbagai kota Indonesia.
      </p>

      <form
        class="mt-8 grid w-full max-w-3xl gap-3 rounded-2xl bg-white p-3 shadow-xl md:grid-cols-[1fr_200px_auto]"
        @submit.prevent="submitSearch"
      >
        <label class="relative">
          <span class="sr-only">Cari tempat wisata</span>
          <i class="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>
          <input v-model="keyword" type="search" class="input pl-11" placeholder="Nama tempat atau alamat..." />
        </label>
        <select v-model="city" class="input" aria-label="Pilih kota">
          <option value="">Semua Kota</option>
          <option v-for="item in cities" :key="item" :value="item">{{ item }}</option>
        </select>
        <button type="submit" class="btn-primary">
          <i class="fa-solid fa-magnifying-glass"></i> Cari
        </button>
      </form>

      <div class="mt-5 flex flex-wrap items-center justify-center gap-2">
        <span class="text-sm text-teal-100">Pilihan cepat:</span>
        <router-link
          v-for="item in quickPicks"
          :key="item"
          :to="{ path: '/destinasi', query: { kategori: item } }"
          class="rounded-full border border-white/50 px-3 py-1 text-sm text-white hover:bg-white hover:text-teal-900"
        >
          {{ item }}
        </router-link>
      </div>
    </div>
  </section>
</template>
