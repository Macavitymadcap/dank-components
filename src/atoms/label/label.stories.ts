import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import { expect, userEvent } from '@storybook/test';
import './label';
import '../input/input'; // Import input for examples
import { DankInput } from '../input/input';
import { DankLabel } from './label';

const meta: Meta = {
  title: 'Atoms/Label',
  component: 'dank-label',
  tags: ['autodocs'],
  argTypes: {
    for: {
      control: 'text',
      description: 'ID of the associated form control',
    },
    required: {
      control: 'boolean',
      description: 'Whether the associated field is required',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the label is disabled',
    },
  },
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  args: {
    for: '',
    required: false,
    disabled: false,
  },
  render: (args) => html`
    <dank-label for=${args.for} ?required=${args.required} ?disabled=${args.disabled}>
      Username
    </dank-label>
  `,
};

export const Required: Story = {
  args: {
    required: true,
  },
  render: (args) => html` <dank-label ?required=${args.required}> Email Address </dank-label> `,
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
  render: (args) => html` <dank-label ?disabled=${args.disabled}> Disabled Field </dank-label> `,
};

export const WithInput: Story = {
  args: {
    for: 'username-input',
    required: false,
  },
  render: (args) => html`
    <div style="display: flex; flex-direction: column; gap: var(--dank-gap-sm); max-width: 300px;">
      <dank-label for=${args.for} ?required=${args.required}> Username </dank-label>
      <dank-input id=${args.for} placeholder="Enter username"></dank-input>
    </div>
  `,
  play: async ({ canvasElement, step }) => {
    const labelElement = canvasElement.querySelector('dank-label') as DankLabel;
    const inputElement = canvasElement.querySelector('dank-input') as DankInput;

    await step('Click label to focus input', async () => {
      await userEvent.click(labelElement);

      // Wait a moment for focus
      await new Promise((resolve) => setTimeout(resolve, 50));

      // Input should be focused
      await expect(document.activeElement).toBe(inputElement);
    });
  },
};

export const FormExample: Story = {
  render: () => html`
    <form style="display: flex; flex-direction: column; gap: var(--dank-gap-md); max-width: 400px;">
      <div style="display: flex; flex-direction: column; gap: var(--dank-gap-sm);">
        <dank-label for="email" required>Email Address</dank-label>
        <dank-input id="email" type="email" placeholder="you@example.com"></dank-input>
      </div>

      <div style="display: flex; flex-direction: column; gap: var(--dank-gap-sm);">
        <dank-label for="password" required>Password</dank-label>
        <dank-input id="password" type="password" placeholder="Enter password"></dank-input>
      </div>

      <div style="display: flex; flex-direction: column; gap: var(--dank-gap-sm);">
        <dank-label for="bio">Bio (optional)</dank-label>
        <dank-input id="bio" placeholder="Tell us about yourself"></dank-input>
      </div>
    </form>
  `,
};

export const AllStates: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: var(--dank-gap-lg); max-width: 400px;">
      <div style="display: flex; flex-direction: column; gap: var(--dank-gap-sm);">
        <dank-label>Default Label</dank-label>
        <dank-input placeholder="Default input"></dank-input>
      </div>

      <div style="display: flex; flex-direction: column; gap: var(--dank-gap-sm);">
        <dank-label required>Required Label</dank-label>
        <dank-input placeholder="Required input"></dank-input>
      </div>

      <div style="display: flex; flex-direction: column; gap: var(--dank-gap-sm);">
        <dank-label disabled>Disabled Label</dank-label>
        <dank-input disabled placeholder="Disabled input"></dank-input>
      </div>

      <div style="display: flex; flex-direction: column; gap: var(--dank-gap-sm);">
        <dank-label required disabled>Required + Disabled</dank-label>
        <dank-input disabled placeholder="Disabled required input"></dank-input>
      </div>
    </div>
  `,
};

export const CustomStyling: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: var(--dank-gap-md); max-width: 400px;">
      <div style="display: flex; flex-direction: column; gap: var(--dank-gap-sm);">
        <dank-label
          style="
            --label-color: #6431db;
            --label-font-size: 1rem;
            --label-font-weight: 600;
          "
        >
          Purple Bold Label
        </dank-label>
        <dank-input placeholder="Custom styled"></dank-input>
      </div>

      <div style="display: flex; flex-direction: column; gap: var(--dank-gap-sm);">
        <dank-label
          required
          style="
            --label-color-required: #ec4899;
            --label-font-size: 0.75rem;
            --label-font-weight: 700;
          "
        >
          Small Bold Required
        </dank-label>
        <dank-input placeholder="With custom asterisk color"></dank-input>
      </div>
    </div>
  `,
};

