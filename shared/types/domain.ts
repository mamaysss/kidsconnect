export type Gender = 'm' | 'f'
export type PriceTab = 'all' | 'free' | 'paid'

export interface ProgramSection { title: string; text: string }
export interface CourseGroup { name: string; teacher: string; seats: string; duration: string }

export interface Course {
  id: number
  category: string
  sub: string
  title: string
  place?: string
  tag: string
  age: [number, number]
  address: string
  venue: string
  gender: Gender[]
  days: string
  slots: string[]
  free: boolean
  firstFree?: boolean
  price?: string
  image?: string
  enrollmentOpen?: boolean
  group?: CourseGroup
  description?: string
  program?: ProgramSection[]
}

export interface CatalogCategory { name: string; children: string[] }
export interface CatalogMeta { categories: CatalogCategory[]; counts: Record<string, number> }

export interface CourseQuery {
  search: string
  tab: PriceTab
  age: number | null
  genders: Gender[]
  category: string | null
  sub: string | null
}
