# MUI Storybook 项目

一个使用 **Material-UI (MUI)** 组件库和 **Vite** 构建并部署到 GitHub Pages 的 Storybook 示例项目。

## ⚠️ 重要提示

**部署前必须修改：** `.github/workflows/gh-pages.yml` 第 32 行的 `STORYBOOK_BASE` 为你的实际仓库名

例如：仓库名是 `awesome-ui` → 改成 `"/awesome-ui/"`

## 🚀 快速开始

### 安装依赖

\`\`\`bash
npm install
\`\`\`

### 本地开发

\`\`\`bash
npm run dev
\`\`\`

浏览器访问: http://localhost:6006

### 构建 Storybook

\`\`\`bash
npm run build:storybook
\`\`\`

构建产物会输出到 \`storybook-static\` 目录。

## 📦 部署到 GitHub Pages

### 自动部署

推送代码到 \`main\` 分支后，GitHub Actions 会自动：

1. 构建 Storybook
2. 部署到 \`gh-pages\` 分支
3. 更新 GitHub Pages 站点

### 配置说明

1. 进入 GitHub 仓库 Settings → Pages
2. Source 选择：\`Deploy from a branch\`
3. Branch 选择：\`gh-pages\` / \`root\`
4. 保存后访问：https://\<username\>.github.io/\<repo-name\>/

### 修改部署路径

如果仓库名称变化，需要更新：

\`.github/workflows/gh-pages.yml\` 中的 \`STORYBOOK_BASE\` 环境变量

\`\`\`yaml
env:
CI: "true"
STORYBOOK_BASE: "/your-repo-name/" # 修改为你的仓库名
\`\`\`

## 📁 项目结构

\`\`\`
.
├── .github/
│ └── workflows/
│ └── gh-pages.yml # 自动部署工作流
├── .storybook/
│ ├── main.ts # Storybook 配置（支持 GH Pages）
│ └── preview.tsx # 预览配置
├── src/
│ ├── components/ # 组件目录
│ └── index.ts # 导出入口
├── storybook-static/ # 构建产物（不提交）
├── package.json
└── README.md
\`\`\`

## 🎨 现有组件

基于 **Material-UI (MUI)** 组件库的示例：

- **Button**: MUI 按钮组件（3 种变体、3 种尺寸、6 种颜色、禁用状态）
- **Card**: MUI 卡片组件（标题、内容、操作按钮、多种样式）

## 📝 技术栈

- [React](https://reactjs.org/) - UI 框架
- [TypeScript](https://www.typescriptlang.org/) - 类型安全
- [Material-UI (MUI)](https://mui.com/) - 组件库
- [Storybook](https://storybook.js.org/) - 组件开发工具
- [Vite](https://vitejs.dev/) - 构建工具
- GitHub Actions & GitHub Pages - CI/CD 和部署

## 📚 文档

访问部署后的 Storybook 站点查看完整组件文档和示例。

详细的部署指南请查看 [DEPLOYMENT.md](./DEPLOYMENT.md)
