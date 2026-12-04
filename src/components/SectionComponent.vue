<script setup>
import { computed } from 'vue'

import articles from '../mock-data/articles.json'

import ArticleComponent from './ArticleComponent.vue'

const props = defineProps({
  sectionTitle: String,
  sectionColor: String,
  sectionArticlesIds: Array,
})

/* 
TODO - Compare the old way (only for an d push) with the selected one with .filter and .includes

1) old way:
const sectionArticles = []

for (let i = 0; i < articles.length; i++) {
  for (let j = 0; j < props.sectionArticlesIds.length; j++) {
    if (articles[i].id === props.sectionArticlesIds[j]) {
      sectionArticles.push(articles[i])
      break
    }
  }
}
 */

// 2) Selected way
const sectionArticles = computed(() =>
  articles.filter((article) => props.sectionArticlesIds.includes(article.id)),
)
</script>

<template>
  <!-- section container -->
  <div class="section__container" :style="{ background: props.sectionColor }">
    <!-- section title -->
    <div class="section__title">{{ props.sectionTitle }}</div>
    <!-- section articles -->
    <div class="articles__container">
      <ArticleComponent
        v-for="article in sectionArticles"
        :key="article.id"
        :title="article.title"
        :text="article.text"
        :color="article.color"
        :footer="article.footer"
      />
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
