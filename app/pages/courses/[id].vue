<script setup lang="ts">
import { getCourse } from '~/services/courseApi'

const route = useRoute()
const router = useRouter()
const enrollments = useEnrollmentsStore()

const course = getCourse(Number(route.params.id))
if (!course) throw createError({ statusCode: 404, statusMessage: 'Course not found', fatal: true })

const openIdx = ref(0)
const toggle = (i: number) => (openIdx.value = openIdx.value === i ? -1 : i)
const back = () => (window.history.length > 1 ? router.back() : router.push('/'))

{
  const c = course
  usePageSeo({
    title: `${c.title}${c.place ? ` (${c.place})` : ''}`,
    description: `${c.title}: ${c.age[0]}–${c.age[1]} лет, ${c.venue}, ${c.address}. ${c.days}. ${c.free ? 'Бесплатно' : c.price}.`,
    path: `/courses/${c.id}`,
  })
}
</script>

<template>
  <template v-if="course">
    <div class="bar">
      <button class="btn btn-light" type="button" @click="back">‹ Назад</button>
      <button class="btn btn-light" type="button" title="Карта будет подключена позже">
        На карте
        <svg width="10" height="12" viewBox="0 0 16 16" fill="#74212f"><path d="M8 1a5 5 0 0 0-5 5c0 4 5 9 5 9s5-5 5-9a5 5 0 0 0-5-5zm0 7a2 2 0 1 1 0-4 2 2 0 0 1 0 4z" /></svg>
      </button>
    </div>

    <h1>{{ course.title }}<template v-if="course.place"> ({{ course.place }})</template></h1>

    <section class="card hero">
      <div class="photo"><ImagePlaceholder :src="course.image" :alt="course.title" /></div>
      <div class="info">
        <div class="top">
          <span v-if="course.enrollmentOpen" class="badge badge-outline">Набор открыт</span>
          <span class="badge badge-price">{{ course.free ? 'Бесплатно' : course.price }}</span>
        </div>
        <ul>
          <li>{{ course.age[0] }}–{{ course.age[1] }} лет</li>
          <li>{{ course.address }}</li>
          <li>{{ course.venue }}</li>
        </ul>
        <button class="btn enroll" type="button" :disabled="enrollments.isEnrolled(course.id) || enrollments.pending" @click="enrollments.enroll(course.id)">
          {{ enrollments.isEnrolled(course.id) ? 'Заявка отправлена' : 'Записаться' }}
        </button>
        <p v-if="enrollments.error" class="msg" role="alert">{{ enrollments.error }}</p>
      </div>
    </section>

    <section v-if="course.group" class="card two">
      <div>
        <h2>Группы</h2>
        <p class="gname">{{ course.group.name }}</p>
        <ul class="meta">
          <li>{{ course.group.teacher }}</li>
          <li>{{ course.group.seats }}</li>
          <li>{{ course.group.duration }}</li>
        </ul>
      </div>
      <div>
        <h2>Расписание занятий</h2>
        <div class="sched"><span>{{ course.days }}</span><span v-for="s in course.slots" :key="s" class="chip">{{ s }}</span></div>
      </div>
    </section>

    <section v-if="course.description" class="card pad">
      <h2>Описание</h2>
      <p class="desc">{{ course.description }}</p>
    </section>

    <section v-if="course.program" class="card pad">
      <h2>Содержание программы</h2>
      <div v-for="(p, i) in course.program" :key="p.title" class="acc">
        <button type="button" :aria-expanded="openIdx === i" @click="toggle(i)">
          {{ p.title }}
          <svg viewBox="0 0 10 6" :class="{ up: openIdx === i }"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.4" /></svg>
        </button>
        <pre v-show="openIdx === i">{{ p.text }}</pre>
      </div>
    </section>
  </template>
</template>


<style scoped>
.msg { color: var(--muted); padding: 20px 0; }
.lnk { color: var(--maroon); text-decoration: underline; }
.bar { display: flex; justify-content: space-between; margin-bottom: 12px; }
h1 { font-size: 14px; margin: 0 0 12px; color: #3a1119; }
h2 { font-size: 12px; margin: 0 0 8px; color: var(--maroon); font-weight: 600; text-transform: none; }
.card { margin-bottom: 10px; }
.hero { display: flex; gap: 12px; padding: 10px; }
.photo { width: 100px; height: 100px; flex: none; }
.photo :deep(.img) { border-radius: 4px; }
.info { flex: 1; display: flex; flex-direction: column; gap: 8px; }
.top { display: flex; justify-content: space-between; }
.info ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; font-size: 10.5px; }
.enroll { align-self: flex-end; margin-top: auto; }
.enroll:disabled { background: var(--pink); cursor: default; }
.two { display: grid; grid-template-columns: 1fr 2fr; gap: 20px; padding: 12px 14px; }
.gname { margin: 0 0 8px; font-size: 11px; }
.meta { list-style: none; margin: 0; padding: 0; display: grid; gap: 5px; font-size: 10px; color: var(--muted); }
.sched { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; font-size: 11px; }
.pad { padding: 12px 14px; }
.desc { margin: 0; font-size: 10px; color: var(--muted); line-height: 1.5; }
.acc button { width: 100%; display: flex; justify-content: space-between; align-items: center; background: none; border: 0; padding: 8px 0; font-size: 11px; font-weight: 600; color: var(--maroon); text-align: left; }
.acc svg { width: 10px; transition: transform .15s; }
.acc svg.up { transform: rotate(180deg); }
pre { margin: 0 0 6px; font: inherit; font-size: 9.5px; line-height: 1.55; white-space: pre-wrap; }

@media (max-width: 720px) {
  .two { grid-template-columns: 1fr; }
  .hero { flex-direction: column; }
  .photo { width: 100%; height: 180px; }
}
</style>
