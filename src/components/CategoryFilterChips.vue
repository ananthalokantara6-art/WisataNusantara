<script setup>
import { categories } from '../data/destinations'

defineProps({
  modelValue: { type: String, default: '' }
})
const emit = defineEmits(['update:modelValue'])

const chips = [
  { nama: 'Semua', value: '', ikon: 'fa-border-all' },
  ...categories.map((c) => ({ nama: c.nama, value: c.nama, ikon: c.ikon }))
]
</script>

<template>
  <div class="flex flex-wrap gap-2" role="group" aria-label="Filter kategori">
    <button
      v-for="chip in chips"
      :key="chip.nama"
      type="button"
      class="flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition"
      :class="modelValue === chip.value
        ? 'border-teal-700 bg-teal-700 text-white'
        : 'border-slate-300 bg-white text-slate-600 hover:border-teal-600 hover:text-teal-700'"
      :aria-pressed="modelValue === chip.value"
      @click="emit('update:modelValue', chip.value)"
    >
      <i class="fa-solid" :class="chip.ikon"></i>
      {{ chip.nama }}
    </button>
  </div>
</template>
