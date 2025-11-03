# 📦 Using Storybook Components in Your Projects

## ✅ Setup Complete!

Your project is now configured to build components for distribution.

**Build Command:**

```bash
npm run build
```

**Output:**

- `dist/index.mjs` - ES modules
- `dist/index.cjs` - CommonJS
- `dist/index.d.ts` - TypeScript types

---

## Overview

After building your component library with Storybook, you need to:

1. **Package** your components for distribution ✅
2. **Publish** to npm or use locally
3. **Import** and use in your applications

---

## Method 1: Local Development (Recommended for Start)

### Step 1: Build Your Components

Your components are in `src/`, but you need to build them for distribution:

```bash
# Add build script to package.json
npm run build
```

### Step 2: Setup Package Export

Update `package.json` to export your components:

```json
{
  "name": "your-component-library",
  "version": "1.0.0",
  "main": "dist/index.js",
  "types": "dist/index.d.ts",
  "files": ["dist"],
  "exports": {
    ".": {
      "import": "./dist/index.js",
      "require": "./dist/index.cjs",
      "types": "./dist/index.d.ts"
    }
  },
  "peerDependencies": {
    "react": "^18.0.0",
    "react-dom": "^18.0.0",
    "@mui/material": "^6.0.0",
    "@emotion/react": "^11.0.0",
    "@emotion/styled": "^11.0.0"
  }
}
```

### Step 3: Install in Your Project

```bash
# In your frontend project
npm install ../path/to/your-component-library
```

### Step 4: Use Components

```typescript
// In your application
import { Button, Card } from "your-component-library";

function App() {
  return (
    <div>
      <Button variant="contained" color="primary">
        Click Me
      </Button>
      <Card title="Welcome">
        <p>Content here</p>
      </Card>
    </div>
  );
}
```

---

## Method 2: NPM Package (Production Ready)

### Step 1: Setup Build Tools

Install and configure build tool:

```bash
npm install -D vite-plugin-dts @types/node
```

Create `vite.config.ts` for library build:

```typescript
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import dts from "vite-plugin-dts";
import path from "path";

export default defineConfig({
  plugins: [
    react(),
    dts({
      insertTypesEntry: true,
      include: ["src/**/*"],
      outDir: "dist",
    }),
  ],
  build: {
    lib: {
      entry: path.resolve(__dirname, "src/index.ts"),
      name: "YourComponentLibrary",
      formats: ["es", "cjs"],
      fileName: (format) => `index.${format === "es" ? "mjs" : "cjs"}`,
    },
    rollupOptions: {
      external: [
        "react",
        "react-dom",
        "@mui/material",
        "@emotion/react",
        "@emotion/styled",
      ],
      output: {
        globals: {
          react: "React",
          "react-dom": "ReactDOM",
        },
      },
    },
  },
});
```

### Step 2: Add Build Scripts

Update `package.json`:

```json
{
  "scripts": {
    "dev": "storybook dev -p 6006",
    "build": "vite build",
    "build:storybook": "storybook build -o storybook-static",
    "prepublishOnly": "npm run build"
  }
}
```

### Step 3: Build Library

```bash
npm run build
```

This creates:

- `dist/index.mjs` (ES modules)
- `dist/index.cjs` (CommonJS)
- `dist/index.d.ts` (TypeScript types)

### Step 4: Publish to NPM

```bash
# Login to npm
npm login

# Publish
npm publish
```

### Step 5: Install in Your Project

```bash
npm install your-component-library
```

### Step 6: Use in Your Application

```typescript
import { Button, Card } from "your-component-library";

// Use in your app
function LoginPage() {
  return (
    <div>
      <Card title="Login">
        <Button variant="contained" onClick={handleLogin}>
          Sign In
        </Button>
      </Card>
    </div>
  );
}
```

---

## Method 3: Git Repository (For Teams)

### Step 1: Setup Repository

```bash
# Initialize git
git init
git add .
git commit -m "Initial commit"

# Push to GitHub/GitLab
git remote add origin https://github.com/your-org/your-lib.git
git push -u origin main
```

