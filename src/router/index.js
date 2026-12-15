import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '@/views/HomeView.vue'
import CreateArticle from '@/views/CreateArticle.vue'
import NewsView from '@/views/NewsView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
  },
  {
    path: '/news',
    name: 'news',
    component: NewsView,
  },
  {
    path: '/create-article',
    name: 'create-article',
    component: CreateArticle,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
