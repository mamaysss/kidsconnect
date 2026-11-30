import { defineStore } from 'pinia'
import { submitEnrollment } from '~/services/courseApi'

export const useEnrollmentsStore = defineStore('enrollments', () => {
  const enrolled = ref<number[]>([])
  const pending = ref(false)
  const error = ref<string | null>(null)
  const guard = createIdleGuard()

  const isEnrolled = (id: number) => enrolled.value.includes(id)

  async function enroll(courseId: number) {
    await guard.run(async () => {
      error.value = null
      pending.value = true
      try {
        await submitEnrollment(courseId)
        enrolled.value.push(courseId)
      } catch (e) {
        error.value = toUserMessage(getStatus(e))
      } finally {
        pending.value = false
      }
    })
  }

  return { enrolled, pending, error, isEnrolled, enroll }
})
