import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import { expect, fn, userEvent, within } from '@storybook/test';
import './field';
import '../../atoms/input/input';
import '../../atoms/label/label';
import { DankField } from './field';

const meta: Meta = {
  title: 'Molecules/Field',
  component: 'dank-field',
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: 'text',
      description: 'Label text for the field',
    },
    value: {
      control: 'text',
      description: 'Input value',
    },
    type: {
      control: 'select',
      options: ['text', 'email', 'password', 'tel', 'url', 'search'],
      description: 'Input type',
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder text',
    },
    required: {
      control: 'boolean',
      description: 'Whether the field is required',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the field is disabled',
    },
    readonly: {
      control: 'boolean',
      description: 'Whether the field is readonly',
    },
    error: {
      control: 'text',
      description: 'Error message to display',
    },
    helperText: {
      control: 'text',
      description: 'Helper text below the input',
    },
    onInput: { action: 'input' },
    onChange: { action: 'change' },
  },
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  args: {
    label: 'Username',
    placeholder: 'Enter your username',
    onInput: fn(),
    onChange: fn(),
  },
  render: (args) => html`
    <dank-field
      label=${args.label}
      .value=${args.value || ''}
      type=${args.type || 'text'}
      placeholder=${args.placeholder}
      ?required=${args.required}
      ?disabled=${args.disabled}
      ?readonly=${args.readonly}
      error=${args.error || ''}
      helper-text=${args.helperText || ''}
      @input=${args.onInput}
      @change=${args.onChange}
    ></dank-field>
  `,
};

export const Required: Story = {
  args: {
    label: 'Email Address',
    type: 'email',
    placeholder: 'you@example.com',
    required: true,
    onInput: fn(),
  },
  render: (args) => html`
    <dank-field
      label=${args.label}
      type=${args.type}
      placeholder=${args.placeholder}
      ?required=${args.required}
      @input=${args.onInput}
    ></dank-field>
  `,
};

export const WithError: Story = {
  args: {
    label: 'Email Address',
    type: 'email',
    value: 'invalid-email',
    error: 'Please enter a valid email address',
    required: true,
    onInput: fn(),
  },
  render: (args) => html`
    <dank-field
      label=${args.label}
      type=${args.type}
      .value=${args.value}
      error=${args.error}
      ?required=${args.required}
      @input=${args.onInput}
    ></dank-field>
  `,
};

export const WithHelperText: Story = {
  args: {
    label: 'Password',
    type: 'password',
    helperText: 'Must be at least 8 characters with 1 number and 1 special character',
    onInput: fn(),
  },
  render: (args) => html`
    <dank-field
      label=${args.label}
      type=${args.type}
      helper-text=${args.helperText}
      @input=${args.onInput}
    ></dank-field>
  `,
};

export const Disabled: Story = {
  args: {
    label: 'Disabled Field',
    value: 'Cannot edit this',
    disabled: true,
    onInput: fn(),
  },
  render: (args) => html`
    <dank-field
      label=${args.label}
      .value=${args.value}
      ?disabled=${args.disabled}
      @input=${args.onInput}
    ></dank-field>
  `,
};

export const Readonly: Story = {
  args: {
    label: 'Account ID',
    value: 'ACC-12345',
    readonly: true,
    helperText: 'This value cannot be changed',
    onInput: fn(),
  },
  render: (args) => html`
    <dank-field
      label=${args.label}
      .value=${args.value}
      ?readonly=${args.readonly}
      helper-text=${args.helperText}
      @input=${args.onInput}
    ></dank-field>
  `,
};

export const FormExample: Story = {
  args: {
    onInput: fn(),
  },
  render: (args) => html`
    <form style="display: flex; flex-direction: column; gap: var(--dank-gap-lg); max-width: 400px;">
      <dank-field
        label="Full Name"
        placeholder="John Doe"
        required
        @input=${args.onInput}
      ></dank-field>

      <dank-field
        label="Email"
        type="email"
        placeholder="you@example.com"
        required
        helper-text="We'll never share your email"
        @input=${args.onInput}
      ></dank-field>

      <dank-field
        label="Password"
        type="password"
        placeholder="Enter password"
        required
        helper-text="Must be at least 8 characters"
        @input=${args.onInput}
      ></dank-field>

      <dank-field
        label="Phone (optional)"
        type="tel"
        placeholder="(555) 123-4567"
        @input=${args.onInput}
      ></dank-field>
    </form>
  `,
};

