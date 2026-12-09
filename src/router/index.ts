import { createRouter, createWebHistory } from 'vue-router'
import CharacterView from '@/CharacterView.vue'
import HomeView from '@/HomeView.vue'
import MathView from '@/MathView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: HomeView },
    { path: '/:name', component: CharacterView, props: true },
    { path: '/:name/math', component: MathView, props: true },
  ],
})

export default router
