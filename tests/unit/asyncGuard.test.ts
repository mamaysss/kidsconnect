import { describe, expect, it } from 'vitest'
import { createIdleGuard } from '../../app/utils/asyncGuard'

describe('createIdleGuard', () => {
  it('второй вызов во время выполнения игнорируется, затем замок снимается', async () => {
    const guard = createIdleGuard()
    let release!: () => void
    let calls = 0
    const slow = () => new Promise<void>((r) => { calls++; release = r })

    const first = guard.run(slow)
    expect(await guard.run(slow)).toBeUndefined()
    expect(calls).toBe(1)
    release()
    await first
    await guard.run(async () => { calls++ })
    expect(calls).toBe(2)
  })

  it('замок снимается и после ошибки', async () => {
    const guard = createIdleGuard()
    await expect(guard.run(async () => { throw new Error('x') })).rejects.toThrow()
    expect(guard.isBusy()).toBe(false)
  })
})
