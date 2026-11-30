import { describe, expect, it } from 'vitest'
import { buildCourseQuery, DEFAULT_QUERY, parseCourseQuery } from '../../shared/utils/courseQuery'

describe('courseQuery', () => {
  it('значения по умолчанию не попадают в URL', () => {
    expect(buildCourseQuery(DEFAULT_QUERY)).toEqual({})
    expect(parseCourseQuery({})).toEqual(DEFAULT_QUERY)
  })

  it('туда и обратно сохраняет фильтры', () => {
    const q = { search: 'дзюдо', tab: 'free' as const, age: 8, genders: ['f' as const], category: 'Единоборства', sub: 'Дзюдо' }
    expect(parseCourseQuery(buildCourseQuery(q))).toEqual(q)
  })

  it('мусорные значения заменяются дефолтами', () => {
    const q = parseCourseQuery({ tab: 'x', age: '99', g: 'z', q: ['a', 'b'] })
    expect(q).toMatchObject({ tab: 'all', age: null, genders: ['m', 'f'], search: 'a' })
  })
})
