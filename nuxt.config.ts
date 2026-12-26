import { defineNuxtConfig } from 'nuxt/config'

const description = 'takanakahiko portfolio page'

export default defineNuxtConfig({
  ssr: false,
  srcDir: 'src/',

  app: {
    head: {
      title: 'takanakahiko',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: description },
        { property: 'og:site_name', content: 'takanakahiko' },
        { property: 'og:type', content: 'website' },
        { property: 'og:url', content: 'https://takanakahiko.me' },
        { property: 'og:title', content: 'takanakahiko' },
        { property: 'og:description', content: description },
        { property: 'og:image', content: 'https://takanakahiko.me/images/Announce_Page_OG_Image.jpg' },
        { name: 'twitter:card', content: 'summary' },
        { name: 'twitter:site', content: '@takanakahiko' }
      ],
      link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }]
    },
  },

  // loading: { color: '#fff' },

  css: [
    '@/assets/bulma-style.scss',
    '@/assets/fill-in.css',
    '@mdi/font/css/materialdesignicons.css',
    'bootstrap-icons/font/bootstrap-icons.css',
  ],

  modules: [
    // ['@nuxtjs/google-adsense', {
    //   id: 'ca-pub-3487572990110265',
    //   pageLevelAds: true
    //   // analyticsUacct: 'UA-XXX-X',
    //   // analyticsDomainName: 'example.com'
    // }],
    // ['@nuxtjs/google-gtag', {
    //   id: 'UA-87763752-1',
    //   debug: true,
    // }]
  ],

  build: {
    transpile: [
      'three/examples/jsm/controls/OrbitControls.js'
    ]
  },

  // vite: {
  //   css: {
  //     preprocessorOptions: {
  //       scss: {
  //         // 依存側( @mdi/font, bulma )の警告がうるさいので無視
  //         silenceDeprecations: ['mixed-decls', 'color-functions', 'global-builtin', 'import']
  //       },
  //     },
  //   },
  // },

  // GitHub Pages で公開しているアプリへの転送（過去のツイートなどに takanakahiko.me の URL が残っているため）
  routeRules: {
    '/n-kusagayu': { redirect: { to: 'https://takanakahiko.github.io/n-kusagayu/', statusCode: 302 } },
    '/kanji-of-the-year': { redirect: { to: 'https://takanakahiko.github.io/kanji-of-the-year/', statusCode: 302 } },
    '/MovieOnWallpaper': { redirect: { to: 'https://takanakahiko.github.io/MovieOnWallpaper/', statusCode: 302 } },
    '/SocialityFilter': { redirect: { to: 'https://takanakahiko.github.io/SocialityFilter/', statusCode: 302 } },
  },

  compatibilityDate: '2025-01-01',
})
