<script setup>
import CategoryFilterChips from './CategoryFilterChips.vue'
import { cities, priceRanges } from '../data/destinations'

const search = defineModel('search', { type: String, default: '' })
const city = defineModel('city', { type: String, default: '' })
const category = defineModel('category', { type: String, default: '' })
const price = defineModel('price', { type: String, default: '' })

const emit = defineEmits(['reset'])
</script>

<template>
  <div class="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
    <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_200px_230px]">
      <label class="flex flex-col gap-1 sm:col-span-2 lg:col-span-1">
        <span class="text-xs font-semibold text-slate-500">
          <i class="fa-solid fa-magnifying-glass mr-1"></i> Cari
        </span>
        <input v-model="search" type="search" class="input" placeholder="Nama, alamat, atau deskripsi..." />
      </label>

      <label class="flex flex-col gap-1">
        <span class="text-xs font-semibold text-slate-500">
          <i class="fa-solid fa-city mr-1"></i> Kota
        </span>
        <select v-model="city" class="input">
          <option value="">Semua Kota</option>
          <option v-for="item in cities" :key="item" :value="item">{{ item }}</option>
        </select>
      </label>

      <label class="flex flex-col gap-1">
        <span class="text-xs font-semibold text-slate-500">
          <i class="fa-solid fa-ticket mr-1"></i> Rentang Harga Tiket
        </span>
        <select v-model="price" class="input">
          <option v-for="item in priceRanges" :key="item.value" :value="item.value">{{ item.label }}</option>
        </select>
      </label>
    </div>

    <CategoryFilterChips v-model="category" />

    <button type="button" class="self-start text-sm font-semibold text-teal-700 hover:underline" @click="emit('reset')">
      <i class="fa-solid fa-rotate-left mr-1"></i> Reset filter
    </button>
  </div>
</template>
