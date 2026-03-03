import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import { expect, fn, userEvent } from '@storybook/test';
import './input';
import { DankInput } from './input';

const meta: Meta = {
  title: 'Atoms/Input',
  component: 'dank-input',
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['text', 'email', 'password', 'tel', 'url', 'search'],
      description: 'Input type',
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder text',
    },
    value: {
      control: 'text',
      description: 'Input value',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the input is disabled',
    },
    readonly: {
      control: 'boolean',
      description: 'Whether the input is readonly',
    },
    required: {
      control: 'boolean',
      description: 'Whether the input is required',
    },
    error: {
      control: 'boolean',
      description: 'Whether the input has an error state',
    },
    onInput: { action: 'input' },
    onChange: { action: 'change' },
    onFocus: { action: 'focus' },
    onBlur: { action: 'blur' },
  },
};

export default meta;
type Story = StoryObj;

export const Default: Story = {
  args: {
    placeholder: 'Enter text...',
    onInput: fn(),
    onChange: fn(),
    onFocus: fn(),
    onBlur: fn(),
  },
  render: (args) => html`
    <dank-input
      placeholder=${args.placeholder}
      .value=${args.value || ''}
      ?disabled=${args.disabled}
      ?readonly=${args.readonly}
      ?required=${args.required}
      ?error=${args.error}
      @input=${args.onInput}
      @change=${args.onChange}
      @focus=${args.onFocus}
      @blur=${args.onBlur}
    ></dank-input>
  `,
  play: async ({ canvasElement, args }) => {
    const inputElement = canvasElement.querySelector('dank-input') as DankInput;
    const shadowInput = inputElement.shadowRoot?.querySelector('input') as HTMLInputElement;

    // Type into the shadow DOM input
    await userEvent.type(shadowInput, 'Hello World');
    await expect(args.onInput).toHaveBeenCalled();
  },
};

export const WithValue: Story = {
  args: {
    value: 'Hello World',
    onInput: fn(),
    onChange: fn(),
  },
  render: (args) => html`
    <dank-input .value=${args.value} @input=${args.onInput} @change=${args.onChange}></dank-input>
  `,
};

export const Email: Story = {
  args: {
    type: 'email',
    placeholder: 'email@example.com',
    onInput: fn(),
  },
  render: (args) => html`
    <dank-input
      type=${args.type}
      placeholder=${args.placeholder}
      @input=${args.onInput}
    ></dank-input>
  `,
  play: async ({ canvasElement, args }) => {
    const inputElement = canvasElement.querySelector('dank-input') as DankInput;
    const shadowInput = inputElement.shadowRoot?.querySelector('input') as HTMLInputElement;

    await userEvent.type(shadowInput, 'user@example.com');
    await expect(shadowInput).toHaveValue('user@example.com');
    await expect(args.onInput).toHaveBeenCalled();
  },
};

export const Password: Story = {
  args: {
    type: 'password',
    placeholder: 'Enter password',
    onInput: fn(),
  },
  render: (args) => html`
    <dank-input
      type=${args.type}
      placeholder=${args.placeholder}
      @input=${args.onInput}
    ></dank-input>
  `,
  play: async ({ canvasElement, args }) => {
    const inputElement = canvasElement.querySelector('dank-input') as DankInput;
    const shadowInput = inputElement.shadowRoot?.querySelector('input') as HTMLInputElement;

    await userEvent.type(shadowInput, 'SecureP@ssw0rd');
    await expect(args.onInput).toHaveBeenCalled();
  },
};

export const Disabled: Story = {
  args: {
    placeholder: 'Disabled input',
    disabled: true,
    onInput: fn(),
  },
  render: (args) => html`
    <dank-input
      placeholder=${args.placeholder}
      ?disabled=${args.disabled}
      @input=${args.onInput}
    ></dank-input>
  `,
  play: async ({ canvasElement, args }) => {
    const inputElement = canvasElement.querySelector('dank-input') as DankInput;
    const shadowInput = inputElement.shadowRoot?.querySelector('input') as HTMLInputElement;

    // Test: Disabled input should be disabled
    await expect(shadowInput).toBeDisabled();

    // Don't try to interact with disabled inputs - just check state
    await expect(args.onInput).not.toHaveBeenCalled();
  },
};

export const Readonly: Story = {
  args: {
    value: 'Read only value',
    readonly: true,
    onInput: fn(),
  },
  render: (args) => html`
    <dank-input .value=${args.value} ?readonly=${args.readonly} @input=${args.onInput}></dank-input>
  `,
};

