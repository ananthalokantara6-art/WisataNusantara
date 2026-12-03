<script setup>
import { formatHarga } from '../data/destinations'

defineProps({
  destination: { type: Object, required: true }
})
const emit = defineEmits(['preview'])
</script>

<template>
  <article class="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
    <img :src="destination.gambar" :alt="`Ilustrasi ${destination.nama}`" class="h-48 w-full object-cover" loading="lazy" />

    <div class="flex flex-1 flex-col gap-3 p-4">
      <div class="flex flex-wrap gap-2 text-xs font-semibold">
        <span class="rounded-full bg-teal-100 px-3 py-1 text-teal-800">
          <i class="fa-solid fa-tag mr-1"></i>{{ destination.kategori }}
        </span>
        <span class="rounded-full bg-amber-100 px-3 py-1 text-amber-800">
          <i class="fa-solid fa-city mr-1"></i>{{ destination.kota }}
        </span>
      </div>

      <div class="flex items-start justify-between gap-2">
        <h3 class="text-lg font-bold">
          <router-link :to="`/destinasi/${destination.id}`" class="hover:text-teal-700">{{ destination.nama }}</router-link>
        </h3>
        <span class="flex items-center gap-1 text-sm font-semibold">
          <i class="fa-solid fa-star text-amber-400"></i>{{ destination.rating }}
        </span>
      </div>

      <p class="text-sm text-slate-600">{{ destination.ringkasan }}</p>
      <p class="flex gap-2 text-sm text-slate-500">
        <i class="fa-solid fa-location-dot mt-1 text-rose-500"></i>
        <span class="line-clamp-2">{{ destination.alamat }}</span>
      </p>

      <div class="mt-auto flex items-center justify-between border-t border-slate-100 pt-3">
        <div>
          <p class="text-xs text-slate-500">Tiket masuk</p>
          <p class="font-bold" :class="destination.harga === 0 ? 'text-emerald-600' : 'text-teal-800'">
            <i class="fa-solid fa-ticket mr-1"></i>{{ formatHarga(destination.harga) }}
          </p>
        </div>
        <button type="button" class="btn-primary !px-4 !py-2" @click="emit('preview', destination)">
          <i class="fa-solid fa-eye"></i> Lihat Detail
        </button>
      </div>
    </div>
  </article>
</template>
