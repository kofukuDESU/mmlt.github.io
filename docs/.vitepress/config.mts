import { defineConfig } from 'vitepress'

export default defineConfig({
  title: "Alireza's Field Notes",
  description: "Things I found useful in life",
  base: '/mmlt.github.io/',
  appearance: 'dark',
  lastUpdated: true,
  themeConfig: {
    search: { provider: 'local' },
    sidebar: [
      {
        text: 'Categories',
        items: [
          { text: '🩺 Health', link: '/health' },
          { text: '💻 Software', link: '/software' },
          { text: '🌱 Life', link: '/life' }
        ]
      }
    ],
    editLink: {
      pattern: 'https://github.com/mmlt/mmlt.github.io/edit/main/docs/:path',
      text: 'Edit this page on GitHub'
    },
    outline: { level: [2, 3], label: 'On this page' },
    socialLinks: [{ icon: 'github', link: 'https://github.com/mmlt' }]
  }
})
