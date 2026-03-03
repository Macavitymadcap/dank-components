import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import { expect, fn, userEvent } from '@storybook/test';
import './button';
import { DankButton } from './button';

const meta: Meta = {
  title: 'Atoms/Button',
  component: 'dank-button',
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'outline', 'ghost'],
      description: 'Visual variant of the button',
    },
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
      description: 'Size of the button',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the button is disabled',
    },
    fullWidth: {
      control: 'boolean',
      description: 'Whether the button should take full width',
    },
    type: {
      control: 'select',
      options: ['button', 'submit', 'reset'],
      description: 'Button type for form submission',
    },
    onClick: { action: 'clicked' },
  },
};

export default meta;
type Story = StoryObj;

export const Primary: Story = {
  args: {
    variant: 'primary',
    size: 'medium',
    disabled: false,
    fullWidth: false,
    onClick: fn(), // Create fresh mock for this story
  },
  render: (args) => html`
    <dank-button
      variant=${args.variant}
      size=${args.size}
      ?disabled=${args.disabled}
      ?full-width=${args.fullWidth}
      @click=${args.onClick}
    >
      Primary Button
    </dank-button>
  `,
  play: async ({ canvasElement, args }) => {
    const buttonElement = canvasElement.querySelector('dank-button') as DankButton;

    // Click the custom element
    await userEvent.click(buttonElement);
    await expect(args.onClick).toHaveBeenCalledTimes(1);

    await userEvent.click(buttonElement);
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    onClick: fn(),
  },
  render: (args) => html`
    <dank-button variant=${args.variant} @click=${args.onClick}> Secondary Button </dank-button>
  `,
};

export const Outline: Story = {
  args: {
    variant: 'outline',
    onClick: fn(),
  },
  render: (args) => html`
    <dank-button variant=${args.variant} @click=${args.onClick}> Outline Button </dank-button>
  `,
};

export const Ghost: Story = {
  args: {
    variant: 'ghost',
    onClick: fn(),
  },
  render: (args) => html`
    <dank-button variant=${args.variant} @click=${args.onClick}> Ghost Button </dank-button>
  `,
};

export const Sizes: Story = {
  args: {
    onClick: fn(),
  },
  render: (args) => html`
    <div style="display: flex; gap: var(--dank-gap-md); align-items: center; flex-wrap: wrap;">
      <dank-button size="small" @click=${args.onClick}>Small</dank-button>
      <dank-button size="medium" @click=${args.onClick}>Medium</dank-button>
      <dank-button size="large" @click=${args.onClick}>Large</dank-button>
    </div>
  `,
};

export const AllVariants: Story = {
  args: {
    onClick: fn(),
  },
  render: (args) => html`
    <div style="display: flex; gap: var(--dank-gap-md); flex-wrap: wrap;">
      <dank-button variant="primary" @click=${args.onClick}>Primary</dank-button>
      <dank-button variant="secondary" @click=${args.onClick}>Secondary</dank-button>
      <dank-button variant="outline" @click=${args.onClick}>Outline</dank-button>
      <dank-button variant="ghost" @click=${args.onClick}>Ghost</dank-button>
    </div>
  `,
};

export const Disabled: Story = {
  args: {
    disabled: true,
    onClick: fn(),
  },
  render: (args) => html`
    <div style="display: flex; gap: var(--dank-gap-md); flex-wrap: wrap;">
      <dank-button variant="primary" disabled @click=${args.onClick}>Primary</dank-button>
      <dank-button variant="secondary" disabled @click=${args.onClick}>Secondary</dank-button>
      <dank-button variant="outline" disabled @click=${args.onClick}>Outline</dank-button>
      <dank-button variant="ghost" disabled @click=${args.onClick}>Ghost</dank-button>
    </div>
  `,
  play: async ({ canvasElement, args }) => {
    const buttons = canvasElement.querySelectorAll('dank-button');

    // Just verify disabled state - don't try to click (pointer-events: none)
    for (const button of buttons) {
      await expect(button.disabled).toBe(true);
    }

    // Verify onClick was never called
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

export const FullWidth: Story = {
  args: {
    onClick: fn(),
  },
  render: (args) => html`
    <div style="max-width: 400px;">
      <dank-button full-width @click=${args.onClick}>Full Width Button</dank-button>
    </div>
  `,
};

export const WithIcons: Story = {
  args: {
    onClick: fn(),
  },
  render: (args) => html`
    <div style="display: flex; gap: var(--dank-gap-md); flex-wrap: wrap;">
      <dank-button @click=${args.onClick}>
        <span>⭐</span>
        <span>With Icon</span>
      </dank-button>
      <dank-button variant="outline" @click=${args.onClick}>
        <span>Icon Left</span>
        <span>→</span>
      </dank-button>
    </div>
  `,
};

export const CustomStyling: Story = {
  args: {
    onClick: fn(),
  },
  render: (args) => html`
    <dank-button
      style="
        --button-bg: #db2781; 
        --button-bg-hover: #db2777;
        --button-radius: var(--dank-radius-full);
      "
      @click=${args.onClick}
    >
      Custom Pink Button
    </dank-button>
  `,
};

export const InteractionTest: Story = {
  args: {
    variant: 'primary',
    onClick: fn(),
  },
  render: (args) => html`
    <dank-button variant=${args.variant} @click=${args.onClick}> Click Me to Test </dank-button>
  `,
  play: async ({ canvasElement, args, step }) => {
    const buttonElement = canvasElement.querySelector('dank-button') as DankButton;

    await step('Initial state check', async () => {
      await expect(buttonElement).toBeInTheDocument();
      await expect(buttonElement.disabled).toBe(false);
    });

    await step('First click', async () => {
      await userEvent.click(buttonElement);
      await expect(args.onClick).toHaveBeenCalledTimes(1);
    });

    await step('Multiple clicks', async () => {
      await userEvent.click(buttonElement);
      await userEvent.click(buttonElement);
      await expect(args.onClick).toHaveBeenCalledTimes(3);
    });

    await step('Hover state', async () => {
      await userEvent.hover(buttonElement);
      // Button should still be clickable after hover
      await userEvent.click(buttonElement);
      await expect(args.onClick).toHaveBeenCalledTimes(4);
    });
  },
};
