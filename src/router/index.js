import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '@/views/HomeView.vue'
import LoginView from '@/views/LoginView.vue'
import ListArticles from '@/views/ListArticles.vue'
import CreateArticle from '@/views/CreateArticle.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
  },
  {
    path: '/login',
    name: 'login',
    component: LoginView,
  },
  {
    path: '/articles',
    name: 'articles',
    component: ListArticles,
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
