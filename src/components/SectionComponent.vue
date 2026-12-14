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
  return articles
    .filter((article) => props.sectionArticlesIds.includes(article.id))
    .map((e) => new Article(e.id, e.title, e.color, e.text, e.footer))
})
</script>

<template>
  <!-- section container -->
  <div class="section__container" :style="{ background: props.sectionColor }">
    <!-- section title -->
    <h2 class="section__title">{{ props.sectionTitle.toUpperCase() }}</h2>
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
  padding: 20px;
}

.section__title {
  padding: 20px;
  text-align: center;
  background-color: aliceblue;
  border: 1px solid black;
}
</style>
