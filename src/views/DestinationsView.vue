<script setup>
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import SearchFilterBar from '../components/SearchFilterBar.vue'
import DestinationCard from '../components/DestinationCard.vue'
import DestinationModal from '../components/DestinationModal.vue'
import { destinations, priceRanges } from '../data/destinations'

const route = useRoute()
const router = useRouter()
const selected = ref(null)

// Filter disimpan di URL (?q=&kota=&kategori=&harga=) agar bisa dibagikan
// dan tetap ada saat pengguna kembali dari halaman detail.
function queryParam(key) {
  return computed({
    get: () => String(route.query[key] ?? ''),
    set: (value) => {
      const query = { ...route.query, [key]: value || undefined }
      router.replace({ query })
    }
  })
}

const search = queryParam('q')
const city = queryParam('kota')
const category = queryParam('kategori')
const price = queryParam('harga')

const filtered = computed(() => {
  const keyword = search.value.trim().toLowerCase()
  const range = priceRanges.find((r) => r.value === price.value) ?? priceRanges[0]

  return destinations.filter((d) => {
    const matchKeyword = [d.nama, d.alamat, d.deskripsi].some((text) => text.toLowerCase().includes(keyword))
    const matchCity = !city.value || d.kota === city.value
    const matchCategory = !category.value || d.kategori === category.value
    const matchPrice = d.harga >= range.min && d.harga <= range.max
    return matchKeyword && matchCity && matchCategory && matchPrice
  })
})

function resetFilters() {
  router.replace({ query: {} })
}
</script>

<template>
  <div class="container-page py-8">
    <h1 class="text-3xl font-bold">Daftar Tempat Wisata</h1>
    <p class="mt-1 text-slate-500">Gabungkan pencarian, kota, kategori, dan harga tiket.</p>

    <SearchFilterBar
      v-model:search="search"
      v-model:city="city"
      v-model:category="category"
      v-model:price="price"
      class="mt-6"
      @reset="resetFilters"
    />

    <p class="mt-6 text-sm text-slate-500" aria-live="polite">Menampilkan {{ filtered.length }} destinasi</p>

    <div v-if="filtered.length" class="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <DestinationCard v-for="item in filtered" :key="item.id" :destination="item" @preview="selected = $event" />
    </div>

    <div v-else class="mt-4 flex flex-col items-center rounded-2xl border-2 border-dashed border-slate-300 bg-white px-4 py-16 text-center">
      <i class="fa-solid fa-map-location-dot text-4xl text-slate-300"></i>
      <h2 class="mt-4 text-lg font-bold">Tempat wisata tidak ditemukan</h2>
      <p class="mt-1 text-sm text-slate-500">Coba kata kunci lain atau longgarkan filter Anda.</p>
      <button type="button" class="btn-primary mt-5" @click="resetFilters">Reset filter</button>
    </div>

    <DestinationModal :destination="selected" @close="selected = null" />
  </div>
</template>
