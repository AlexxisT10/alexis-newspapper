<script setup>
const props = defineProps({
  title: String,
  color: String,
  articles: Array,
})
</script>

<template>
  <!-- section container -->
  <div class="section__container section-color">
    <!-- section title -->
    <div class="section__title">{{ props.title }}</div>
  </div>
</template>

<style scoped>
.section-color {
  background: aliceblue;
}
</style>
