import type { StorybookConfig } from "@storybook/react-vite";

const config: StorybookConfig = {
  stories: ["../src/**/*.stories.@(ts|tsx)"],
  addons: ["@storybook/addon-essentials", "@storybook/addon-interactions"],
  framework: { name: "@storybook/react-vite", options: {} },

  viteFinal: async (config, { configType }) => {
    const isCI = process.env.CI === "true";
    config.base = isCI ? process.env.STORYBOOK_BASE || "/" : "/";
    return config;
  },
};

export default config;
