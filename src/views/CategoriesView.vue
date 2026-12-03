<script setup>
import { computed, ref } from 'vue'
import CategoryFilterChips from '../components/CategoryFilterChips.vue'
import DestinationCard from '../components/DestinationCard.vue'
import DestinationModal from '../components/DestinationModal.vue'
import { categories, destinations } from '../data/destinations'

const active = ref('')
const selected = ref(null)

const countByCategory = (name) => destinations.filter((d) => d.kategori === name).length

const filtered = computed(() =>
  active.value ? destinations.filter((d) => d.kategori === active.value) : destinations
)
</script>

<template>
  <div class="container-page py-8">
    <h1 class="text-3xl font-bold">Eksplorasi Kategori</h1>
    <p class="mt-1 text-slate-500">Pilih jenis liburan yang Anda inginkan.</p>

    <div class="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
      <button
        v-for="item in categories"
        :key="item.nama"
        type="button"
        class="flex flex-col items-start gap-2 rounded-2xl border bg-white p-4 text-left shadow-sm transition hover:border-teal-600"
        :class="active === item.nama ? 'border-teal-700 ring-2 ring-teal-200' : 'border-slate-200'"
        @click="active = item.nama"
      >
        <i class="fa-solid text-3xl text-teal-700" :class="item.ikon"></i>
        <span class="font-bold">{{ item.nama }}</span>
        <span class="text-sm text-slate-500">{{ item.deskripsi }}</span>
        <span class="mt-auto text-xs font-semibold text-amber-700">{{ countByCategory(item.nama) }} destinasi</span>
      </button>
    </div>

    <CategoryFilterChips v-model="active" class="mt-8" />

    <h2 class="mt-6 text-2xl font-bold">{{ active || 'Semua Kategori' }}</h2>
    <div v-if="filtered.length" class="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      <DestinationCard v-for="item in filtered" :key="item.id" :destination="item" @preview="selected = $event" />
    </div>
    <p v-else class="mt-4 text-slate-500">Belum ada destinasi pada kategori ini.</p>

    <DestinationModal :destination="selected" @close="selected = null" />
  </div>
</template>
