<script setup lang="ts">
defineProps<{ src?: string; alt?: string }>()
</script>

<template>
  <img v-if="src" :src="src" :alt="alt" class="img" />
  <svg v-else class="img" viewBox="0 0 100 100" role="img" aria-label="Нет фото">
    <rect width="100" height="100" rx="14" fill="#bdbdbd" />
    <circle cx="30" cy="28" r="7" fill="#fff" />
    <path d="M8 80l26-30 14 16 16-22 28 36z" fill="none" stroke="#fff" stroke-width="9" stroke-linejoin="round" />
  </svg>
</template>

<style scoped>
.img { width: 100%; height: 100%; object-fit: cover; border-radius: 12px; display: block; }
</style>
