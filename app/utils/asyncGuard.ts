/** Не даёт запустить действие повторно, пока предыдущее не завершилось (двойной клик по «Записаться»). */
export function createIdleGuard() {
  let busy = false
  return {
    async run<T>(fn: () => Promise<T>): Promise<T | undefined> {
      if (busy) return undefined
      busy = true
      try {
        return await fn()
      } finally {
        busy = false
      }
    },
    isBusy: () => busy,
  }
}
