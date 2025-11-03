# 🔄 Correct Storybook Development Workflow

## Step-by-Step Guide

### ✅ Step 1: Create Component First

Create your component with props and logic:

```typescript
// MyComponent.tsx
import React from "react";

interface MyComponentProps {
  label: string;
  variant?: "primary" | "secondary";
  onClick?: () => void;
  disabled?: boolean;
}

export const MyComponent: React.FC<MyComponentProps> = ({
  label,
  variant = "primary",
  onClick,
  disabled = false,
}) => {
  const handleClick = () => {
    if (!disabled && onClick) {
      onClick();
    }
  };

  return (
    <button
      onClick={handleClick}
      disabled={disabled}
      style={{
        padding: "8px 16px",
        backgroundColor: variant === "primary" ? "#1976d2" : "#dc004e",
        color: "white",
        border: "none",
        borderRadius: "4px",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.5 : 1,
      }}
    >
      {label}
    </button>
  );
};
```

### ✅ Step 2: Create Stories

Create stories to showcase different states:

```typescript
// MyComponent.stories.tsx
import type { Meta, StoryObj } from "@storybook/react";
import { MyComponent } from "./MyComponent";

const meta = {
  title: "Examples/MyComponent",
  component: MyComponent,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary"],
    },
    label: {
      control: "text",
    },
    disabled: {
      control: "boolean",
    },
    onClick: {
      action: "clicked",
    },
  },
} satisfies Meta<typeof MyComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

// Story 1: Default state
export const Default: Story = {
  args: {
    label: "Click Me",
    variant: "primary",
  },
};

// Story 2: Secondary variant
export const Secondary: Story = {
  args: {
    label: "Secondary",
    variant: "secondary",
  },
};

// Story 3: Disabled state
export const Disabled: Story = {
  args: {
    label: "Disabled",
    disabled: true,
  },
};

// Story 4: All variants
export const AllVariants: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
      <MyComponent label="Primary" variant="primary" />
      <MyComponent label="Secondary" variant="secondary" />
      <MyComponent label="Disabled" disabled />
    </div>
  ),
};
```

### ✅ Step 3: Test with Controls

In the browser at http://localhost:6006:

1. **Navigate** to your component in the sidebar
2. **Click** on different stories
3. **Use Controls panel** to:
   - Change `label` text
   - Switch `variant` between primary/secondary
   - Toggle `disabled` state
   - See `onClick` actions in Actions panel
4. **Observe** real-time updates as you change props

---

## Why This Order?

```
Component → Stories → Controls Testing
    ↓          ↓            ↓
  Logic    Showcases    Interactive
```

- **Component**: Contains your actual implementation
- **Stories**: Provide different use cases and states
- **Controls**: Let you test variations without code changes

---

## Iterative Development

You can go back and forth:

```
Create Component
     ↓
Create Basic Story
     ↓
Test in Browser (Controls)
     ↓
Find Issue / Need Feature
     ↓
Update Component
     ↓
Update Stories
     ↓
Test Again
     ↓
✅ Done!
```

---

## Example: Live Development Session

```bash
# Terminal 1: Start Storybook
npm run dev

# Now open http://localhost:6006 in browser

# Terminal 2: Edit files
code src/components/MyComponent/MyComponent.tsx

# After each save:
# ✓ Storybook hot reloads automatically
# ✓ Changes appear instantly in browser
# ✓ Controls still work to test new props
```

---

## Tips

1. **Start simple**: Create basic component first
2. **Add stories gradually**: One story at a time
3. **Test as you go**: Use Controls frequently
4. **Iterate quickly**: Hot reload makes this easy
5. **Add edge cases**: Empty, loading, error states

---

## Quick Reference

| Step | File                    | Purpose                   |
| ---- | ----------------------- | ------------------------- |
| 1    | `Component.tsx`         | Implement component logic |
| 2    | `Component.stories.tsx` | Define component states   |
| 3    | Browser                 | Use Controls to test      |
