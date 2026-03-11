import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    redirect: '/index',
  },
  {
    path: '/',
    component: () => import('@/views/index/layout/layout.vue'),
    children: [
      {
        path: 'index',
        name: 'index',
        component: () => import('@/views/index/home/home.vue'),
      },
      {
        path: 'graph',
        name: 'graph',
        component: () => import('@/views/index/graph/graph.vue'),
      },
    ],
  },
  {
    path: '/:pathMatch(.*)*',
    name: '404',
    component: () => import('../views/notFound/index.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
