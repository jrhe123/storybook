# MUI Storybook → GitHub Pages 部署指南

## ✅ 已完成的配置

项目已完全配置好 **Material-UI (MUI) Storybook** 到 GitHub Pages 的自动部署流程。

### 📁 文件清单

#### 1. Storybook 配置

- ✅ `.storybook/main.ts` - 配置了 Vite base 路径兼容 GitHub Pages
- ✅ `.storybook/preview.tsx` - 基础预览配置

#### 2. GitHub Actions

- ✅ `.github/workflows/gh-pages.yml` - 自动构建和部署工作流

#### 3. 构建配置

- ✅ `package.json` - 构建脚本和依赖（包含 MUI）
- ✅ `tsconfig.json` - TypeScript 配置
- ✅ `.storybook/theme.ts` - MUI 主题配置

#### 4. 示例组件（基于 MUI）

- ✅ `src/components/Button/` - MUI Button 组件及 stories
- ✅ `src/components/Card/` - MUI Card 组件及 stories

## 🚀 部署步骤

### 第一步：安装依赖

\`\`\`bash
npm install
\`\`\`

### 第二步：本地测试

启动 Storybook 开发服务器：

\`\`\`bash
npm run dev
\`\`\`

浏览器访问: http://localhost:6006

测试构建：

\`\`\`bash
npm run build:storybook
\`\`\`

检查 \`storybook-static\` 目录是否生成。

### 第三步：提交代码到 GitHub

\`\`\`bash
git init
git add .
git commit -m "Initial commit: Storybook with GitHub Pages deployment"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
\`\`\`

**⚠️ 重要：** 将上面的 URL 替换为你的实际仓库地址。

### 第四步：启用 GitHub Pages

1. 进入 GitHub 仓库
2. 点击 **Settings** 标签
3. 左侧找到 **Pages**
4. 配置：
   - Source: **Deploy from a branch**
   - Branch: **gh-pages** / **root**
   - 点击 **Save**

### 第五步：查看部署状态

1. 进入仓库的 **Actions** 标签
2. 查看 "Deploy Storybook to GitHub Pages" 工作流
3. 等待运行完成（通常 2-5 分钟）

### 第六步：访问你的 Storybook 站点

部署成功后访问：

**https://\<你的用户名\>.github.io/\<仓库名\>**

例如：`https://jiaronghe.github.io/storybook`

## ⚙️ 重要配置说明

### 修改部署路径

如果仓库名称发生变化，需要更新：

**文件：** `.github/workflows/gh-pages.yml`

**修改这一行：**

\`\`\`yaml
STORYBOOK_BASE: "/your-repo-name/"
\`\`\`

**替换为你实际的仓库名，例如：**

- 仓库名是 `awesome-ui` → 填 `/awesome-ui/`
- 仓库名是 `<username>.github.io` → 填 `/` （用户主页仓库）

**⚠️ 注意：** 路径前后必须有斜杠！

### GitHub Pages 设置

如果你的仓库名不是 `<username>.github.io`：

- GitHub Pages URL：`https://username.github.io/repo-name/`
- `STORYBOOK_BASE`：`/repo-name/`

如果仓库名是 `<username>.github.io`（用户主页仓库）：

- GitHub Pages URL：`https://username.github.io/`
- `STORYBOOK_BASE`：`/`

## 🎯 自动部署流程

每次你推送代码到 `main` 分支时：

1. ✅ GitHub Actions 自动触发
2. ✅ 检出代码
3. ✅ 安装依赖（`npm ci`）
4. ✅ 构建 Storybook（`npm run build:storybook`）
5. ✅ 部署到 `gh-pages` 分支
6. ✅ GitHub Pages 自动更新

## 🧪 验证清单

- [ ] `npm run dev` 本地运行正常
- [ ] `npm run build:storybook` 构建成功
- [ ] 代码已推送到 GitHub
- [ ] GitHub Actions 工作流运行成功
- [ ] GitHub Pages 设置已配置
- [ ] 可以访问部署后的站点
- [ ] 所有链接和资源加载正常

## 📝 常见问题

### Q: GitHub Actions 失败

**A:** 检查：

- Node.js 版本是否正确（推荐 20）
- `STORYBOOK_BASE` 路径是否配置正确
- 构建是否有 TypeScript 错误

### Q: 部署后页面空白

**A:** 检查：

- `STORYBOOK_BASE` 是否与仓库名匹配
- GitHub Pages 设置是否正确
- 浏览器控制台是否有错误

### Q: 样式丢失

**A:** 确保：

- Tailwind CSS 已正确安装
- `public/index.css` 被正确引入
- 构建过程中没有 CSS 打包错误

### Q: 如何手动触发部署

**A:** 在 GitHub 仓库中：

- 进入 **Actions** 标签
- 选择 "Deploy Storybook to GitHub Pages" 工作流
- 点击 **Run workflow**

## 🎉 部署成功后

你将拥有：

✅ 免费的 Storybook 托管  
✅ 自动更新（推送即部署）  
✅ 可分享的专业演示站点  
✅ 完整的组件文档和交互式示例  
✅ HTTPS 安全访问  
✅ 自定义域名支持（可选）

## 📚 下一步建议

- 添加更多组件和 stories
- 配置 Storybook 插件（如 Accessibility、Design Tokens）
- 添加 CI/CD 质量检查（ESLint、测试等）
- 配置自定义域名
- 设置 PR 预览（Chromatic 等）

## 🔗 相关资源

- [Storybook 文档](https://storybook.js.org/)
- [GitHub Actions 文档](https://docs.github.com/en/actions)
- [GitHub Pages 文档](https://docs.github.com/en/pages)
- [Vite 文档](https://vitejs.dev/)
- [Tailwind CSS 文档](https://tailwindcss.com/)
