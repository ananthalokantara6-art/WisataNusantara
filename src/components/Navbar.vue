<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const isOpen = ref(false)

const links = [
  { to: '/', label: 'Beranda', icon: 'fa-house' },
  { to: '/destinasi', label: 'Daftar Wisata', icon: 'fa-map-location-dot' },
  { to: '/kategori', label: 'Kategori', icon: 'fa-layer-group' },
  { to: '/kontak', label: 'Tentang & Kontak', icon: 'fa-envelope' }
]

// Menu tetap aktif saat membuka halaman turunan, misalnya /destinasi/3
function isActive(path) {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path)
}

watch(() => route.fullPath, () => (isOpen.value = false))
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
    <nav class="container-page flex h-16 items-center justify-between">
      <router-link to="/" class="flex items-center gap-2 text-lg font-bold text-teal-800">
        <i class="fa-solid fa-compass text-2xl text-amber-500"></i>
        WisataNusantara
      </router-link>

      <ul class="hidden items-center gap-1 md:flex">
        <li v-for="link in links" :key="link.to">
          <router-link
            :to="link.to"
            class="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition"
            :class="isActive(link.to) ? 'bg-teal-700 text-white' : 'text-slate-600 hover:bg-teal-50 hover:text-teal-800'"
          >
            <i class="fa-solid" :class="link.icon"></i>
            {{ link.label }}
          </router-link>
        </li>
      </ul>

      <button
        type="button"
        class="rounded-lg p-2 text-xl text-teal-800 md:hidden"
        :aria-expanded="isOpen"
        aria-label="Buka atau tutup menu"
        @click="isOpen = !isOpen"
      >
        <i class="fa-solid" :class="isOpen ? 'fa-xmark' : 'fa-bars'"></i>
      </button>
    </nav>

    <ul v-if="isOpen" class="container-page flex flex-col gap-1 border-t border-slate-100 py-3 md:hidden">
      <li v-for="link in links" :key="link.to">
        <router-link
          :to="link.to"
          class="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium"
          :class="isActive(link.to) ? 'bg-teal-700 text-white' : 'text-slate-600 hover:bg-teal-50'"
        >
          <i class="fa-solid w-5" :class="link.icon"></i>
          {{ link.label }}
        </router-link>
      </li>
    </ul>
  </header>
</template>
