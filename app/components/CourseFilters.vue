<script setup lang="ts">
const props = defineProps<{
  query: CourseQuery
  categories: CatalogCategory[]
  counts: Record<string, number>
}>()
const emit = defineEmits<{ update: [patch: Partial<CourseQuery>] }>()

const open = reactive<Record<string, boolean>>({ 'Силовой спорт': true, 'Единоборства': true })
const ages = Array.from({ length: 13 }, (_, i) => i + 6)

function toggleGender(g: Gender) {
  const has = props.query.genders.includes(g)
  if (has && props.query.genders.length === 1) return // хотя бы один пол всегда выбран
  emit('update', { genders: has ? props.query.genders.filter((x) => x !== g) : [...props.query.genders, g] })
}
function pick(category: string, sub: string) {
  const same = props.query.sub === sub && props.query.category === category
  emit('update', { category: same ? null : category, sub: same ? null : sub })
}
function onAge(e: Event) {
  const v = (e.target as HTMLSelectElement).value
  emit('update', { age: v ? Number(v) : null })
}
</script>

<template>
  <aside class="filters">
    <h2>Фильтры</h2>
    <div class="card box">
      <label class="lbl" for="age">Возраст</label>
      <select id="age" :value="query.age ?? ''" @change="onAge">
        <option value="">Любой</option>
        <option v-for="a in ages" :key="a" :value="a">{{ a }} лет</option>
      </select>

      <div class="lbl gap">Пол</div>
      <div class="checks">
        <label><input type="checkbox" :checked="query.genders.includes('m')" @change="toggleGender('m')" /> Мужской</label>
        <label><input type="checkbox" :checked="query.genders.includes('f')" @change="toggleGender('f')" /> Женский</label>
      </div>

      <div class="lbl gap">Каталог</div>
      <ul class="tree">
        <li v-for="c in categories" :key="c.name">
          <button class="row" type="button" :aria-expanded="!!open[c.name]" @click="open[c.name] = !open[c.name]">
            <span>{{ c.name }} <em v-if="counts[c.name]">{{ counts[c.name] }}</em></span>
            <svg viewBox="0 0 10 6" :class="{ up: open[c.name] }"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.4" /></svg>
          </button>
          <ul v-if="open[c.name] && c.children.length" class="sub">
            <li v-for="s in c.children" :key="s">
              <button type="button" :class="{ active: query.sub === s }" @click="pick(c.name, s)">
                {{ s }} <em v-if="counts[c.name + '/' + s]">{{ counts[c.name + '/' + s] }}</em>
              </button>
            </li>
          </ul>
        </li>
      </ul>
    </div>
  </aside>
</template>

<style scoped>
h2 { font-size: 14px; font-weight: 600; margin: 0 0 8px; }
.box { padding: 12px; font-size: 10.5px; }
.lbl { font-weight: 600; font-size: 10px; margin-bottom: 6px; display: block; }
.gap { margin-top: 12px; }
select { width: 100%; border: 0; border-bottom: 1px solid var(--pink); background: #f6f6f6; padding: 6px; font: inherit; }
.checks { display: flex; gap: 14px; }
.checks input { accent-color: var(--maroon); }
.tree, .sub { list-style: none; margin: 0; padding: 0; }
.row { width: 100%; display: flex; justify-content: space-between; align-items: center; background: none; border: 0; padding: 7px 0; font-size: 10.5px; text-align: left; color: var(--text); }
.row svg { width: 8px; flex: none; transition: transform .15s; }
.row svg.up { transform: rotate(180deg); }
em { color: var(--pink-text); font-style: normal; margin-left: 3px; }
.sub { padding: 0 0 4px 10px; }
.sub button { background: none; border: 0; padding: 3px 0; font-size: 10px; color: var(--text); }
.sub button::before { content: '•'; margin-right: 6px; }
.sub button.active { color: var(--maroon); font-weight: 600; }
</style>
