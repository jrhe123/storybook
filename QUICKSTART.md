# 🚀 MUI Storybook 快速开始指南

基于 **Material-UI (MUI)** 的组件库展示项目

## 5 分钟快速上手

### 第一步：安装依赖（1 分钟）

\`\`\`bash
npm install
\`\`\`

### 第二步：启动开发服务器（1 分钟）

\`\`\`bash
npm run dev
\`\`\`

浏览器自动打开 http://localhost:6006

你将看到：

- ✅ Material-UI Button 组件演示（6 种颜色、3 种变体）
- ✅ Material-UI Card 组件演示
- ✅ 完整的 Storybook UI 和 MUI 主题

### 第三步：推送到 GitHub（2 分钟）

\`\`\`bash

# 初始化 Git（如果还没有）

git init
git add .
git commit -m "feat: setup Storybook with GitHub Pages deployment"

# 添加远程仓库（替换为你的仓库地址）

git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git branch -M main
git push -u origin main
\`\`\`

### 第四步：启用 GitHub Pages（1 分钟）

1. 进入 GitHub 仓库 → **Settings**
2. 左侧点击 **Pages**
3. 配置：
   - Source: **Deploy from a branch**
   - Branch: **gh-pages** / **root**
4. 点击 **Save**

### 第五步：等待自动部署

1. 进入 **Actions** 标签
2. 等待 "Deploy Storybook to GitHub Pages" 完成 ✅
3. 访问你的站点：**https://\<username\>.github.io/\<repo-name\>**

## ⚠️ 重要提醒

### 必须修改的配置

**文件：** `.github/workflows/gh-pages.yml`

**第 32 行：**

\`\`\`yaml
STORYBOOK_BASE: "/storybook/" # ← 改成你的仓库名
\`\`\`

**示例：**

- 仓库名是 `my-storybook` → 改成 `"/my-storybook/"`
- 仓库名是 `awesome-ui` → 改成 `"/awesome-ui/"`

**⚠️ 不要忘记前后斜杠！**

## ✅ 验证清单

运行以下命令确保一切正常：

\`\`\`bash

# 1. 检查依赖安装

npm list

# 2. 本地启动测试

npm run dev

# 浏览器打开 http://localhost:6006 确认正常

# 3. 测试构建

npm run build:storybook

# 确认 storybook-static 目录生成

# 4. 检查配置

cat .github/workflows/gh-pages.yml | grep STORYBOOK_BASE

# 确认路径配置正确

\`\`\`

## 🎨 开始开发组件

### 添加新组件

1. 在 \`src/components\` 下创建组件
2. 创建对应的 \`.stories.tsx\` 文件
3. 在 \`src/index.ts\` 中导出

**示例：**

\`\`\`bash
mkdir src/components/MyButton
touch src/components/MyButton/MyButton.tsx
touch src/components/MyButton/MyButton.stories.tsx
\`\`\`

### 编写 Story

参考 \`Button.stories.tsx\` 的格式：

\`\`\`tsx
import type { Meta, StoryObj } from '@storybook/react';
import { MyButton } from './MyButton';

const meta = {
title: 'Components/MyButton',
component: MyButton,
tags: ['autodocs'],
} satisfies Meta<typeof MyButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
args: {
label: '点击我',
},
};
\`\`\`

## 🔧 常用命令

| 命令                        | 说明                                   |
| --------------------------- | -------------------------------------- |
| \`npm run dev\`             | 启动本地开发服务器                     |
| \`npm run build:storybook\` | 构建 Storybook 用于生产                |
| \`npm install\`             | 安装依赖                               |
| \`npm ci\`                  | CI 环境安装依赖（GitHub Actions 使用） |

## ❓ 遇到问题？

### 本地运行失败

\`\`\`bash

# 清理缓存重新安装

rm -rf node_modules package-lock.json
npm install
npm run dev
\`\`\`

### GitHub Actions 失败

1. 检查 \`STORYBOOK_BASE\` 配置是否正确
2. 查看 Actions 日志中的错误信息
3. 确保 Node.js 版本 >= 20

### 部署后页面空白

1. 确认 GitHub Pages 设置正确
2. 检查 \`STORYBOOK_BASE\` 与仓库名是否匹配
3. 打开浏览器控制台查看错误

### 样式丢失

\`\`\`bash

# 确认 MUI 已安装

npm list @mui/material

# 如果没有，安装它

npm install @mui/material @emotion/react @emotion/styled
\`\`\`

## 📖 更多资源

- 完整部署指南：[DEPLOYMENT.md](./DEPLOYMENT.md)
- Storybook 官方文档：https://storybook.js.org/
- 示例代码：查看 \`src/components\` 目录

## 🎉 下一步

- ✨ 添加更多组件
- 🎨 自定义 Storybook 主题
- 🔌 安装插件（Accessibility、Controls 等）
- 🧪 添加测试
- 🌐 配置自定义域名

祝你开发愉快！🎊
