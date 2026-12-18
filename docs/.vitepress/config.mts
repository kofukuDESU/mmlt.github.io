import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'MMLT',
  description: 'Made my life tolerable — things I found useful',
  base: '/mmlt.github.io/',
  appearance: 'dark',
  lastUpdated: true,
  themeConfig: {
    search: { provider: 'local' },
    outline: { level: 2, label: 'Posts' },
    editLink: {
      pattern: 'https://github.com/kofukuDESU/mmlt.github.io/edit/main/docs/:path',
      text: 'Edit this page on GitHub'
    },
    socialLinks: [{ icon: 'github', link: 'https://github.com/kofukuDESU' }],
    returnToTopLabel: 'Back to top'
  }
})