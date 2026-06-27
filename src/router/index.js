import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '../views/HomeView.vue'
import LoginView from '@/views/auth/LoginView.vue'
import LupaPassword from '@/views/auth/LupaPassword.vue'
import ResetPassword from '@/views/auth/ResetPassword.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),

  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/auth/login',
      name: 'login',
      component: LoginView,
    },
    {
      path: '/auth/lupa-password',
      name: 'lupa-password',
      component: LupaPassword,
    },
    {
      path: '/auth/reset-password',
      name: 'reset-password',
      component: ResetPassword,
    },
  ],
})

export default router
