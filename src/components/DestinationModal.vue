<script setup>
import { nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { formatHarga } from '../data/destinations'

const props = defineProps({
  destination: { type: Object, default: null }
})
const emit = defineEmits(['close'])
const closeButton = ref(null)

function onKeydown(event) {
  if (event.key === 'Escape') emit('close')
}

function cleanup() {
  document.body.style.overflow = ''
  window.removeEventListener('keydown', onKeydown)
}

watch(
  () => props.destination,
  async (value) => {
    if (!value) return cleanup()
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeydown)
    await nextTick()
    closeButton.value?.focus()
  }
)

onBeforeUnmount(cleanup)
</script>

<template>
  <Teleport to="body">
    <div
      v-if="destination"
      class="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/70 sm:items-center sm:p-4"
      @click.self="emit('close')"
    >
      <div
        class="flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-t-2xl bg-white shadow-2xl sm:rounded-2xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <div class="relative shrink-0">
          <img :src="destination.gambar" :alt="`Ilustrasi ${destination.nama}`" class="h-44 w-full object-cover sm:h-56" />
          <button
            ref="closeButton"
            type="button"
            class="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-lg shadow"
            aria-label="Tutup modal"
            @click="emit('close')"
          >
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>

        <div class="flex flex-col gap-3 overflow-y-auto p-5">
          <p class="text-sm font-semibold text-teal-700">{{ destination.kategori }} · {{ destination.kota }}</p>
          <h2 id="modal-title" class="text-2xl font-bold">{{ destination.nama }}</h2>
          <p class="text-sm leading-relaxed text-slate-600">{{ destination.deskripsi }}</p>
          <p class="flex gap-3 text-sm">
            <i class="fa-solid fa-location-dot mt-1 w-4 text-rose-500"></i>{{ destination.alamat }}
          </p>
          <p class="flex gap-3 text-sm">
            <i class="fa-solid fa-clock mt-1 w-4 text-sky-600"></i>{{ destination.jamBuka }}
          </p>
          <p class="flex gap-3 text-sm font-bold">
            <i class="fa-solid fa-ticket mt-1 w-4 text-amber-500"></i>Tiket masuk: {{ formatHarga(destination.harga) }}
          </p>

          <div class="mt-2 flex flex-col gap-2 sm:flex-row sm:justify-end">
            <button type="button" class="btn-outline" @click="emit('close')">Tutup</button>
            <router-link :to="`/destinasi/${destination.id}`" class="btn-primary" @click="emit('close')">
              Halaman Lengkap <i class="fa-solid fa-arrow-right"></i>
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>
