<script setup lang="ts">
const props = defineProps<{ error: { statusCode?: number; statusMessage?: string } }>()
const message = computed(() => toUserMessage(props.error.statusCode))
useHead({ title: props.error.statusCode === 404 ? 'Страница не найдена' : 'Ошибка' })
</script>

<template>
  <div class="page">
    <AppHeader />
    <main class="panel err" role="alert">
      <h1>{{ error.statusCode === 404 ? 'Страница не найдена' : 'Что-то пошло не так' }}</h1>
      <p>{{ message }}</p>
      <button class="btn" type="button" @click="clearError({ redirect: '/' })">В каталог</button>
    </main>
  </div>
</template>

<style scoped>
.err { padding: 32px 24px; }
h1 { font-size: 16px; margin: 0 0 8px; }
p { margin: 0 0 16px; color: var(--muted); }
</style>