export const Error: Story = {
  args: {
    placeholder: 'Invalid input',
    error: true,
    onInput: fn(),
  },
  render: (args) => html`
    <dank-input
      placeholder=${args.placeholder}
      ?error=${args.error}
      @input=${args.onInput}
    ></dank-input>
  `,
};

export const AllStates: Story = {
  args: {
    onInput: fn(),
  },
  render: (args) => html`
    <div style="display: flex; flex-direction: column; gap: var(--dank-gap-md); max-width: 400px;">
      <dank-input placeholder="Default state" @input=${args.onInput}></dank-input>
      <dank-input placeholder="With value" value="Some text" @input=${args.onInput}></dank-input>
      <dank-input placeholder="Disabled" disabled @input=${args.onInput}></dank-input>
      <dank-input
        placeholder="Readonly"
        value="Read only"
        readonly
        @input=${args.onInput}
      ></dank-input>
      <dank-input placeholder="Error state" error @input=${args.onInput}></dank-input>
      <dank-input placeholder="Required" required @input=${args.onInput}></dank-input>
    </div>
  `,
};

export const CustomStyling: Story = {
  args: {
    onInput: fn(),
  },
  render: (args) => html`
    <dank-input
      placeholder="Custom styled input"
      style="
        --input-border-color: #8b5cf6;
        --input-border-color-focus: #7c3aed;
        --input-radius: var(--dank-radius-full);
      "
      @input=${args.onInput}
    ></dank-input>
  `,
};

export const FocusBlurTest: Story = {
  args: {
    placeholder: 'Focus and blur me',
    onInput: fn(),
    onChange: fn(),
    onFocus: fn(),
    onBlur: fn(),
  },
  render: (args) => html`
    <dank-input
      placeholder=${args.placeholder}
      @focus=${args.onFocus}
      @blur=${args.onBlur}
      @input=${args.onInput}
    ></dank-input>
  `,
  play: async ({ canvasElement, args, step }) => {
    const inputElement = canvasElement.querySelector('dank-input') as DankInput;
    const shadowInput = inputElement.shadowRoot?.querySelector('input') as HTMLInputElement;

    await step('Focus and type', async () => {
      // Clear any initialization calls
      args.onFocus.mockClear();
      args.onBlur.mockClear();
      args.onInput.mockClear();

      shadowInput.focus();

      // Just verify focus was called at least once
      await expect(args.onFocus).toHaveBeenCalled();

      shadowInput.value = 'Testing';
      shadowInput.dispatchEvent(new Event('input', { bubbles: true }));

      await expect(args.onInput).toHaveBeenCalled();
      await expect(shadowInput).toHaveValue('Testing');
    });

    await step('Blur the input', async () => {
      shadowInput.blur();
      await expect(args.onBlur).toHaveBeenCalled();
    });
  },
};

export const FormInteraction: Story = {
  args: {
    onInput: fn(),
  },
  render: (args) => html`
    <form style="display: flex; flex-direction: column; gap: var(--dank-gap-md); max-width: 400px;">
      <dank-input
        placeholder="First name"
        name="firstName"
        required
        @input=${args.onInput}
      ></dank-input>
      <dank-input
        placeholder="Last name"
        name="lastName"
        required
        @input=${args.onInput}
      ></dank-input>
      <dank-input
        type="email"
        placeholder="Email"
        name="email"
        required
        @input=${args.onInput}
      ></dank-input>
    </form>
  `,
  play: async ({ canvasElement, _, step }) => {
    const inputs = canvasElement.querySelectorAll('dank-input');

    await step('Fill out the form', async () => {
      const firstNameInput = inputs[0].shadowRoot?.querySelector('input') as HTMLInputElement;
      const lastNameInput = inputs[1].shadowRoot?.querySelector('input') as HTMLInputElement;
      const emailInput = inputs[2].shadowRoot?.querySelector('input') as HTMLInputElement;

      await userEvent.type(firstNameInput, 'John');
      await userEvent.type(lastNameInput, 'Doe');
      await userEvent.type(emailInput, 'john.doe@example.com');

      await expect(firstNameInput).toHaveValue('John');
      await expect(lastNameInput).toHaveValue('Doe');
      await expect(emailInput).toHaveValue('john.doe@example.com');
    });
  },
};
