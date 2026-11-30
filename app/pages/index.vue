<script setup lang="ts">
import { getCatalogMeta, listCourses } from '~/services/courseApi'

const route = useRoute()
const router = useRouter()

// Страница пререндерится без query. Чтобы гидратация не расходилась с HTML,
// фильтры из URL применяются после монтирования. URL остаётся источником правды.
const mounted = ref(false)
onMounted(() => { mounted.value = true })
const query = computed(() => (mounted.value ? parseCourseQuery(route.query) : DEFAULT_QUERY))

const meta = getCatalogMeta()
const courses = computed(() => listCourses(query.value))

function update(patch: Partial<CourseQuery>) {
  router.replace({ query: buildCourseQuery({ ...query.value, ...patch }) })
}

// Поиск с задержкой, чтобы не пересчитывать список на каждую букву
const search = ref('')
let timer: ReturnType<typeof setTimeout> | undefined
watch(search, (v) => {
  clearTimeout(timer)
  timer = setTimeout(() => update({ search: v.trim() }), 300)
})
watch(() => query.value.search, (v) => { if (v !== search.value.trim()) search.value = v }) // «назад» в браузере
onBeforeUnmount(() => clearTimeout(timer))

const tabs: [PriceTab, string][] = [['all', 'Все'], ['paid', 'Платные'], ['free', 'Бесплатные']]
const groups = computed(() =>
  meta.categories
    .map((c) => ({ name: c.name, items: courses.value.filter((x) => x.category === c.name) }))
    .filter((g) => g.items.length),
)

usePageSeo({
  title: 'Кружки и секции для детей в Иркутске',
  description: 'Каталог детских кружков и секций: спорт, единоборства, творчество. Возраст, расписание, цена и запись онлайн.',
  path: '/',
})
</script>

<template>
  <div class="toolbar">
    <div class="left">
      <label class="search">
        <svg viewBox="0 0 16 16"><circle cx="7" cy="7" r="4.5" fill="none" stroke="currentColor" stroke-width="1.6" /><path d="M10.5 10.5L14 14" stroke="currentColor" stroke-width="1.6" /></svg>
        <input v-model="search" type="search" placeholder="Поиск" aria-label="Поиск" />
      </label>
      <div class="tabs" role="tablist">
        <button v-for="[k, label] in tabs" :key="k" role="tab" :aria-selected="query.tab === k" :class="{ on: query.tab === k }" @click="update({ tab: k })">{{ label }}</button>
      </div>
    </div>
    <button class="btn btn-light" type="button" title="Карта будет подключена позже">
      На карте
      <svg width="10" height="12" viewBox="0 0 16 16" fill="#74212f"><path d="M8 1a5 5 0 0 0-5 5c0 4 5 9 5 9s5-5 5-9a5 5 0 0 0-5-5zm0 7a2 2 0 1 1 0-4 2 2 0 0 1 0 4z" /></svg>
    </button>
  </div>

  <div class="layout">
    <section class="list" aria-live="polite">
      <p v-if="!groups.length" class="empty">Ничего не найдено. Измените возраст, категорию или поисковый запрос.</p>
      <template v-for="g in groups" :key="g.name">
        <h2>{{ g.name }}</h2>
        <CourseCard v-for="c in g.items" :key="c.id" :course="c" />
      </template>
    </section>
    <CourseFilters :query="query" :categories="meta.categories" :counts="meta.counts" @update="update" />
  </div>
</template>

<style scoped>
.toolbar { display: flex; justify-content: space-between; gap: 10px; margin-bottom: 16px; flex-wrap: wrap; }
.left { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; }
.search { background: #fff; border-radius: 4px; display: flex; align-items: center; gap: 6px; padding: 0 10px; width: 112px; color: var(--maroon); }
.search svg { width: 11px; flex: none; }
.search input { border: 0; outline: 0; font: inherit; font-size: 10px; padding: 8px 0; width: 100%; background: none; }
.search:focus-within { outline: 2px solid var(--maroon); }
.tabs { display: flex; gap: 4px; }
.tabs button { background: none; border: 0; font-size: 10.5px; padding: 8px 10px; border-radius: 4px; color: var(--muted); }
.tabs button.on { background: #fff; color: var(--text); }
.layout { display: grid; grid-template-columns: 1fr 150px; gap: 18px; align-items: start; }
.layout > :deep(.filters) { position: sticky; top: 12px; }
h2 { font-size: 14px; font-weight: 600; margin: 12px 0 8px; }
h2:first-child { margin-top: 0; }
.empty { color: var(--muted); padding: 24px 0; }

@media (max-width: 720px) {
  .layout { grid-template-columns: 1fr; }
  .layout > :deep(.filters) { position: static; order: -1; }
}
.retry { margin-left: 12px; }
</style>
