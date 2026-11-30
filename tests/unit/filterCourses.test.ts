import { describe, expect, it } from 'vitest'
import { courses } from '../../shared/data/courses'
import { DEFAULT_QUERY } from '../../shared/utils/courseQuery'
import { countCourses, filterCourses } from '../../shared/utils/filterCourses'

const f = (patch: object) => filterCourses(courses, { ...DEFAULT_QUERY, ...patch }).map((c) => c.id)

describe('filterCourses', () => {
  it('без фильтров возвращает всё', () => expect(f({})).toHaveLength(courses.length))
  it('вкладка «Бесплатные»', () => expect(f({ tab: 'free' }).every((id) => courses.find((c) => c.id === id)!.free)).toBe(true))
  it('вкладка «Платные»', () => expect(f({ tab: 'paid' })).toEqual([2, 3, 6]))
  it('возраст: 6-летний не попадает на 10–18', () => expect(f({ age: 6 })).toEqual([5, 6]))
  it('подкатегория', () => expect(f({ category: 'Силовой спорт', sub: 'Пауэрлифтинг' })).toEqual([4]))
  it('поиск без учёта регистра', () => expect(f({ search: 'ДЗЮДО' })).toContain(5))
  it('счётчики каталога', () => expect(countCourses(courses)['Силовой спорт']).toBe(4))
})
