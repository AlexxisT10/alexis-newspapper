import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useArticlesStore = defineStore('articles', () => {
  // state
  const articles = ref([])

  // getters
  const totalArticles = computed(() => articles.value.length)

  // actions
  const addArticle = (newArticle) => articles.value.push(newArticle)

  return {
    articles,
    totalArticles,
    addArticle,
  }
})
