<template>
  <header class="header">
    <NuxtLink to="/" class="brand">
      <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
        <circle cx="20" cy="20" r="17" fill="#f6d8a8" opacity=".9" />
        <path d="M14 11l16 9-16 9z" fill="#74212f" />
      </svg>
      <span>KidsConnect</span>
    </NuxtLink>
  </header>
</template>

<style scoped>
.header { background: var(--maroon); border-radius: 10px; padding: 8px 20px; margin-bottom: 14px; }
.brand { display: inline-flex; align-items: center; gap: 12px; color: #fff; font-size: 18px; font-weight: 600; }
</style>