### Step 2: Install from Git

In your project's `package.json`:

```json
{
  "dependencies": {
    "your-component-library": "git+https://github.com/your-org/your-lib.git"
  }
}
```

Or with specific branch/tag:

```json
{
  "dependencies": {
    "your-component-library": "git+https://github.com/your-org/your-lib.git#main"
  }
}
```

Then:

```bash
npm install
```

---

## Method 4: CDN / UMD Build

For browser-only usage:

### Build UMD Bundle

```typescript
// vite.config.ts
export default defineConfig({
  build: {
    lib: {
      entry: path.resolve(__dirname, "src/index.ts"),
      name: "YourLibrary",
      formats: ["umd"],
      fileName: () => "index.js",
    },
    rollupOptions: {
      external: ["react", "react-dom"],
      output: {
        globals: {
          react: "React",
          "react-dom": "ReactDOM",
        },
      },
    },
  },
});
```

### Use in HTML

```html
<!DOCTYPE html>
<html>
  <head>
    <script
      crossorigin
      src="https://unpkg.com/react@18/umd/react.production.min.js"
    ></script>
    <script
      crossorigin
      src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"
    ></script>
    <script src="https://unpkg.com/@mui/material@6.0.0/umd/material-ui.production.min.js"></script>
    <script src="https://your-cdn.com/your-lib/index.js"></script>
  </head>
  <body>
    <div id="root"></div>
    <script>
      ReactDOM.render(
        React.createElement(YourLibrary.Button, {
          variant: "contained",
          children: "Click Me",
        }),
        document.getElementById("root")
      );
    </script>
  </body>
</html>
```

---

## Complete Setup Example

### Current Setup (Storybook Only)

```
storybook/
├── src/
│   ├── components/
│   │   ├── Button/
│   │   │   ├── Button.tsx
│   │   │   └── Button.stories.tsx
│   │   └── Card/
│   │       ├── Card.tsx
│   │       └── Card.stories.tsx
│   └── index.ts
├── .storybook/
├── package.json
└── tsconfig.json
```

### Add Library Build

```
storybook/
├── src/
├── dist/                 # New: Built components
│   ├── index.mjs
│   ├── index.cjs
│   └── index.d.ts
├── .storybook/
├── vite.config.ts        # New: Library build config
├── package.json          # Updated: Add build scripts
└── tsconfig.json
```

---

## Quick Comparison

| Method | Use Case        | Setup Difficulty | Best For                |
| ------ | --------------- | ---------------- | ----------------------- |
| Local  | Testing quickly | Easy             | Development             |
| NPM    | Production apps | Medium           | Public/private packages |
| Git    | Team sharing    | Medium           | Internal tools          |
| CDN    | Browser only    | Hard             | Legacy projects         |

---

## Recommended Next Steps

1. **Add build configuration** to package.json
2. **Test locally** first
3. **Publish to npm** when ready
4. **Document usage** in README
5. **Maintain versioning** properly

---

## Troubleshooting

### Missing MUI Dependencies

Make sure peer dependencies are installed in your app:

```bash
npm install @mui/material @emotion/react @emotion/styled
```

### TypeScript Errors

Ensure types are exported:

```bash
npm run build
# Check dist/ folder has .d.ts files
```

### Import Errors

Verify your `package.json` exports:

```json
{
  "main": "dist/index.js",
  "types": "dist/index.d.ts",
  "exports": {
    ".": {
      "import": "./dist/index.mjs",
      "require": "./dist/index.cjs",
      "types": "./dist/index.d.ts"
    }
  }
}
```

---

## Resources

- [Vite Library Mode](https://vitejs.dev/guide/build.html#library-mode)
- [NPM Publishing Guide](https://docs.npmjs.com/packages-and-modules/contributing-packages-to-the-registry)
- [TypeScript Declarations](https://www.typescriptlang.org/docs/handbook/declaration-files/introduction.html)