export const AllStates: Story = {
  args: {
    onInput: fn(),
  },
  render: (args) => html`
    <div style="display: flex; flex-direction: column; gap: var(--dank-gap-xl); max-width: 400px;">
      <dank-field
        label="Default"
        placeholder="Default state"
        @input=${args.onInput}
      ></dank-field>

      <dank-field
        label="Required"
        placeholder="Required field"
        required
        @input=${args.onInput}
      ></dank-field>

      <dank-field
        label="With Value"
        value="Some text"
        @input=${args.onInput}
      ></dank-field>

      <dank-field
        label="With Helper Text"
        placeholder="Helper text below"
        helper-text="This is helpful information"
        @input=${args.onInput}
      ></dank-field>

      <dank-field
        label="With Error"
        value="invalid"
        error="This field has an error"
        @input=${args.onInput}
      ></dank-field>

      <dank-field
        label="Disabled"
        value="Cannot edit"
        disabled
        @input=${args.onInput}
      ></dank-field>

      <dank-field
        label="Readonly"
        value="Read only"
        readonly
        @input=${args.onInput}
      ></dank-field>
    </div>
  `,
};

export const CustomStyling: Story = {
  args: {
    label: 'Custom Styled Field',
    onInput: fn(),
  },
  render: (args) => html`
    <dank-field
      label=${args.label}
      placeholder="Custom colors"
      helper-text="This field has custom styling"
      style="
        --field-error-color: #ec4899;
        --field-helper-color: #8b5cf6;
      "
      @input=${args.onInput}
    ></dank-field>
  `,
};

export const InteractionTest: Story = {
  args: {
    label: 'Test Field',
    placeholder: 'Type here',
    required: true,
    onInput: fn(),
  },
  render: (args) => html`
    <dank-field
      label=${args.label}
      placeholder=${args.placeholder}
      ?required=${args.required}
      @input=${args.onInput}
    ></dank-field>
  `,
  play: async ({ canvasElement, args, step }) => {
    const fieldElement = canvasElement.querySelector('dank-field') as DankField;
    const inputElement = fieldElement?.shadowRoot?.querySelector('dank-input');
    const shadowInput = inputElement?.shadowRoot?.querySelector('input');

    await step('Initial state check', async () => {
      await expect(fieldElement).toBeInTheDocument();
      await expect(inputElement).toBeInTheDocument();
    });

    await step('Type in field', async () => {
      if (shadowInput) {
        // Manually set value and trigger events
        shadowInput.value = 'Test value';
        shadowInput.dispatchEvent(new Event('input', { bubbles: true }));
        
        // Wait for updates
        await new Promise(resolve => setTimeout(resolve, 100));
        
        await expect(args.onInput).toHaveBeenCalled();
        await expect(fieldElement.value).toBe('Test value');
      }
    });
  },
};

export const ValidationScenario: Story = {
  args: {
    onInput: fn(),
  },
  render: (args) => html`
    <div style="display: flex; flex-direction: column; gap: var(--dank-gap-lg); max-width: 400px;">
      <dank-field
        label="Email"
        type="email"
        value="invalid-email"
        error="Please enter a valid email address"
        required
        @input=${args.onInput}
      ></dank-field>

      <dank-field
        label="Password"
        type="password"
        value="short"
        error="Password must be at least 8 characters"
        required
        @input=${args.onInput}
      ></dank-field>

      <dank-field
        label="Confirm Password"
        type="password"
        value="different"
        error="Passwords do not match"
        required
        @input=${args.onInput}
      ></dank-field>
    </div>
  `,
};