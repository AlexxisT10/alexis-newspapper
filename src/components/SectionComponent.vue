<script setup>
import { computed } from 'vue'
import articles from '../mock-data/articles.json'
import ArticleComponent from './ArticleComponent.vue'
import Article from '@/models/Article'

const props = defineProps({
  sectionTitle: String,
  sectionColor: String,
  sectionArticlesIds: Array,
})

const sectionArticles = computed(() => {
  const jsonArticles = articles.filter((article) => props.sectionArticlesIds.includes(article.id))
  return jsonArticles.map((e) => new Article(e.id, e.title, e.color, e.text, e.footer))
})
</script>

<template>
  <!-- section container -->
  <div class="section__container" :style="{ background: props.sectionColor }">
    <!-- section title -->props.article.color
    <div class="section__title">{{ props.sectionTitle }}</div>
    <!-- section articles -->
    <div class="articles__container">
      <ArticleComponent v-for="article in sectionArticles" :key="article.id" :article="article" />
    </div>
  </div>
</template>

<style scoped>
.articles__container {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
}
</style>