export const LongText: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: var(--dank-gap-sm); max-width: 400px;">
      <dank-label required>
        This is a very long label that might wrap to multiple lines in narrow containers
      </dank-label>
      <dank-input placeholder="Input below long label"></dank-input>
    </div>
  `,
};

export const WithComplexContent: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: var(--dank-gap-sm); max-width: 400px;">
      <dank-label for="complex-input">
        <span>Email</span>
        <span style="color: var(--dank-color-text-secondary); font-weight: 400;">
          (we'll never share it)
        </span>
      </dank-label>
      <dank-input id="complex-input" type="email" placeholder="you@example.com"></dank-input>
    </div>
  `,
};

export const MultipleInputsOneLabelPattern: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: var(--dank-gap-md); max-width: 600px;">
      <dank-label>Full Name</dank-label>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--dank-gap-md);">
        <dank-input placeholder="First name"></dank-input>
        <dank-input placeholder="Last name"></dank-input>
      </div>
    </div>
  `,
};

export const InteractionTest: Story = {
  args: {
    for: 'interaction-input',
    required: true,
  },
  render: (args) => html`
    <div style="display: flex; flex-direction: column; gap: var(--dank-gap-sm); max-width: 300px;">
      <dank-label for=${args.for} ?required=${args.required}> Test Label </dank-label>
      <dank-input id=${args.for} placeholder="Click label to focus"></dank-input>
    </div>
  `,
  play: async ({ canvasElement, step }) => {
    const labelElement = canvasElement.querySelector('dank-label') as DankLabel;
    const inputElement = canvasElement.querySelector('dank-input') as DankInput;
    const shadowInput = inputElement.shadowRoot?.querySelector('input') as HTMLInputElement;

    await step('Initial state check', async () => {
      await expect(labelElement).toBeInTheDocument();
      await expect(labelElement.required).toBe(true);
      await expect(inputElement).toBeInTheDocument();
    });

    await step('Click label focuses input', async () => {
      await userEvent.click(labelElement);

      // Wait for focus
      await new Promise((resolve) => setTimeout(resolve, 50));

      // Check that input element is focused
      await expect(document.activeElement).toBe(inputElement);
    });

    await step('Type in focused input', async () => {
      await userEvent.type(shadowInput, 'Test value');
      await expect(shadowInput).toHaveValue('Test value');
    });
  },
};

export const DisabledInteractionTest: Story = {
  args: {
    for: 'disabled-interaction-input',
    disabled: true,
  },
  render: (args) => html`
    <div style="display: flex; flex-direction: column; gap: var(--dank-gap-sm); max-width: 300px;">
      <dank-label for=${args.for} ?disabled=${args.disabled}> Disabled Label </dank-label>
      <dank-input id=${args.for} disabled placeholder="Disabled input"></dank-input>
    </div>
  `,
  play: async ({ canvasElement, step }) => {
    const labelElement = canvasElement.querySelector('dank-label') as DankLabel;
    const inputElement = canvasElement.querySelector('dank-input') as DankInput;

    await step('Verify disabled state', async () => {
      await expect(labelElement.disabled).toBe(true);
      await expect(inputElement.disabled).toBe(true);
    });

    await step('Click label does not focus disabled input', async () => {
      await userEvent.click(labelElement);

      await new Promise((resolve) => setTimeout(resolve, 50));

      // Input should not be focused
      await expect(document.activeElement).not.toBe(inputElement);
    });
  },
};
