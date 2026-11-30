import type { CourseQuery, Gender } from '../types/domain'

export const DEFAULT_QUERY: CourseQuery = {
  search: '', tab: 'all', age: null, genders: ['m', 'f'], category: null, sub: null,
}

const first = (v: unknown): string => {
  const x = Array.isArray(v) ? v[0] : v
  return typeof x === 'string' ? x : ''
}

/** URL (или query-строка API) -> типизированные фильтры. Единый источник правды — URL. */
export function parseCourseQuery(raw: Record<string, unknown>): CourseQuery {
  const tab = first(raw.tab)
  const age = Number.parseInt(first(raw.age), 10)
  const genders = first(raw.g).split(',').filter((x): x is Gender => x === 'm' || x === 'f')
  return {
    search: first(raw.q).trim().slice(0, 100),
    tab: tab === 'free' || tab === 'paid' ? tab : 'all',
    age: Number.isInteger(age) && age >= 1 && age <= 18 ? age : null,
    genders: genders.length ? [...new Set(genders)] : [...DEFAULT_QUERY.genders],
    category: first(raw.cat) || null,
    sub: first(raw.sub) || null,
  }
}

/** Фильтры -> query-параметры; значения по умолчанию в URL не попадают. */
export function buildCourseQuery(q: CourseQuery): Record<string, string> {
  const out: Record<string, string> = {}
  if (q.search) out.q = q.search
  if (q.tab !== 'all') out.tab = q.tab
  if (q.age !== null) out.age = String(q.age)
  if (q.genders.length < 2) out.g = q.genders.join(',')
  if (q.category) out.cat = q.category
  if (q.sub) out.sub = q.sub
  return out
}
