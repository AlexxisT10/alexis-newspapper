<script setup>
import {
  useRoute,
  // useRouter
} from 'vue-router'

const route = useRoute()
// const router = useRouter()

console.log(route)
</script>

<template>
  <header>
    <h1>Mi aplicación</h1>
  </header>
  <nav>
    <ul>
      <li><RouterLink to="/">Home</RouterLink></li>
      <li><RouterLink to="/login">Login</RouterLink></li>
      <li><RouterLink to="/articles">List Articles</RouterLink></li>
      <li><RouterLink to="/create-article">Crear artículo</RouterLink></li>
    </ul>
  </nav>
  <main>
    <RouterView style="border: 1px solid black" />
  </main>
  <footer>
    <RouterLink to="/" v-if="$route.name !== 'home'">Go to Home</RouterLink>
  </footer>
</template>

<style scoped>
.main-container {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

footer {
  padding-top: 50px;
}
</style>
