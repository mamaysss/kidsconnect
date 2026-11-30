export function getStatus(e: unknown): number | undefined {
  const x = e as { statusCode?: number; status?: number } | null
  return x?.statusCode ?? x?.status
}

/** Понятное пользователю сообщение по статусу ответа API. */
export function toUserMessage(status?: number): string {
  if (status === 401) return 'Сессия истекла. Войдите снова.'
  if (status === 404) return 'Кружок не найден. Возможно, он был удалён.'
  if (status === 409) return 'Данные изменились. Обновите страницу и повторите.'
  if (status && status >= 500) return 'Сервер временно недоступен. Попробуйте ещё раз через минуту.'
  return 'Не удалось выполнить запрос. Проверьте соединение и повторите.'
}
