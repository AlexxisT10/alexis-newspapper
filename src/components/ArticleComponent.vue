<script setup>
import { computed } from 'vue'
import { allowedColors, defaultColor } from '@/constants'
import Article from '@/models/Article'

const props = defineProps({
  article: {
    type: Article,
    required: true,
  },
})

const validColor = computed(() => {
  const intendedColor = props.article.color
  const colorRule = `background: ${allowedColors.includes(intendedColor) ? intendedColor : defaultColor}`
  return colorRule
})

console.log('props.article:', props.article, typeof props.article, props.article instanceof Article)
</script>

<template>
  <!-- article main container -->
  <article class="article-container" :style="validColor">
    <!-- article header -->
    <header>
      <h1 class="title">{{ props.article.title }}</h1>
    </header>
    <!-- article content -->
    <main class="content">
      <div class="image">
        <img src="https://placehold.co/600x400" alt="Open Australia" />
      </div>
      <div class="text">{{ props.article.text }}</div>
    </main>
    <!-- article footer -->
    <footer>{{ props.article.footer }}</footer>
  </article>
</template>

<style scoped>
/* * {
  border: 1px solid red;
} */

.article-container {
  max-width: 300px;
  border: 1px solid black;
  background: paleturquoise;
}

header {
  text-align: center;
  padding: 10px;
}

.title {
  font-size: 24px;
}

.image {
  text-align: center;
}

img {
  width: 100%;
}

main {
  padding: 10px;
}

footer {
  padding: 10px;
}
</style>
