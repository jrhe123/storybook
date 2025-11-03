import type { Meta, StoryObj } from "@storybook/react";
import { Card } from "./Card";
import { Button } from "../Button/Button";

const meta = {
  title: "MUI Components/Card",
  component: Card,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Default Card",
    children: "This is the card content area where you can place any content.",
  },
};

export const WithActions: Story = {
  args: {
    title: "Card with Actions",
    children: "A card example with action buttons at the bottom.",
    actions: (
      <>
        <Button size="small">Cancel</Button>
        <Button size="small" variant="contained">
          Submit
        </Button>
      </>
    ),
  },
};

export const WithoutTitle: Story = {
  args: {
    children: "A card without a title, containing only the content area.",
  },
};

export const LongContent: Story = {
  args: {
    title: "Long Content",
    children: (
      <div>
        <p style={{ marginBottom: "8px" }}>
          This is an example of a card with long content. Cards can contain
          multiple paragraphs, images, tables, or any other content.
        </p>
        <p>
          Card components built with Material-UI offer great extensibility and
          consistency.
        </p>
      </div>
    ),
  },
};

export const Variants: Story = {
  args: {},
  render: () => (
    <div style={{ display: "flex", gap: "16px" }}>
      <Card title="Default Card" style={{ width: 200 }}>
        Default styled card
      </Card>
      <Card title="With Shadow" style={{ width: 200 }} sx={{ boxShadow: 6 }}>
        Custom shadow effect
      </Card>
    </div>
  ),
};
