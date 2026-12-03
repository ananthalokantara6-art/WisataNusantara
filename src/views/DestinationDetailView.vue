<script setup>
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import DestinationCard from '../components/DestinationCard.vue'
import DestinationModal from '../components/DestinationModal.vue'
import { destinations, formatHarga } from '../data/destinations'

const route = useRoute()
const router = useRouter()
const selected = ref(null)

const destination = computed(() => destinations.find((d) => d.id === Number(route.params.id)))

const related = computed(() => {
  const current = destination.value
  if (!current) return []
  return destinations
    .filter((d) => d.id !== current.id && (d.kota === current.kota || d.kategori === current.kategori))
    .slice(0, 3)
})

const mapsUrl = computed(() =>
  destination.value
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(destination.value.nama + ' ' + destination.value.alamat)}`
    : ''
)

function goBack() {
  if (window.history.state?.back) router.back()
  else router.push('/destinasi')
}
</script>

<template>
  <div class="container-page py-8">
    <template v-if="destination">
      <button type="button" class="font-semibold text-teal-700 hover:underline" @click="goBack">
        <i class="fa-solid fa-arrow-left mr-1"></i> Kembali
      </button>

      <img :src="destination.gambar" :alt="`Ilustrasi ${destination.nama}`" class="mt-4 h-56 w-full rounded-2xl object-cover sm:h-80 lg:h-96" />

      <div class="mt-6 grid gap-8 lg:grid-cols-3">
        <section class="lg:col-span-2">
          <div class="flex flex-wrap gap-2 text-sm font-semibold">
            <span class="rounded-full bg-teal-100 px-3 py-1 text-teal-800"><i class="fa-solid fa-tag mr-1"></i>{{ destination.kategori }}</span>
            <span class="rounded-full bg-amber-100 px-3 py-1 text-amber-800"><i class="fa-solid fa-city mr-1"></i>{{ destination.kota }}</span>
            <span class="rounded-full bg-slate-200 px-3 py-1"><i class="fa-solid fa-star mr-1 text-amber-500"></i>{{ destination.rating }}</span>
          </div>
          <h1 class="mt-3 text-3xl font-bold sm:text-4xl">{{ destination.nama }}</h1>
          <h2 class="mt-6 text-xl font-bold">Deskripsi</h2>
          <p class="mt-2 leading-relaxed text-slate-600">{{ destination.deskripsi }}</p>
        </section>

        <aside class="flex h-fit flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div>
            <p class="text-sm text-slate-500"><i class="fa-solid fa-ticket mr-2 text-amber-500"></i>Harga Tiket Masuk</p>
            <p class="text-2xl font-bold text-teal-800">{{ formatHarga(destination.harga) }}</p>
          </div>
          <div>
            <p class="text-sm text-slate-500"><i class="fa-solid fa-clock mr-2 text-sky-600"></i>Jam Buka</p>
            <p class="font-medium">{{ destination.jamBuka }}</p>
          </div>
          <div>
            <p class="text-sm text-slate-500"><i class="fa-solid fa-city mr-2 text-violet-600"></i>Kota</p>
            <p class="font-medium">{{ destination.kota }}</p>
          </div>
          <div>
            <p class="text-sm text-slate-500"><i class="fa-solid fa-location-dot mr-2 text-rose-500"></i>Alamat Lengkap</p>
            <p class="font-medium">{{ destination.alamat }}</p>
          </div>
          <a :href="mapsUrl" target="_blank" rel="noopener noreferrer" class="btn-primary">
            <i class="fa-solid fa-map"></i> Buka di Google Maps
          </a>
        </aside>
      </div>

      <section v-if="related.length" class="mt-12">
        <h2 class="text-2xl font-bold">Destinasi Terkait</h2>
        <div class="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <DestinationCard v-for="item in related" :key="item.id" :destination="item" @preview="selected = $event" />
        </div>
      </section>
    </template>

    <div v-else class="py-20 text-center">
      <i class="fa-solid fa-circle-exclamation text-4xl text-amber-500"></i>
      <h1 class="mt-4 text-2xl font-bold">Destinasi tidak ditemukan</h1>
      <router-link to="/destinasi" class="btn-primary mt-6">Kembali ke Daftar Wisata</router-link>
    </div>

    <DestinationModal :destination="selected" @close="selected = null" />
  </div>
</template>
