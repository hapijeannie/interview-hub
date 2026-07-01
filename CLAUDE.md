# interview-hub

个人前端面试题库，VitePress 构建，部署到 GitHub Pages。

## 目录约定

- `docs/<category>/`：每个一级方向一个目录（js-basics / css / browser-network / vue / node / performance / engineering / ai-frontend）
- 目录下按知识点分文件，不是每题一个文件，也不是整个方向堆一个文件。例如 `vue/reactivity.md` 汇总响应式原理相关的一组问答
- 每个方向目录下有一个 `index.md` 作为该方向的概览页

## 图片资源

- 只给某一道题用的图（截图、示意图）：放在该 md 文件同级的 `images/` 子目录，相对路径引用，如 `docs/vue/images/reactivity-diagram.png` 配 `![说明](./images/reactivity-diagram.png)`
- 跨页面复用的图（logo、favicon 等全站通用资源）：放在 `docs/public/`，绝对路径引用，如 `docs/public/logo.png` 配 `![](/logo.png)`，VitePress 会自动处理和 `base` 的路径拼接

## 新增题目步骤

1. 复制根目录 `_template.md` 到对应方向目录下，文件名用 kebab-case 描述知识点（如 `event-loop.md`）
2. 填写 frontmatter：`title`、`tags`、`difficulty`、`updated`
3. 按 `## 问题` / `## 回答` / `## 深入追问` / `## 参考` 结构写内容
4. 在 `docs/.vitepress/config.ts` 对应方向的 `sidebar` 数组里加一条 `{ text: '标题', link: '/方向/文件名' }`（`link` 不带 `.md` 后缀）
5. 在该方向的 `index.md` 里加一条链接
6. 本地跑 `pnpm docs:dev` 确认页面正常渲染，`pnpm docs:build` 确认没有死链接报错

## 技术栈

- VitePress 1.x，Vue 官网默认主题
- 包管理用 pnpm
- 搜索：VitePress 内置 local search（minisearch），无需额外服务

## 部署

- GitHub Pages，通过 `.github/workflows/deploy.yml` 在 push 到 `main` 分支时自动构建部署
- 仓库为 public，站点公网可访问，无访问控制 —— 已确认内容不涉及敏感信息
- `docs/.vitepress/config.ts` 中的 `base` 需要和 GitHub 仓库名一致（当前设为 `/interview-hub/`）
