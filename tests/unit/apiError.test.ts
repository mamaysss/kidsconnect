import { describe, expect, it } from 'vitest'
import { getStatus, toUserMessage } from '../../app/utils/apiError'

describe('apiError', () => {
  it('понятные сообщения для 401, 404, 409, 5xx', () => {
    expect(toUserMessage(401)).toMatch(/Войдите/)
    expect(toUserMessage(404)).toMatch(/не найден/)
    expect(toUserMessage(409)).toMatch(/Обновите/)
    expect(toUserMessage(503)).toMatch(/недоступен/)
  })
  it('getStatus читает statusCode и status', () => {
    expect(getStatus({ statusCode: 404 })).toBe(404)
    expect(getStatus({ status: 500 })).toBe(500)
    expect(getStatus(null)).toBeUndefined()
  })
})
