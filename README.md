# KidsConnect — frontend (Nuxt 4)

Сервис для родителей: поиск кружков и запись детей. Nuxt 4 + TypeScript + Pinia, архитектура как в `workflow-nuxt4`.

```bash
npm install
npm run dev            # http://localhost:3000
npm run typecheck
npm run test:unit      # Vitest
npx playwright install chromium && npm run test:e2e
npm run build
```

## Структура
- `app/` — только UI: страницы, компоненты, composables, Pinia-стор записей.
- `shared/` — типы и чистые функции (разбор фильтров из URL, фильтрация), общие для клиента и сервера; моковые данные в `shared/data`.
- `app/services/courseApi.ts` — слой данных на статических моках (нет сервера — работает на GitHub Pages). Подключение бэкенда = замена тел функций на запросы к API.
- `server/routes` — `sitemap.xml` и `robots.txt` (при `generate` превращаются в статические файлы).

## Решения
- **URL — источник правды для фильтров** (`?q=&tab=&age=&g=&cat=&sub=`): ссылку можно отправить, перезагрузка и «назад» работают.
- **SSR + SWR** для `/` и `/courses/**` (индексируются), canonical, `og:*`, `/sitemap.xml`, `/robots.txt`. Перед деплоем задайте `NUXT_PUBLIC_SITE_URL`.
- Защита от двойной записи (`createIdleGuard`), понятные ошибки по статусам (`apiError`), повтор запроса в каталоге.
- Поиск с задержкой 300 мс.

## Не сделано
Карта («На карте»), авторизация, реальный бэкенд, Lighthouse-замеры.

## GitHub Pages
Деплой автоматический: `.github/workflows/deploy.yml` собирает `npm run generate` при каждом push в `main`.
Один раз: репозиторий → Settings → Pages → Source: **GitHub Actions**. Сайт: `https://<логин>.github.io/<репозиторий>/`.
Локальная проверка статики: `npm run generate && npm run preview`.
