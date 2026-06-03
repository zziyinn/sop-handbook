import { defineConfig } from 'vitepress'

// 部署到 https://username.github.io/repo-name/ 时，修改为 '/repo-name/'
// 部署到 https://username.github.io/ 主站时，保持 '/'
const base = process.env.VITEPRESS_BASE || '/'

export default defineConfig({
  base,
  lang: 'zh-CN',
  title: '末端仓运营培训手册',
  description: '新员工培训内部资料 · 内部保密文件',

  themeConfig: {
    siteTitle: '末端仓运营手册',

    nav: [
      { text: '首页', link: '/' },
      { text: '开始阅读', link: '/foreword' },
      {
        text: '附录速查',
        items: [
          { text: '附录A　生命周期全图', link: '/appendix-lifecycle' },
          { text: '附录B　决策树速查', link: '/appendix-decision' },
          { text: '附录C　状态码速查', link: '/appendix-status' },
          { text: '附录D　POD标准速查', link: '/appendix-pod' },
          { text: '附录E　培训考核标准', link: '/appendix-assessment' },
        ],
      },
    ],

    sidebar: [
      {
        text: '入门',
        items: [
          { text: '前言', link: '/foreword' },
        ],
      },
      {
        text: '培训手册',
        items: [
          { text: '第一章　包裹的一生', link: '/chapter-1' },
          { text: '第二章　配送准备流程', link: '/chapter-2' },
          { text: '第三章　配送操作', link: '/chapter-3' },
          { text: '第四章　配送失败管理', link: '/chapter-4' },
          { text: '第五章　库存管理（213）', link: '/chapter-5' },
          { text: '第六章　异常件管理', link: '/chapter-6' },
          { text: '第七章　RTS退件流程', link: '/chapter-7' },
          { text: '第八章　二次配送流程', link: '/chapter-8' },
          { text: '第九章　POD与质量管理', link: '/chapter-9' },
          { text: '第十章　实操案例', link: '/chapter-10' },
        ],
      },
      {
        text: '附录速查',
        collapsed: false,
        items: [
          { text: '附录A　生命周期全图', link: '/appendix-lifecycle' },
          { text: '附录B　决策树速查', link: '/appendix-decision' },
          { text: '附录C　状态码速查', link: '/appendix-status' },
          { text: '附录D　POD标准速查', link: '/appendix-pod' },
          { text: '附录E　培训考核标准', link: '/appendix-assessment' },
        ],
      },
    ],

    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索文档', buttonAriaLabel: '搜索' },
          modal: {
            noResultsText: '无相关结果',
            resetButtonTitle: '清除搜索条件',
            footer: {
              selectText: '选择',
              navigateText: '切换',
              closeText: '关闭',
            },
          },
        },
      },
    },

    outline: {
      label: '本页目录',
      level: [2, 3],
    },

    docFooter: {
      prev: '上一章',
      next: '下一章',
    },

    lastUpdated: {
      text: '最后更新',
    },

    returnToTopLabel: '返回顶部',
    sidebarMenuLabel: '章节目录',
    darkModeSwitchLabel: '深色模式',

    footer: {
      message: '内部培训资料 · 仅供授权人员使用',
      copyright: `Version 1.0 · ${new Date().getFullYear()} · Confidential`,
    },
  },

  lastUpdated: true,
  cleanUrls: true,
})
