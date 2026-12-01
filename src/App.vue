<script setup>
// import articles from './mock-data/articles.json'
import sections from './mock-data/sections.json'

// import ArticleComponent from './components/ArticleComponent.vue'
import SectionComponent from './components/SectionComponent.vue'
</script>

<template>
  <h1>Digital Articles</h1>
  <!-- <div class="main-container">
    <ArticleComponent
      v-for="article in articles"
      :key="article.id"
      :title="article.title"
      :color="article.color"
      :text="article.text"
      :footer="article.footer"
    />
  </div> -->
  <SectionComponent v-for="section in sections" :key="section.id" :title="section.title" />
</template>

<style scoped>
.main-container {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}
</style>
