// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: [
    '@nuxt/eslint',
    '@nuxt/fonts',
    '@nuxt/icon',
    '@nuxt/image',
    '@nuxtjs/tailwindcss',
    '~~/modules/nuxt-ui/index',
  ],

  tailwindcss: {
    exposeConfig: true,
    config: {
      darkMode: 'class' as const
    },
  }
})