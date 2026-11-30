<script setup lang="ts">
defineProps<{ course: Course }>()
</script>

<template>
  <article class="card course">
    <div class="photo"><ImagePlaceholder :src="course.image" :alt="course.title" /></div>

    <div class="body">
      <div class="top">
        <div>
          <h3>{{ course.title }}<template v-if="course.place"><br />({{ course.place }})</template></h3>
          <div class="tag">#{{ course.tag }}</div>
        </div>
        <div class="badges">
          <span v-if="course.firstFree" class="badge badge-outline">Первое бесплатно</span>
          <span class="badge badge-price">{{ course.free ? 'Бесплатно' : course.price }}</span>
        </div>
      </div>

      <ul class="info">
        <li><svg viewBox="0 0 16 16"><circle cx="8" cy="5" r="3" /><path d="M2 14c0-3 3-5 6-5s6 2 6 5z" /></svg>{{ course.age[0] }}–{{ course.age[1] }} лет</li>
        <li><svg viewBox="0 0 16 16"><path d="M2 6l6-4 6 4v1H2zM3 8h2v5H3zm4 0h2v5H7zm4 0h2v5h-2zM2 14h12v1H2z" /></svg>{{ course.address }}</li>
        <li><svg viewBox="0 0 16 16"><path d="M8 1a5 5 0 0 0-5 5c0 4 5 9 5 9s5-5 5-9a5 5 0 0 0-5-5zm0 7a2 2 0 1 1 0-4 2 2 0 0 1 0 4z" /></svg>{{ course.venue }}</li>
        <li>
          <svg viewBox="0 0 16 16"><path d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1zm1 7.4L6 10 5.4 9 7.5 7.8V4h1.5z" /></svg>
          <span>{{ course.days }}</span>
          <span v-for="s in course.slots" :key="s" class="chip">{{ s }}</span>
        </li>
      </ul>

      <NuxtLink :to="`/courses/${course.id}`" class="btn more">Подробнее</NuxtLink>
    </div>
  </article>
</template>

<style scoped>
.course { display: flex; gap: 14px; padding: 12px 14px; margin-bottom: 10px; }
.photo { width: 90px; height: 90px; flex: none; }
.body { flex: 1; min-width: 0; position: relative; }
.top { display: flex; justify-content: space-between; gap: 8px; }
h3 { margin: 0; font-size: 11px; font-weight: 600; line-height: 1.35; }
.tag { color: var(--pink-text); font-size: 10px; margin: 6px 0 8px; }
.badges { display: flex; gap: 8px; align-items: flex-start; flex-wrap: wrap; justify-content: flex-end; }
.info { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; font-size: 11px; }
.info li { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.info svg { width: 12px; height: 12px; fill: var(--maroon); flex: none; }
.more { position: absolute; right: 0; bottom: 0; }

@media (max-width: 720px) {
  .course { flex-direction: column; }
  .photo { width: 100%; height: 160px; }
  .more { position: static; display: inline-block; margin-top: 10px; }
}
</style>
