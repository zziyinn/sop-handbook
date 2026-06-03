# 部署说明

## 本地开发

```bash
npm install
npm run docs:dev      # 开发服务器，热更新
npm run docs:build    # 构建生产版本
npm run docs:preview  # 预览构建结果
```

## 部署到 GitHub Pages（三步）

### 第一步：创建 GitHub 仓库

在 GitHub 创建新仓库，例如命名为 `sop-handbook`。

### 第二步：修改 deploy.yml 中的仓库名

打开 `.github/workflows/deploy.yml`，找到这一行：

```yaml
VITEPRESS_BASE: /sop-handbook/
```

将 `sop-handbook` 替换为你实际的仓库名。

如果是部署到 `username.github.io`（个人主站），删除这行即可。

### 第三步：推送代码

```bash
git init
git add .
git commit -m "feat: initial handbook setup"
git remote add origin https://github.com/你的用户名/sop-handbook.git
git branch -M main
git push -u origin main
```

推送后 GitHub Actions 会自动构建并部署。

### 第四步：开启 GitHub Pages

在 GitHub 仓库设置中：
- Settings → Pages → Source → 选择 **GitHub Actions**

几分钟后即可通过以下地址访问：

```
https://你的用户名.github.io/sop-handbook/
```

---

## 添加英文版（审阅完成后）

1. 在 `docs/en/` 目录下创建对应章节文件
2. 更新 `docs/.vitepress/config.js`，取消注释英文 locale 配置
3. 推送后自动更新

## 章节审阅流程

每个章节对应一个独立的 `.md` 文件，位于 `docs/` 目录：

```
docs/
├── foreword.md        前言
├── chapter-1.md       第一章
├── chapter-2.md       第二章
...
├── appendix-lifecycle.md   附录A
├── appendix-decision.md    附录B
├── appendix-status.md      附录C
├── appendix-pod.md         附录D
└── appendix-assessment.md  附录E
```

在 VSCode 中直接编辑对应文件即可完成章节审阅与修改。
