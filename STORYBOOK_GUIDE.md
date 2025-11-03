# 📚 Storybook 完整使用指南

## Table of Contents

1. [What is Storybook?](#what-is-storybook)
2. [Basic Concepts](#basic-concepts)
3. [Creating Your First Story](#creating-your-first-story)
4. [Story Types](#story-types)
5. [Controls and Interactions](#controls-and-interactions)
6. [Best Practices](#best-practices)
7. [Example Template](#example-template)

---

## What is Storybook?

Storybook is an open-source tool for building UI components in isolation. It helps you:

- **Develop** components independently
- **Test** different component states
- **Document** component APIs
- **Share** your work with your team

---

## Basic Concepts

### Component

Your React component (e.g., `Button.tsx`)

### Story

A single state of your component (e.g., "Primary Button", "Disabled Button")

### Stories File

Contains all stories for a component (e.g., `Button.stories.tsx`)

### Meta

Configuration for your component stories

---

## Creating Your First Story

### Step 1: Component Structure

```typescript
// MyComponent.tsx
import React from "react";

interface MyComponentProps {
  label: string;
  variant?: "primary" | "secondary";
  onClick?: () => void;
}

export const MyComponent: React.FC<MyComponentProps> = ({
  label,
  variant = "primary",
  onClick,
}) => {
  return (
    <button
      onClick={onClick}
      style={{
        padding: "8px 16px",
        backgroundColor: variant === "primary" ? "blue" : "gray",
        color: "white",
        border: "none",
        borderRadius: "4px",
        cursor: "pointer",
      }}
    >
      {label}
    </button>
  );
};
```

### Step 2: Stories File

```typescript
// MyComponent.stories.tsx
import type { Meta, StoryObj } from "@storybook/react";
import { MyComponent } from "./MyComponent";

const meta = {
  title: "Components/MyComponent",
  component: MyComponent,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
} satisfies Meta<typeof MyComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

// Individual stories
export const Primary: Story = {
  args: {
    label: "Click Me",
    variant: "primary",
  },
};

export const Secondary: Story = {
  args: {
    label: "Click Me",
    variant: "secondary",
  },
};
```

---

## Story Types

### 1. Args-based Stories (Recommended)

```typescript
export const Default: Story = {
  args: {
    label: "Button",
    variant: "primary",
  },
};
```

### 2. Render Function Stories

For complex scenarios:

```typescript
export const WithIcon: Story = {
  render: () => (
    <MyComponent
      label="Save"
      variant="primary"
      onClick={() => alert("Saved!")}
    />
  ),
};
```

### 3. Multiple States

```typescript
export const AllVariants: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "16px" }}>
      <MyComponent label="Primary" variant="primary" />
      <MyComponent label="Secondary" variant="secondary" />
    </div>
  ),
};
```

---

## Controls and Interactions

### Define Controls

```typescript
const meta = {
  title: "Components/MyComponent",
  component: MyComponent,
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary"],
      description: "Button variant",
    },
    label: {
      control: "text",
      description: "Button label",
    },
    onClick: {
      action: "clicked",
    },
  },
} satisfies Meta<typeof MyComponent>;
```

### Interactive Testing

With controls defined, you can:

- **Change props** in real-time
- **Test different values** without code changes
- **See how component reacts** to different inputs

---

## Best Practices

### 1. Organize Stories

```typescript
// Group related components
title: "UI/Buttons"; // OK
title: "Button"; // Not recommended
```

### 2. Name Stories Descriptively

```typescript
export const PrimaryButton = { ... }       // OK
export const DisabledButton = { ... }      // OK
export const Story1 = { ... }              // Not recommended
```

### 3. Use Tags for Organization

```typescript
tags: ["autodocs", "design-system"]; // Enables auto documentation
```

### 4. Add Parameters

```typescript
parameters: {
  layout: "centered",      // Centers component
  backgrounds: {
    default: "light",      // Sets background
    values: [
      { name: "light", value: "#fff" },
      { name: "dark", value: "#000" },
    ],
  },
}
```

### 5. Document Props

```typescript
argTypes: {
  variant: {
    description: "Visual style of the button",
    table: {
      type: { summary: "primary | secondary" },
      defaultValue: { summary: "primary" },
    },
  },
}
```

---

## Example Template

Complete example for a new component:

```typescript
import type { Meta, StoryObj } from "@storybook/react";
import { MyComponent } from "./MyComponent";

const meta = {
  title: "Category/MyComponent",
  component: MyComponent,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    backgrounds: {
      default: "light",
    },
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary"],
      description: "Component variant",
    },
    label: {
      control: "text",
      description: "Display label",
    },
  },
} satisfies Meta<typeof MyComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

// Stories
export const Default: Story = {
  args: {
    label: "Default",
    variant: "primary",
  },
};

export const Primary: Story = {
  args: {
    label: "Primary",
    variant: "primary",
  },
};

export const Secondary: Story = {
  args: {
    label: "Secondary",
    variant: "secondary",
  },
};

export const Interactive: Story = {
  render: (args) => (
    <div style={{ padding: "20px" }}>
      <MyComponent {...args} />
      <p style={{ marginTop: "10px", fontSize: "12px" }}>
        This is an interactive example
      </p>
    </div>
  ),
};
```

---

## Common Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build:storybook

# View build output
ls storybook-static/
```

---

## Tips

1. **One story per state** - Create separate stories for different states
2. **Use args** - Prefer args-based stories when possible
3. **Test edge cases** - Include empty, loading, error states
4. **Keep stories simple** - Complex logic should be in components
5. **Document everything** - Use descriptions in argTypes

---

## Resources

- [Storybook Documentation](https://storybook.js.org/)
- [Storybook Tutorial](https://storybook.js.org/tutorials/intro-to-storybook/)
- [Best Practices](https://storybook.js.org/docs/react/writing-stories/introduction)
