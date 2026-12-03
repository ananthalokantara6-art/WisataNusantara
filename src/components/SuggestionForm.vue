<script setup>
import { computed, onBeforeUnmount, reactive, ref } from 'vue'
import { categories, cities } from '../data/destinations'

const emptyForm = () => ({
  jenis: 'saran', nama: '', email: '', tempat: '', kota: '', kategori: '', harga: '', pesan: ''
})

const form = reactive(emptyForm())
const errors = reactive({})
const notification = ref('')
let timer = null

const isSuggestion = computed(() => form.jenis === 'saran')

function validate() {
  Object.keys(errors).forEach((key) => delete errors[key])

  if (form.nama.trim().length < 3) errors.nama = 'Nama minimal 3 karakter.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.email = 'Format email tidak valid.'

  if (isSuggestion.value) {
    if (!form.tempat.trim()) errors.tempat = 'Nama tempat wisata wajib diisi.'
    if (!form.kota) errors.kota = 'Pilih kota.'
    if (!form.kategori) errors.kategori = 'Pilih kategori.'
    // v-model pada input number menghasilkan angka atau string kosong
    if (form.harga !== '' && Number(form.harga) < 0) errors.harga = 'Harga tidak boleh negatif.'
  }

  if (form.pesan.trim().length < 10) errors.pesan = 'Tulis minimal 10 karakter.'
  return Object.keys(errors).length === 0
}

function submitForm() {
  notification.value = ''
  if (!validate()) return

  notification.value = isSuggestion.value
    ? `Terima kasih, ${form.nama.trim()}! Saran "${form.tempat.trim()}" berhasil dikirim.`
    : `Terima kasih, ${form.nama.trim()}! Pesan Anda berhasil dikirim.`

  Object.assign(form, emptyForm(), { jenis: form.jenis })
  clearTimeout(timer)
  timer = setTimeout(() => (notification.value = ''), 6000)
}

onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <form novalidate class="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6" @submit.prevent="submitForm">
    <div class="grid grid-cols-2 gap-2">
      <label
        v-for="option in [{ value: 'saran', label: 'Saran Wisata' }, { value: 'pesan', label: 'Pesan Kontak' }]"
        :key="option.value"
        class="cursor-pointer rounded-xl border px-3 py-2 text-center text-sm font-semibold"
        :class="form.jenis === option.value ? 'border-teal-700 bg-teal-700 text-white' : 'border-slate-300'"
      >
        <input v-model="form.jenis" type="radio" :value="option.value" class="sr-only" />
        {{ option.label }}
      </label>
    </div>

    <div class="grid gap-4 sm:grid-cols-2">
      <label class="flex flex-col gap-1 text-sm font-medium">
        Nama Anda *
        <input v-model="form.nama" type="text" class="input" placeholder="Nama lengkap" />
        <span v-if="errors.nama" class="text-xs text-rose-600">{{ errors.nama }}</span>
      </label>
      <label class="flex flex-col gap-1 text-sm font-medium">
        Email *
        <input v-model="form.email" type="email" class="input" placeholder="nama@email.com" />
        <span v-if="errors.email" class="text-xs text-rose-600">{{ errors.email }}</span>
      </label>
    </div>

    <div v-if="isSuggestion" class="grid gap-4 sm:grid-cols-2">
      <label class="flex flex-col gap-1 text-sm font-medium sm:col-span-2">
        Nama Tempat Wisata *
        <input v-model="form.tempat" type="text" class="input" placeholder="Contoh: Pantai Lamaru" />
        <span v-if="errors.tempat" class="text-xs text-rose-600">{{ errors.tempat }}</span>
      </label>
      <label class="flex flex-col gap-1 text-sm font-medium">
        Kota *
        <select v-model="form.kota" class="input">
          <option value="">Pilih kota</option>
          <option v-for="item in cities" :key="item" :value="item">{{ item }}</option>
          <option value="Lainnya">Lainnya</option>
        </select>
        <span v-if="errors.kota" class="text-xs text-rose-600">{{ errors.kota }}</span>
      </label>
      <label class="flex flex-col gap-1 text-sm font-medium">
        Kategori *
        <select v-model="form.kategori" class="input">
          <option value="">Pilih kategori</option>
          <option v-for="item in categories" :key="item.nama" :value="item.nama">{{ item.nama }}</option>
        </select>
        <span v-if="errors.kategori" class="text-xs text-rose-600">{{ errors.kategori }}</span>
      </label>
      <label class="flex flex-col gap-1 text-sm font-medium sm:col-span-2">
        Perkiraan Harga Tiket (Rp)
        <input v-model="form.harga" type="number" min="0" class="input" placeholder="0 jika gratis" />
        <span v-if="errors.harga" class="text-xs text-rose-600">{{ errors.harga }}</span>
      </label>
    </div>

    <label class="flex flex-col gap-1 text-sm font-medium">
      {{ isSuggestion ? 'Deskripsi & Alamat' : 'Pesan' }} *
      <textarea v-model="form.pesan" rows="4" class="input" placeholder="Tulis di sini..."></textarea>
      <span v-if="errors.pesan" class="text-xs text-rose-600">{{ errors.pesan }}</span>
    </label>

    <button type="submit" class="btn-primary">
      <i class="fa-solid fa-paper-plane"></i> Kirim
    </button>

    <div v-if="notification" role="status" class="flex items-start gap-3 rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800">
      <i class="fa-solid fa-circle-check mt-0.5 text-lg"></i>
      <p class="flex-1">{{ notification }}</p>
      <button type="button" aria-label="Tutup notifikasi" @click="notification = ''">
        <i class="fa-solid fa-xmark"></i>
      </button>
    </div>
  </form>
</template>
