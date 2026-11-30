import type { Course, CourseQuery } from '../types/domain'

export function filterCourses(all: Course[], q: CourseQuery): Course[] {
  const s = q.search.toLowerCase()
  return all.filter((c) => {
    if (q.tab === 'free' && !c.free) return false
    if (q.tab === 'paid' && c.free) return false
    if (q.age !== null && (q.age < c.age[0] || q.age > c.age[1])) return false
    if (!c.gender.some((g) => q.genders.includes(g))) return false
    if (q.category && c.category !== q.category) return false
    if (q.sub && c.sub !== q.sub) return false
    if (s && !`${c.title} ${c.place ?? ''} ${c.tag} ${c.venue}`.toLowerCase().includes(s)) return false
    return true
  })
}

/** Счётчики для дерева каталога: "Категория" и "Категория/Подкатегория". */
export function countCourses(all: Course[]): Record<string, number> {
  const r: Record<string, number> = {}
  for (const c of all) {
    r[c.category] = (r[c.category] ?? 0) + 1
    const k = `${c.category}/${c.sub}`
    r[k] = (r[k] ?? 0) + 1
  }
  return r
}
