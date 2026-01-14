import { createRouter, createWebHistory } from 'vue-router'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: () => import('@/views/LoginView.vue'),
      meta: { layout: 'auth' }
    },
    {
      path: '/auth',
      name: 'Login',
      component: () => import('@/views/LoginView.vue'),
      meta: { layout: 'auth' }
    },
    {
      path: '/base',
      name: 'Dashbord',
      component: () => import('@/views/DashbordView.vue'),
      meta: { layout: 'default' }
    }
  ],
})

export default router
