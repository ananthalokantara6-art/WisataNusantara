import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import DestinationsView from '../views/DestinationsView.vue'
import DestinationDetailView from '../views/DestinationDetailView.vue'
import CategoriesView from '../views/CategoriesView.vue'
import ContactView from '../views/ContactView.vue'
import NotFoundView from '../views/NotFoundView.vue'

const routes = [
  { path: '/', name: 'home', component: HomeView, meta: { title: 'Beranda' } },
  { path: '/destinasi', name: 'destinations', component: DestinationsView, meta: { title: 'Daftar Wisata' } },
  { path: '/destinasi/:id', name: 'destination-detail', component: DestinationDetailView, meta: { title: 'Detail Wisata' } },
  { path: '/kategori', name: 'categories', component: CategoriesView, meta: { title: 'Kategori Wisata' } },
  { path: '/kontak', name: 'contact', component: ContactView, meta: { title: 'Tentang & Kontak' } },
  { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundView, meta: { title: 'Halaman Tidak Ditemukan' } }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from) {
    // Jangan menggulir ke atas jika hanya query filter yang berubah
    if (to.path === from.path) return false
    return { top: 0 }
  }
})

router.afterEach((to) => {
  document.title = `${to.meta.title} | WisataNusantara`
})

export default router
