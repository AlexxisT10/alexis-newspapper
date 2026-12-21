<script setup></script>

<template>
  <header>
    <h1>Periódico digital</h1>
  </header>
  <main style="border: 4px solid black">
    <div style="padding: 40px">
      <RouterView />
    </div>
  </main>
  <footer>
    <div v-if="$route.name !== 'home'">
      <RouterLink to="/">Go to Home</RouterLink>
    </div>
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
