import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: '前端面试题库',
  description: '个人前端面试复习题库：JS/CSS/浏览器网络/Vue/Node/性能优化/工程化/AI 与前端',
  base: '/interview-hub/',
  lastUpdated: true,
  themeConfig: {
    nav: [
      { text: 'JS 基础', link: '/js-basics/' },
      { text: 'CSS', link: '/css/' },
      { text: '浏览器与网络', link: '/browser-network/' },
      { text: 'Vue', link: '/vue/' },
      { text: 'Node.js', link: '/node/' },
      { text: '性能优化', link: '/performance/' },
      { text: '工程化', link: '/engineering/' },
      { text: 'AI 与前端', link: '/ai-frontend/' }
    ],
    sidebar: {
      '/js-basics/': [
        { text: 'JS 基础', items: [{ text: '概览', link: '/js-basics/' }] }
      ],
      '/css/': [
        { text: 'CSS', items: [{ text: '概览', link: '/css/' }] }
      ],
      '/browser-network/': [
        { text: '浏览器与网络', items: [{ text: '概览', link: '/browser-network/' }] }
      ],
      '/vue/': [
        {
          text: 'Vue',
          items: [
            { text: '概览', link: '/vue/' },
            { text: 'Vue 响应式原理', link: '/vue/reactivity' }
          ]
        }
      ],
      '/node/': [
        { text: 'Node.js', items: [{ text: '概览', link: '/node/' }] }
      ],
      '/performance/': [
        { text: '性能优化', items: [{ text: '概览', link: '/performance/' }] }
      ],
      '/engineering/': [
        { text: '工程化', items: [{ text: '概览', link: '/engineering/' }] }
      ],
      '/ai-frontend/': [
        { text: 'AI 与前端', items: [{ text: '概览', link: '/ai-frontend/' }] }
      ]
    },
    search: {
      provider: 'local'
    }
  }
})
