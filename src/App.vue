<script setup>
import articles from './mock-data/articles.json'
import ArticleComponent from './components/ArticleComponent.vue'
</script>

<template>
  <h1>Digital Articles</h1>
  <div class="main-container">
    <ArticleComponent
      v-for="article in articles"
      :key="article.id"
      :title="article.title"
      :color="article.color"
      :text="article.text"
      :footer="article.footer"
    />
  </div>
</template>

<style scoped>
.main-container {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}
</style>
