// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  ssr: false,
  modules: [
    '@nuxt/eslint',
    '@nuxt/image',
    '@nuxt/test-utils',
    '@nuxt/ui',
    '@nuxtjs/device',
    '@nuxtjs/i18n',
  ],
  i18n: {
    defaultLocale: 'lo',
    locales: [
      { code: 'lo', name: 'ລາວ', file: 'lo.json' },
      { code: 'en', name: 'English', file: 'en.json' },
    ],
    langDir: 'locales/',
    strategy: 'no_prefix',
  },
})