import { courses } from './shared/data/courses'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  modules: ['@pinia/nuxt'],
  css: ['~/assets/css/main.css'],

  app: {
    // На GitHub Pages сайт живёт по адресу /<имя-репозитория>/ — задаётся в workflow
    baseURL: process.env.NUXT_APP_BASE_URL || '/',
    head: {
      htmlAttrs: { lang: 'ru' },
      titleTemplate: '%s — KidsConnect',
      meta: [
        { name: 'theme-color', content: '#74212f' },
        { property: 'og:site_name', content: 'KidsConnect' },
        { property: 'og:locale', content: 'ru_RU' },
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700&display=swap&subset=cyrillic' },
      ],
    },
  },

  runtimeConfig: {
    public: { siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'http://localhost:3000' },
  },

  // Статическая сборка (npm run generate): все страницы пререндерятся в HTML
  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/', '/sitemap.xml', '/robots.txt', ...courses.map((c) => `/courses/${c.id}`)],
    },
  },
})
