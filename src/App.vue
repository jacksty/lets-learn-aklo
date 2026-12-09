<script setup lang="ts">
import { RouterView } from 'vue-router';
</script>
<template>
  <div class="app-global">
    <RouterView />
  </div>
</template>

<style scoped>
.app-global {
  font-family: "Economica", sans-serif;
  font-weight: 400;
  font-style: normal;
  color: oklch(87.2% 0.01 258.338);
}
</style>
