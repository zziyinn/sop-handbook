import { defineConfig } from "vitepress";

const base = process.env.VITEPRESS_BASE || "/";

const zhSidebar = [
  {
    text: "入门",
    items: [{ text: "前言", link: "/foreword" }],
  },
  {
    text: "培训手册",
    items: [
      { text: "第一章　包裹的一生", link: "/chapter-1" },
      { text: "第二章　配送准备流程", link: "/chapter-2" },
      { text: "第三章　配送操作", link: "/chapter-3" },
      { text: "第四章　问题件处理", link: "/chapter-4" },
      { text: "第五章　库存管理（213）", link: "/chapter-5" },
      { text: "第六章　RTS退件流程", link: "/chapter-6" },
      { text: "第七章　二次配送流程", link: "/chapter-7" },
      { text: "第八章　质量管理", link: "/chapter-8" },
      { text: "第九章　实操案例", link: "/chapter-9" },
    ],
  },
  {
    text: "附录速查",
    collapsed: false,
    items: [
      { text: "附录A　生命周期全图", link: "/appendix-lifecycle" },
      { text: "附录B　决策树速查", link: "/appendix-decision" },
      { text: "附录C　状态码速查", link: "/appendix-status" },
      { text: "附录D　POD标准速查", link: "/appendix-pod" },
    ],
  },
];

const enSidebar = [
  {
    text: "Introduction",
    items: [{ text: "Foreword", link: "/en/foreword" }],
  },
  {
    text: "Handbook",
    items: [
      { text: "Chapter 1 · Parcel Life Cycle", link: "/en/chapter-1" },
      { text: "Chapter 2 · Delivery Preparation", link: "/en/chapter-2" },
      { text: "Chapter 3 · Delivery Operations", link: "/en/chapter-3" },
      { text: "Chapter 4 · Problem Parcel Management", link: "/en/chapter-4" },
      { text: "Chapter 5 · Storage Management (213)", link: "/en/chapter-5" },
      { text: "Chapter 6 · RTS Process", link: "/en/chapter-6" },
      { text: "Chapter 7 · Second Delivery", link: "/en/chapter-7" },
      { text: "Chapter 8 · Quality Management", link: "/en/chapter-8" },
      { text: "Chapter 9 · Case Studies", link: "/en/chapter-9" },
    ],
  },
  {
    text: "Quick Reference",
    collapsed: false,
    items: [
      {
        text: "Appendix A · Life Cycle Diagram",
        link: "/en/appendix-lifecycle",
      },
      { text: "Appendix B · Decision Trees", link: "/en/appendix-decision" },
      {
        text: "Appendix C · Status Code Reference",
        link: "/en/appendix-status",
      },
      { text: "Appendix D · POD Standards", link: "/en/appendix-pod" },
    ],
  },
];

export default defineConfig({
  base,

  locales: {
    root: {
      label: "中文",
      lang: "zh-CN",
      title: "末端仓运营培训手册",
      description: "员工标准培训材料 · 内部保密文件",
      themeConfig: {
        siteTitle: "末端仓运营手册",
        nav: [
          { text: "首页", link: "/" },
          { text: "开始阅读", link: "/foreword" },
          {
            text: "附录速查",
            items: [
              { text: "附录A　生命周期全图", link: "/appendix-lifecycle" },
              { text: "附录B　决策树速查", link: "/appendix-decision" },
              { text: "附录C　状态码速查", link: "/appendix-status" },
              { text: "附录D　POD标准速查", link: "/appendix-pod" },
            ],
          },
        ],
        sidebar: zhSidebar,
        outline: { label: "本页目录", level: [2, 3] },
        docFooter: { prev: "上一章", next: "下一章" },
        lastUpdated: {
          text: "最后更新",
          formatOptions: { year: "2-digit", month: "numeric", day: "numeric" },
        },
        returnToTopLabel: "返回顶部",
        sidebarMenuLabel: "章节目录",
        darkModeSwitchLabel: "深色模式",
        search: {
          provider: "local",
          options: {
            translations: {
              button: { buttonText: "搜索文档", buttonAriaLabel: "搜索" },
              modal: {
                noResultsText: "无相关结果",
                resetButtonTitle: "清除",
                footer: {
                  selectText: "选择",
                  navigateText: "切换",
                  closeText: "关闭",
                },
              },
            },
          },
        },
        footer: {
          message: "内部培训资料 · 仅供授权人员使用",
          copyright: `Version 1.0 · ${new Date().getFullYear()} · Confidential`,
        },
      },
    },

    en: {
      label: "English",
      lang: "en-US",
      title: "Last Mile Ops Handbook",
      description: "Standard Training Material · Confidential",
      themeConfig: {
        siteTitle: "Last Mile Ops Handbook",
        nav: [
          { text: "Home", link: "/en/" },
          { text: "Start Reading", link: "/en/foreword" },
          {
            text: "Quick Reference",
            items: [
              {
                text: "Appendix A · Life Cycle Diagram",
                link: "/en/appendix-lifecycle",
              },
              {
                text: "Appendix B · Decision Trees",
                link: "/en/appendix-decision",
              },
              {
                text: "Appendix C · Status Codes",
                link: "/en/appendix-status",
              },
              { text: "Appendix D · POD Standards", link: "/en/appendix-pod" },
            ],
          },
        ],
        sidebar: enSidebar,
        outline: { label: "On this page", level: [2, 3] },
        docFooter: { prev: "Previous", next: "Next" },
        lastUpdated: {
          text: "Last updated",
          formatOptions: { year: "2-digit", month: "numeric", day: "numeric" },
        },
        returnToTopLabel: "Back to top",
        sidebarMenuLabel: "Chapters",
        darkModeSwitchLabel: "Appearance",
        search: {
          provider: "local",
          options: {
            translations: {
              button: { buttonText: "Search docs", buttonAriaLabel: "Search" },
              modal: {
                noResultsText: "No results",
                resetButtonTitle: "Clear",
                footer: {
                  selectText: "Select",
                  navigateText: "Navigate",
                  closeText: "Close",
                },
              },
            },
          },
        },
        footer: {
          message: "Internal Training Material · Authorized Personnel Only",
          copyright: `Version 1.0 · ${new Date().getFullYear()} · Confidential`,
        },
      },
    },
  },

  lastUpdated: true,
  cleanUrls: true,
});
