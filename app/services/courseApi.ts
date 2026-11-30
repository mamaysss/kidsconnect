// Слой данных. Сейчас — статические моки (нужно для GitHub Pages, где нет сервера).
// Для реального бэкенда замените тела функций на $fetch к вашему API — страницы менять не придётся.
import { catalog, courses } from '../../shared/data/courses'

export const listCourses = (q: CourseQuery): Course[] => filterCourses(courses, q)
export const getCatalogMeta = (): CatalogMeta => ({ categories: catalog, counts: countCourses(courses) })
export const getCourse = (id: number): Course | null => courses.find((c) => c.id === id) ?? null

export async function submitEnrollment(_courseId: number): Promise<{ ok: true }> {
  await new Promise((r) => setTimeout(r, 300)) // имитация запроса
  return { ok: true }
}
