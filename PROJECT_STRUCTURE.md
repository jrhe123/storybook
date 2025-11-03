# 📁 MUI Storybook 项目结构说明

基于 **Material-UI (MUI)** 组件库的项目结构

## 完整目录树

\`\`\`
storybook/
├── .github/
│ └── workflows/
│ └── gh-pages.yml # GitHub Actions 自动部署工作流
├── .storybook/
│ ├── main.ts # Storybook 主配置（支持 GH Pages）
│ ├── preview.tsx # Storybook 预览配置（包含 MUI Theme）
│ └── theme.ts # MUI 主题配置
├── .vscode/
│ ├── extensions.json # 推荐 VSCode 插件
│ └── settings.json # VSCode 设置
├── src/
│ ├── components/
│ │ ├── Button/
│ │ │ ├── Button.tsx # MUI Button 组件实现
│ │ │ └── Button.stories.tsx # Button stories
│ │ └── Card/
│ │ ├── Card.tsx # MUI Card 组件实现
│ │ └── Card.stories.tsx # Card stories
│ └── index.ts # 组件导出入口
├── .gitignore # Git 忽略文件配置
├── DEPLOYMENT.md # 详细部署指南
├── package.json # 项目依赖和脚本（包含 MUI）
├── QUICKSTART.md # 快速开始指南
├── README.md # 项目说明文档
├── tsconfig.json # TypeScript 主配置
└── tsconfig.node.json # Node 环境 TypeScript 配置
\`\`\`

## 📋 文件功能说明

### 🔧 配置文件

| 文件                   | 说明                                   |
| ---------------------- | -------------------------------------- |
| \`package.json\`       | 项目依赖、脚本命令、元信息（包含 MUI） |
| \`tsconfig.json\`      | TypeScript 编译配置                    |
| \`tsconfig.node.json\` | Node 环境 TypeScript 配置              |
| \`.gitignore\`         | Git 版本控制忽略规则                   |

### 📚 Storybook 配置

| 文件                       | 说明                                           |
| -------------------------- | ---------------------------------------------- |
| \`.storybook/main.ts\`     | Storybook 主配置文件，包含 Vite 子路径配置     |
| \`.storybook/preview.tsx\` | Storybook 预览配置和全局参数（包含 MUI Theme） |
| \`.storybook/theme.ts\`    | Material-UI 主题配置                           |

### 🚀 部署配置

| 文件                                                    | 说明                             |
| ------------------------------------------------------- | -------------------------------- |
| \`.github/workflows/gh-pages.yml\`                      | GitHub Actions 自动部署工作流    |
| \`.github/workflows/gh-pages.yml\` → \`STORYBOOK_BASE\` | 部署路径配置（需根据仓库名修改） |

### 🎨 源代码

| 目录/文件                  | 说明             |
| -------------------------- | ---------------- |
| \`src/components/\`        | 组件源代码目录   |
| \`src/components/Button/\` | MUI Button 组件  |
| \`src/components/Card/\`   | MUI Card 组件    |
| \`src/index.ts\`           | 组件统一导出入口 |

### 📖 文档

| 文件                     | 说明                   |
| ------------------------ | ---------------------- |
| \`README.md\`            | 项目说明和快速指南     |
| \`QUICKSTART.md\`        | 5 分钟快速开始教程     |
| \`DEPLOYMENT.md\`        | 详细部署说明和故障排除 |
| \`PROJECT_STRUCTURE.md\` | 本文档                 |

### 🛠 编辑器配置

| 文件                        | 说明               |
| --------------------------- | ------------------ |
| \`.vscode/settings.json\`   | VSCode 工作区设置  |
| \`.vscode/extensions.json\` | 推荐的 VSCode 插件 |

## 🎯 核心配置说明

### 1. GitHub Pages 部署路径

**文件:** \`.github/workflows/gh-pages.yml\`

\`\`\`yaml
env:
CI: "true"
STORYBOOK_BASE: "/storybook/" # ← 修改为你实际的仓库名
\`\`\`

### 2. Vite Base 路径

**文件:** \`.storybook/main.ts\`

\`\`\`typescript
viteFinal: async (config, { configType }) => {
const isCI = process.env.CI === "true";
config.base = isCI ? (process.env.STORYBOOK_BASE || "/") : "/";
return config;
},
\`\`\`

这是让 Storybook 在 GitHub Pages 子路径下正常工作的关键配置。

## 📦 NPM 脚本

| 命令                        | 说明                                           |
| --------------------------- | ---------------------------------------------- |
| \`npm run dev\`             | 启动 Storybook 开发服务器（端口 6006）         |
| \`npm run build:storybook\` | 构建 Storybook 生产版本到 \`storybook-static\` |
| \`npm install\`             | 安装项目依赖                                   |
| \`npm ci\`                  | CI 环境快速安装依赖（GitHub Actions 使用）     |

## 🔄 自动部署流程

1. 推送代码到 \`main\` 分支
2. GitHub Actions 自动触发
3. 安装依赖并构建 Storybook
4. 部署到 \`gh-pages\` 分支
5. GitHub Pages 自动更新站点

**时间：** 通常 2-5 分钟完成部署

## 📝 添加新组件

### 步骤

1. 在 \`src/components\` 下创建组件目录
2. 实现组件（\`.tsx\` 文件）
3. 创建 Stories（\`.stories.tsx\` 文件）
4. 在 \`src/index.ts\` 中导出

### 示例

\`\`\`bash
mkdir src/components/MyComponent
touch src/components/MyComponent/MyComponent.tsx
touch src/components/MyComponent/MyComponent.stories.tsx
\`\`\`

### Story 模板

\`\`\`tsx
import type { Meta, StoryObj } from '@storybook/react';
import { MyComponent } from './MyComponent';

const meta = {
title: 'Components/MyComponent',
component: MyComponent,
tags: ['autodocs'],
} satisfies Meta<typeof MyComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
args: {
// 你的组件属性
},
};
\`\`\`

## 🧩 技术栈

- **React 18** - UI 框架
- **TypeScript** - 类型安全
- **Material-UI (MUI)** - 组件库
- **Storybook 8** - 组件开发工具
- **Vite** - 构建工具
- **GitHub Actions** - CI/CD
- **GitHub Pages** - 静态托管

## 🔒 安全提示

### 不提交的内容

以下目录和文件会被 \`.gitignore\` 忽略：

- \`node_modules/\` - 依赖包
- \`storybook-static/\` - 构建产物
- \`.git/\` - Git 仓库数据
- 日志文件
- 编辑器临时文件

### GitHub Secrets（如需要）

如果需要私有 NPM 包或特殊配置，可配置：

1. 仓库 Settings → Secrets and variables → Actions
2. 添加必要的 secrets
3. 在工作流中使用

## 📊 文件统计

- **配置文件:** 7 个
- **源代码文件:** 5 个
- **文档文件:** 4 个
- **Storybook 配置:** 3 个
- **总文件数:** 约 20+ 个

## 🎉 开始使用

快速开始请查看 [QUICKSTART.md](./QUICKSTART.md)

详细部署请查看 [DEPLOYMENT.md](./DEPLOYMENT.md)

项目介绍请查看 [README.md](./README.md)
