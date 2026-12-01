<script setup>
import { computed } from 'vue'

// TODO: research about validate required prop values -> validate() only shows a warning
// TODO: research about props function to work as proxies (ex. return validate colors)
// TODO: check missing required prop
const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  text: {
    type: String,
    required: true,
  },
  color: String,
  footer: String,
})

/* const validColor = computed(() => {
  return `background: ${['red', 'green', 'blue', 'yellow'].includes(props.color) ? props.color : 'green'}`
}) */

const validColor = computed(() => {
  const allowedColors = ['red', 'green', 'blue', 'yellow']
  const defaultColor = 'green'
  const intendedColor = props.color
  const colorRule = `background: ${allowedColors.includes(intendedColor) ? intendedColor : defaultColor}`
  return colorRule
})
</script>

<template>
  <!-- article main container -->
  <article class="article-container" :style="validColor">
    <!-- article header -->
    <header>
      <h1 class="title">{{ props.title }}</h1>
    </header>
    <!-- article content -->
    <main class="content">
      <div class="image">
        <img src="https://placehold.co/600x400" alt="Open Australia" />
      </div>
      <div class="text">{{ props.text }}</div>
    </main>
    <!-- article footer -->
    <footer>{{ props.footer }}</footer>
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
