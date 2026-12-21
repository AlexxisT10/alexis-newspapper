<script setup>
import { useAuthStore } from '@/stores/auth'
import sectionsData from '@/mock-data/sections.json'
import SectionComponent from '@/components/SectionComponent.vue'
import Section from '@/models/Section'
import { allowedColors, defaultColor, COLORS } from '@/constants'

const authStore = useAuthStore()

const resolveColor = (colorName) => {
  const color = colorName?.toUpperCase()
  return allowedColors.includes(color) ? COLORS[color] : defaultColor
}

const sections = sectionsData.map(
  (s) => new Section(s.id, s.ttle, resolveColor(s.color), s.articlesIds)
)

</script>

<template>
  <h1>Digital Articles</h1>
  <nav>
    <div v-if="authStore.currentUser.role === 'admin'">
      <RouterLink :to="{ name: 'create-section'}">Nueva sección</RouterLink>
      <br />
      <br />
      <RouterLink :to="{ name: 'create-article'}">Nuevo artículo</RouterLink>
    </div>
  </nav>
  <SectionComponent
    v-for="section in sections"
    :key="section.id"
    :title="section.title"
    :color="section.Color"
    :articles-ids="section.articlesIds"
  />

  <footer>Usuario actual: {{ authStore.currentUser }}</footer>
</template>

<style scoped>
.main-container {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}
</style>
