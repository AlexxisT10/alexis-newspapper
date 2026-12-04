<script setup>
// import articles from './mock-data/articles.json'
import sections from './mock-data/sections.json'

// import ArticleComponent from './components/ArticleComponent.vue'
import SectionComponent from './components/SectionComponent.vue'
</script>

<template>
  <h1>Digital Articles</h1>
  <SectionComponent
    v-for="section in sections"
    :key="section.id"
    :section-title="section.sectionTitle"
    :section-color="section.sectionColor"
    :section-articles-ids="section.sectionArticles"
  />
</template>

<style scoped>
.main-container {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}
</style>
