# Dank Components Architecture Guide

> **For AI Assistants**: This document provides comprehensive instructions for adding new components to the dank-components library. Follow these guidelines exactly to maintain consistency and quality.

## Table of Contents

- [Design Philosophy](#design-philosophy)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Design Token System](#design-token-system)
- [Component Development Workflow](#component-development-workflow)
- [Testing Requirements](#testing-requirements)
- [Storybook Documentation](#storybook-documentation)
- [Code Style Guidelines](#code-style-guidelines)
- [Common Patterns](#common-patterns)

---

## Design Philosophy

### Atomic Design Principles

Components are organized in a hierarchy:

1. **Atoms**: Basic building blocks (buttons, inputs, labels)
2. **Molecules**: Simple combinations of atoms (form fields with labels)
3. **Organisms**: Complex UI components (forms, cards, navigation)
4. **Templates**: Page-level layouts (optional)

### Core Principles

- **Web Standards First**: Use native Web Components APIs
- **Framework Agnostic**: Works with React, Vue, Angular, or vanilla JS
- **Accessibility**: WCAG 2.1 AA compliance minimum
- **Customizable**: Design tokens for easy theming
- **TypeScript**: Full type safety and IntelliSense
- **Tested**: 80%+ code coverage minimum

---

## Technology Stack

### Runtime & Build Tools
- **Runtime**: Bun v1.3+ (Node.js 20+ compatible)
- **Build**: Vite 7.x + TypeScript 5.9+
- **Transpiler**: esbuild (via @web/dev-server-esbuild)

### Component Framework
- **Lit 3.3+**: Efficient Web Components library
  - Reactive properties with decorators
  - Tagged template literals for HTML
  - CSS-in-JS with `css` tagged templates

### Testing Infrastructure
- **Web Test Runner 0.20+**: Real browser testing
- **@open-wc/testing 4.0+**: Fixtures and assertions
- **Playwright**: Chromium browser automation
- **Mocha**: Test framework
- **Chai**: Assertions

### Documentation
- **Storybook 10.2+**: Interactive component playground
- **@storybook/web-components-vite**: Vite integration
- **@storybook/test**: Interaction testing
- **JSDoc**: API documentation

---

## Project Structure

```
dank-components/
├── src/
│   ├── tokens/                    # Design tokens (CSS)
│   │   ├── colors.css             # Color palette
│   │   ├── typography.css         # Font system
│   │   ├── spacing.css            # Spacing scale
│   │   ├── layout.css             # Layout utilities
│   │   └── index.css              # Aggregates all tokens
│   │
│   ├── atoms/                     # Atomic components
│   │   └── [component-name]/
│   │       ├── [component-name].ts        # Component implementation
│   │       ├── [component-name].test.ts   # Unit tests
│   │       └── [component-name].stories.ts # Storybook stories
│   │
│   ├── molecules/                 # Molecular components
│   │   └── [component-name]/      # Same structure as atoms
│   │
│   ├── organisms/                 # Organism components
│   │   └── [component-name]/      # Same structure as atoms
│   │
│   └── index.ts                   # Main entry point
│
├── .storybook/                    # Storybook config
│   ├── main.ts                    # Storybook configuration
│   ├── preview.ts                 # Global preview settings
│   └── preview-head.html          # Loads design tokens
│
├── web-test-runner.config.js      # Test configuration
├── tsconfig.json                  # TypeScript configuration
├── package.json                   # Dependencies & scripts
├── README.md                      # User documentation
└── ARCHITECTURE.md                # This file
```

---

## Design Token System

### Token Organization

Design tokens are organized into **pure CSS modules** in `src/tokens/`:

#### 1. Colors (`colors.css`)
```css
:root {
  /* Brand Colors */
  --dank-color-primary: #6366f1;
  --dank-color-primary-hover: #4f46e5;
  --dank-color-secondary: #8b5cf6;
  
  /* Semantic Colors */
  --dank-color-success: #10b981;
  --dank-color-error: #ef4444;
  --dank-color-warning: #f59e0b;
  
  /* Neutral Colors */
  --dank-color-text: #1f2937;
  --dank-color-surface: #ffffff;
  --dank-color-border: #e5e7eb;
}
```

#### 2. Typography (`typography.css`)
```css
:root {
  --dank-font-family: system-ui, sans-serif;
  --dank-font-size-sm: 0.875rem;
  --dank-font-size-md: 1rem;
  --dank-font-weight-normal: 400;
  --dank-font-weight-semibold: 600;
  --dank-line-height-normal: 1.5;
}
```

#### 3. Spacing (`spacing.css`)
```css
:root {
  --dank-space-xs: 0.25rem;
  --dank-space-sm: 0.5rem;
  --dank-space-md: 1rem;
  --dank-space-lg: 1.5rem;
  
  /* Component-specific */
  --dank-padding-input: var(--dank-space-sm) var(--dank-space-md);
  --dank-padding-button: var(--dank-space-sm) var(--dank-space-lg);
}
```

#### 4. Layout (`layout.css`)
```css
:root {
  --dank-radius-sm: 0.25rem;
  --dank-radius-md: 0.5rem;
  --dank-border-width-base: 1px;
  --dank-shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1);
  --dank-focus-ring: 0 0 0 3px rgb(59 130 246 / 0.5);
  --dank-transition-fast: 150ms ease;
}
```

### Token Usage in Components

Components use tokens with component-specific overrides:

```typescript
static styles = css`
  :host {
    /* Component tokens with global fallbacks */
    --button-bg: var(--dank-color-primary);
    --button-padding: var(--dank-padding-button);
    --button-radius: var(--dank-radius-md);
  }
  
  button {
    background: var(--button-bg);
    padding: var(--button-padding);
    border-radius: var(--button-radius);
  }
`;
```

### Adding New Tokens

1. **Identify the category**: colors, typography, spacing, or layout
2. **Follow naming convention**: `--dank-[category]-[name]`
3. **Add to appropriate CSS file** in `src/tokens/`
4. **Document in JSDoc** if it's component-specific
5. **Use existing tokens as fallbacks** when possible

---

## Component Development Workflow

### Step 1: Plan the Component

Before writing code:

1. **Determine atomic level**: Is it an atom, molecule, or organism?
2. **Define API**: What props/attributes will it have?
3. **List states**: Default, hover, active, disabled, error, etc.
4. **Sketch variants**: Different visual styles (primary, secondary, etc.)
5. **Consider accessibility**: Keyboard navigation, ARIA attributes, screen readers

### Step 2: Create Component Files

Create a new directory in the appropriate atomic level:

```bash
mkdir -p src/atoms/my-component
touch src/atoms/my-component/my-component.ts
touch src/atoms/my-component/my-component.test.ts
touch src/atoms/my-component/my-component.stories.ts
```

### Step 3: Implement the Component

#### Template: Basic Component (`my-component.ts`)

```typescript
import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';

/**
 * A brief description of the component.
 * 
 * @slot - Default slot description
 * @slot named-slot - Named slot description
 * 
 * @fires custom-event - Fired when something happens
 * 
 * @csspart part-name - The internal element that can be styled
 * 
 * @cssprop --component-bg - Background color
 * @cssprop --component-color - Text color
 */
@customElement('dank-my-component')
export class DankMyComponent extends LitElement {
  static styles = css`
    :host {
      display: block;
      
      /* Component tokens with fallbacks to global tokens */
      --component-bg: var(--dank-color-surface);
      --component-color: var(--dank-color-text);
      --component-padding: var(--dank-space-md);
      --component-radius: var(--dank-radius-md);
    }

    :host([disabled]) {
      opacity: 0.6;
      pointer-events: none;
    }

    .component-wrapper {
      background: var(--component-bg);
      color: var(--component-color);
      padding: var(--component-padding);
      border-radius: var(--component-radius);
      transition: all var(--dank-transition-fast);
    }

    .component-wrapper:hover {
      /* Hover styles */
    }
  `;

  /**
   * Brief description of the property
   */
  @property({ type: String, reflect: true })
  variant: 'primary' | 'secondary' = 'primary';

  @property({ type: Boolean, reflect: true })
  disabled = false;

  /**
   * Private method to handle events
   */
  private _handleClick() {
    if (this.disabled) return;
    
    this.dispatchEvent(new CustomEvent('custom-event', {
      detail: { /* event data */ },
      bubbles: true,
      composed: true,
    }));
  }

  render() {
    return html`
      <div class="component-wrapper" part="wrapper">
        <slot></slot>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'dank-my-component': DankMyComponent;
  }
}
```

#### Key Implementation Rules

1. **Use `@customElement` decorator** with `'dank-'` prefix
2. **Define styles with `css` tagged template**
3. **Use design tokens** for all styling values
4. **Reflect important properties** with `reflect: true`
5. **Document with JSDoc** - slots, events, CSS parts, CSS properties
6. **Dispatch custom events** with `bubbles: true, composed: true`
7. **Expose shadow parts** for external styling
8. **Add to global type map** for TypeScript support

### Step 4: Write Unit Tests

#### Template: Component Tests (`my-component.test.ts`)

```typescript
import { fixture, html, expect, elementUpdated } from '@open-wc/testing';
import { DankMyComponent } from './my-component.js';
import './my-component.js';

describe('DankMyComponent', () => {
  describe('Rendering', () => {
    it('renders with default properties', async () => {
      const el = await fixture<DankMyComponent>(html`
        <dank-my-component>Content</dank-my-component>
      `);

      expect(el.variant).to.equal('primary');
      expect(el.disabled).to.be.false;
    });

    it('renders slot content', async () => {
      const el = await fixture<DankMyComponent>(html`
        <dank-my-component>
          <span>Slotted Content</span>
        </dank-my-component>
      `);

      const slot = el.shadowRoot!.querySelector('slot');
      expect(slot).to.exist;
    });
  });

  describe('Properties', () => {
    it('applies variant attribute', async () => {
      const el = await fixture<DankMyComponent>(html`
        <dank-my-component variant="secondary"></dank-my-component>
      `);

      expect(el.variant).to.equal('secondary');
      expect(el.getAttribute('variant')).to.equal('secondary');
    });

    it('handles disabled state', async () => {
      const el = await fixture<DankMyComponent>(html`
        <dank-my-component disabled></dank-my-component>
      `);

      expect(el.disabled).to.be.true;
      expect(el.hasAttribute('disabled')).to.be.true;
    });

    it('updates properties reactively', async () => {
      const el = await fixture<DankMyComponent>(html`
        <dank-my-component></dank-my-component>
      `);

      el.variant = 'secondary';
      await elementUpdated(el);

      expect(el.getAttribute('variant')).to.equal('secondary');
    });
  });

  describe('Events', () => {
    it('fires custom events', async () => {
      const el = await fixture<DankMyComponent>(html`
        <dank-my-component></dank-my-component>
      `);

      let eventFired = false;
      el.addEventListener('custom-event', () => { eventFired = true; });

      // Trigger the event
      el.click();

      expect(eventFired).to.be.true;
    });
  });

  describe('Shadow Parts', () => {
    it('exposes shadow parts', async () => {
      const el = await fixture<DankMyComponent>(html`
        <dank-my-component></dank-my-component>
      `);

      const part = el.shadowRoot!.querySelector('[part="wrapper"]');
      expect(part).to.exist;
    });
  });

  describe('Accessibility', () => {
    it('is accessible', async () => {
      const el = await fixture<DankMyComponent>(html`
        <dank-my-component>Accessible Content</dank-my-component>
      `);

      await expect(el).to.be.accessible();
    });
  });
});
```

#### Testing Guidelines

1. **Test all public properties** - default values, updates, reflection
2. **Test all states** - variants, disabled, error, etc.
3. **Test events** - dispatching, bubbling, composed
4. **Test accessibility** - use `expect(el).to.be.accessible()`
5. **Test shadow parts** - ensure they're exposed
6. **Query shadow DOM** - use `el.shadowRoot.querySelector()`
7. **Use fixtures** - `await fixture<Type>(html`...`)`
8. **Wait for updates** - `await elementUpdated(el)`

### Step 5: Create Storybook Stories

#### Template: Component Stories (`my-component.stories.ts`)

```typescript
import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import { expect, fn, userEvent, within } from '@storybook/test';
import './my-component';

const meta: Meta = {
  title: 'Atoms/MyComponent',  // Use appropriate category
  component: 'dank-my-component',
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary'],
      description: 'Visual variant of the component',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the component is disabled',
    },
    onCustomEvent: { action: 'custom-event' },
  },
};

export default meta;
type Story = StoryObj;

export const Primary: Story = {
  args: {
    variant: 'primary',
    disabled: false,
    onCustomEvent: fn(),
  },
  render: (args) => html`
    <dank-my-component 
      variant=${args.variant}
      ?disabled=${args.disabled}
      @custom-event=${args.onCustomEvent}
    >
      Primary Content
    </dank-my-component>
  `,
  play: async ({ canvasElement, args }) => {
    const element = canvasElement.querySelector('dank-my-component');
    
    // Test interactions
    await userEvent.click(element);
    await expect(args.onCustomEvent).toHaveBeenCalled();
  },
};

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    onCustomEvent: fn(),
  },
  render: (args) => html`
    <dank-my-component variant=${args.variant}>
      Secondary Content
    </dank-my-component>
  `,
};

export const Disabled: Story = {
  args: {
    disabled: true,
    onCustomEvent: fn(),
  },
  render: (args) => html`
    <dank-my-component ?disabled=${args.disabled}>
      Disabled Component
    </dank-my-component>
  `,
  play: async ({ canvasElement, args }) => {
    const element = canvasElement.querySelector('dank-my-component');
    
    // Verify disabled state
    await expect(element.disabled).toBe(true);
    await expect(args.onCustomEvent).not.toHaveBeenCalled();
  },
};

export const AllVariants: Story = {
  args: {
    onCustomEvent: fn(),
  },
  render: (args) => html`
    <div style="display: flex; gap: var(--dank-gap-md);">
      <dank-my-component variant="primary">Primary</dank-my-component>
      <dank-my-component variant="secondary">Secondary</dank-my-component>
    </div>
  `,
};

export const CustomStyling: Story = {
  args: {
    onCustomEvent: fn(),
  },
  render: (args) => html`
    <dank-my-component
      style="
        --component-bg: #ec4899;
        --component-color: white;
      "
    >
      Custom Styled
    </dank-my-component>
  `,
};

export const InteractionTest: Story = {
  args: {
    variant: 'primary',
    onCustomEvent: fn(),
  },
  render: (args) => html`
    <dank-my-component 
      variant=${args.variant}
      @custom-event=${args.onCustomEvent}
    >
      Click to Test
    </dank-my-component>
  `,
  play: async ({ canvasElement, args, step }) => {
    const element = canvasElement.querySelector('dank-my-component');

    await step('Initial state', async () => {
      await expect(element).toBeInTheDocument();
      await expect(element.disabled).toBe(false);
    });

    await step('User interaction', async () => {
      // For shadow DOM elements, query the shadow root
      const shadowElement = element.shadowRoot.querySelector('.component-wrapper');
      await userEvent.click(shadowElement);
      await expect(args.onCustomEvent).toHaveBeenCalled();
    });
  },
};
```

#### Story Guidelines

1. **Create fresh mocks per story** - use `fn()` in each story's args
2. **Show all variants** - create stories for each visual variant
3. **Demonstrate states** - disabled, error, loading, etc.
4. **Add interaction tests** - use `play` functions with steps
5. **Show customization** - example with CSS custom properties
6. **Handle shadow DOM** - query `shadowRoot` for interactions
7. **Clear mocks when needed** - use `args.onEvent.mockClear()`
8. **Group related stories** - use story names like "AllVariants"

### Step 6: Export the Component

Add your component to `src/index.ts`:

```typescript
export { DankMyComponent } from './atoms/my-component/my-component.js';
```

### Step 7: Run Tests and Verify

```bash
# Run unit tests
bun test

# Run with coverage
bun test:coverage

# Start Storybook
bun run dev

# Build the library
bun run build
```

---

## Testing Requirements

### Coverage Thresholds

Maintained in `web-test-runner.config.js`:

```javascript
coverageConfig: {
  threshold: {
    statements: 80,
    branches: 75,
    functions: 80,
    lines: 80,
  },
}
```

### What to Test

✅ **Required Tests:**
- Default property values
- Property updates and reactivity
- Attribute reflection
- All variants/states
- Event dispatching
- Shadow DOM structure
- Shadow parts exposure
- Accessibility compliance

❌ **Don't Test:**
- CSS styling specifics (visual regression is separate)
- Browser-specific quirks
- Third-party library internals

### Testing Shadow DOM

Web Components use Shadow DOM, which requires special querying:

```typescript
// ❌ Wrong - won't find shadow elements
const button = el.querySelector('button');

// ✅ Correct - query the shadow root
const button = el.shadowRoot!.querySelector('button');

// For interactions in Storybook
const element = canvasElement.querySelector('dank-my-component');
const shadowButton = element.shadowRoot.querySelector('button');
await userEvent.click(shadowButton);
```

### Common Test Patterns

#### Testing Property Reflection
```typescript
it('reflects property to attribute', async () => {
  const el = await fixture<DankButton>(html`
    <dank-button></dank-button>
  `);

  el.variant = 'secondary';
  await elementUpdated(el);

  expect(el.getAttribute('variant')).to.equal('secondary');
});
```

#### Testing Events
```typescript
it('dispatches custom event', async () => {
  const el = await fixture<DankButton>(html`
    <dank-button></dank-button>
  `);

  let eventDetail = null;
  el.addEventListener('my-event', (e: CustomEvent) => {
    eventDetail = e.detail;
  });

  el.click();
  expect(eventDetail).to.not.be.null;
});
```

#### Testing Accessibility
```typescript
it('is accessible', async () => {
  const el = await fixture(html`
    <dank-button>Click me</dank-button>
  `);

  await expect(el).to.be.accessible();
});
```

### Shadow DOM and Accessibility - Known Limitations ⚠️

**Important**: When building molecules and organisms that compose atomic components, automated accessibility tools (axe-core) may report false positives due to Shadow DOM encapsulation.

#### Common False Positives in Storybook

You may see these violations even when components are actually accessible:

1. **"Form elements must have labels" (form-field-multiple-labels)**
   - **Why it happens**: Automated tools cannot follow `for` attribute references across shadow boundaries
   - **Reality**: Labels work correctly via custom click handlers that programmatically focus inputs
   - **What to do**: Accept these violations in Storybook; test manually by clicking labels

2. **"Color contrast errors"**
   - **Why it happens**: Tools may not correctly calculate contrast when styles are inherited across shadow roots
   - **Reality**: Colors are hardcoded with proper contrast ratios
   - **What to do**: Use hardcoded colors with verified contrast (see below)

3. **"ARIA attribute references"**
   - **Why it happens**: Tools cannot follow ARIA ID references across shadow DOM
   - **Reality**: Custom event handlers maintain proper associations
   - **What to do**: Test with screen readers to verify

#### How to Verify Actual Accessibility

Even with tool violations, verify manually:

✅ **Keyboard Navigation**
- Tab through all interactive elements
- Enter/Space activate buttons
- Arrow keys work in select/radio groups
- Escape closes modals/dropdowns

✅ **Label Functionality**  
- Click labels to focus inputs
- Labels announce input purpose to screen readers

✅ **Screen Reader Testing**
- VoiceOver (macOS): Cmd+F5
- NVDA (Windows): Free download
- Check announcements match expected behavior

✅ **Color Contrast**
- Use [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)
- Minimum 4.5:1 for normal text (WCAG AA)
- Minimum 3:1 for large text

#### Color Contrast Requirements

Always use colors meeting WCAG AA standards:

```typescript
// ✅ Good - verified contrast ratios
static styles = css`
  :host {
    --field-error-color: #dc2626;  /* 7:1 contrast on white */
    --field-helper-color: #6b7280; /* 4.54:1 on white */
    --label-color-disabled: #6b7280; /* 4.54:1 on white */
  }
`;

// ❌ Bad - insufficient contrast
static styles = css`
  :host {
    --field-error-color: var(--dank-color-error); /* May be too light */
    --field-helper-color: var(--dank-color-text-secondary); /* May fail */
  }
`;
```

#### Testing Molecule/Organism Accessibility

For components with nested shadow DOM, test structure instead of running full accessibility checks:

```typescript
describe('Accessibility', () => {
  // Test atomic components with full a11y check
  it('button is accessible', async () => {
    const el = await fixture<DankButton>(html`
      <dank-button>Click</dank-button>
    `);
    await expect(el).to.be.accessible();
  });

  // Test molecules by verifying structure
  it('field has proper structure', async () => {
    const el = await fixture<DankField>(html`
      <dank-field label="Email" required></dank-field>
    `);

    const label = el.shadowRoot!.querySelector('dank-label');
    const input = el.shadowRoot!.querySelector('dank-input');

    expect(label).to.exist;
    expect(input).to.exist;
    expect(label?.required).to.be.true;
  });

  it('error has role="alert"', async () => {
    const el = await fixture<DankField>(html`
      <dank-field label="Email" error="Required"></dank-field>
    `);

    const errorMsg = el.shadowRoot!.querySelector('.error-message');
    expect(errorMsg?.getAttribute('role')).to.equal('alert');
  });
});
```

#### References

Shadow DOM accessibility limitations are documented:
- [axe-core issue #3214](https://github.com/dequelabs/axe-core/issues/3214)
- [WHATWG HTML discussion](https://github.com/whatwg/html/issues/3219)
- [Open-wc accessibility](https://open-wc.org/guides/developing-components/accessibility/)

**Summary**: If labels click correctly, keyboard navigation works, and screen readers announce properly, your components ARE accessible despite tool warnings.

---

## Storybook Documentation

### Story Organization

Stories are organized by atomic level:

- **Atoms/ComponentName**
- **Molecules/ComponentName**
- **Organisms/ComponentName**

### Essential Stories

Every component should have:

1. **Default/Primary**: Shows the default state
2. **Variants**: One story per variant (secondary, outline, etc.)
3. **States**: Disabled, error, loading, etc.
4. **All Variants**: Side-by-side comparison
5. **Custom Styling**: Example of CSS customization
6. **Interaction Test**: Automated interaction testing

### Actions Tab

Use for event logging:

```typescript
argTypes: {
  onClick: { action: 'clicked' },
  onInput: { action: 'input' },
  onChange: { action: 'change' },
}
```

### Interactions Tab

Use `play` functions for automated testing:

```typescript
play: async ({ canvasElement, args, step }) => {
  const element = canvasElement.querySelector('dank-my-component');

  await step('Description of test', async () => {
    // Perform action
    await userEvent.click(element);
    
    // Assert result
    await expect(args.onClick).toHaveBeenCalled();
  });
}
```

### Controls Panel

Make properties controllable:

```typescript
argTypes: {
  variant: {
    control: 'select',
    options: ['primary', 'secondary', 'outline'],
    description: 'Visual variant of the component',
  },
  size: {
    control: 'select',
    options: ['small', 'medium', 'large'],
  },
  disabled: {
    control: 'boolean',
  },
  label: {
    control: 'text',
  },
}
```

---

## Code Style Guidelines

### TypeScript

```typescript
// ✅ Use explicit types for public APIs
@property({ type: String })
variant: 'primary' | 'secondary' = 'primary';

// ✅ Use private prefix for internal methods
private _handleClick() { }

// ✅ Use descriptive parameter names
private _handleInput(event: InputEvent) { }

// ❌ Don't use 'any' type
// ❌ Don't export internal helpers
```

### CSS

```css
/* ✅ Use design tokens */
background: var(--dank-color-primary);

/* ✅ Use component-specific tokens */
:host {
  --button-bg: var(--dank-color-primary);
}

/* ✅ Use :host() for variants */
:host([variant="secondary"]) {
  --button-bg: var(--dank-color-secondary);
}

/* ❌ Don't hardcode values */
/* background: #6366f1; */

/* ❌ Don't use !important */
```

### HTML Templates

```typescript
// ✅ Use Lit's html tag
render() {
  return html`
    <button part="button" @click=${this._handleClick}>
      <slot></slot>
    </button>
  `;
}

// ✅ Use ? for boolean attributes
html`<button ?disabled=${this.disabled}>`;

// ✅ Use . for properties
html`<input .value=${this.value}>`;

// ✅ Use @ for event listeners
html`<button @click=${this.handleClick}>`;

// ❌ Don't use string interpolation for attributes
// html`<button disabled="${this.disabled}">` 
```

### JSDoc Comments

```typescript
/**
 * Brief one-line description.
 * 
 * Longer description with more details if needed.
 * Can span multiple lines.
 * 
 * @slot - Default slot description
 * @slot icon - Icon slot before text
 * 
 * @fires click - Fired when button is clicked
 * @fires change - Fired when value changes
 * 
 * @csspart button - The native button element
 * @csspart label - The button label
 * 
 * @cssprop --button-bg - Background color
 * @cssprop --button-color - Text color
 * @cssprop --button-padding - Internal padding
 * 
 * @example
 * ```html
 * <dank-button variant="primary">
 *   Click me
 * </dank-button>
 * ```
 */
```

---

## Common Patterns

### Pattern: Forwarding Focus

For form components that need to forward focus:

```typescript
@query('input')
private _input!: HTMLInputElement;

/**
 * Sets focus on the input
 */
public focus() {
  this._input?.focus();
}

/**
 * Removes focus from the input
 */
public blur() {
  this._input?.blur();
}
```

### Pattern: Preventing Disabled Clicks

For clickable components:

```typescript
private _handleClick(e: MouseEvent) {
  if (this.disabled) {
    e.preventDefault();
    e.stopImmediatePropagation();
    return;
  }
  
  this.dispatchEvent(new CustomEvent('click', {
    bubbles: true,
    composed: true,
  }));
}

connectedCallback() {
  super.connectedCallback();
  this.addEventListener('click', this._handleClick);
}

disconnectedCallback() {
  super.disconnectedCallback();
  this.removeEventListener('click', this._handleClick);
}
```

### Pattern: Form Association

For form-associated custom elements:

```typescript
// Add formAssociated static property
static formAssociated = true;

private _internals: ElementInternals;

constructor() {
  super();
  this._internals = this.attachInternals();
}

// Update form value
private _updateFormValue() {
  this._internals.setFormValue(this.value);
}
```

### Pattern: Reactive Updates

For derived state:

```typescript
@property({ type: String })
firstName = '';

@property({ type: String })
lastName = '';

willUpdate(changedProperties: PropertyValues) {
  // Compute derived values before render
  if (changedProperties.has('firstName') || changedProperties.has('lastName')) {
    this._fullName = `${this.firstName} ${this.lastName}`.trim();
  }
}
```

### Pattern: Conditional Rendering

```typescript
render() {
  return html`
    <div>
      ${this.showIcon ? html`<span class="icon">★</span>` : ''}
      <slot></slot>
      ${this.error ? html`<span class="error">${this.errorMessage}</span>` : ''}
    </div>
  `;
}
```

### Pattern: Repeating Elements

```typescript
@property({ type: Array })
items: string[] = [];

render() {
  return html`
    <ul>
      ${this.items.map(item => html`
        <li>${item}</li>
      `)}
    </ul>
  `;
}
```

---

## Checklist for New Components

Use this checklist when adding a new component:

### Implementation
- [ ] Component file created (`[name].ts`)
- [ ] Uses `@customElement` decorator with `dank-` prefix
- [ ] All properties documented with JSDoc
- [ ] Uses design tokens for all styling
- [ ] Exposes CSS custom properties for theming
- [ ] Exposes shadow parts with `part` attribute
- [ ] Dispatches events with `bubbles: true, composed: true`
- [ ] Handles disabled state appropriately
- [ ] Added to `src/index.ts` exports
- [ ] TypeScript types declared in global namespace

### Testing
- [ ] Test file created (`[name].test.ts`)
- [ ] Tests rendering with default properties
- [ ] Tests all property values and updates
- [ ] Tests all variants/states
- [ ] Tests event dispatching
- [ ] Tests shadow parts exposure
- [ ] Tests accessibility with `expect(el).to.be.accessible()`
- [ ] All tests pass (`bun test`)
- [ ] Coverage meets 80% threshold

### Documentation
- [ ] Stories file created (`[name].stories.ts`)
- [ ] Default/Primary story created
- [ ] Story for each variant
- [ ] Story for each state (disabled, error, etc.)
- [ ] "All Variants" comparison story
- [ ] "Custom Styling" example story
- [ ] Interaction test with `play` function
- [ ] ArgTypes defined with descriptions
- [ ] Actions added for all events
- [ ] Stories render correctly in Storybook

### Quality
- [ ] No TypeScript errors
- [ ] No ESLint warnings
- [ ] Follows naming conventions
- [ ] Follows code style guidelines
- [ ] Git commit messages are descriptive

---

## Troubleshooting

### Common Issues

#### Issue: Tests fail with "window is not defined"
**Solution**: Make sure you're running `bun run test` (not `bun test`), which uses Web Test Runner.

#### Issue: Storybook can't find stories
**Solution**: Stories must be named `*.stories.ts` and placed in component directories.

#### Issue: Component not rendering in Storybook
**Solution**: Make sure you import the component file: `import './my-component'`

#### Issue: Shadow DOM elements not found in tests
**Solution**: Query the shadow root: `el.shadowRoot.querySelector('button')`

#### Issue: Events firing multiple times in tests
**Solution**: Create fresh mocks per story: `args: { onClick: fn() }`

#### Issue: TypeScript errors with Lit decorators
**Solution**: Ensure `experimentalDecorators: true` and `useDefineForClassFields: false` in tsconfig.json

#### Issue: CSS custom properties not working
**Solution**: Check that tokens are imported in `.storybook/preview-head.html`

---

## Getting Help

### Resources

- **Lit Documentation**: https://lit.dev/docs/
- **Web Test Runner**: https://modern-web.dev/docs/test-runner/overview/
- **Storybook for Web Components**: https://storybook.js.org/docs/web-components/get-started/introduction
- **Open Web Components**: https://open-wc.org/

### Internal Documentation

- **README.md**: User-facing documentation
- **ARCHITECTURE.md**: This file (component development guide)
- **Storybook**: Interactive component documentation at http://localhost:6006

### Support Channels

- Open an issue on GitHub
- Ask in team chat/Discord
- Review existing components for patterns

---

## Summary

When adding a new component:

1. ✅ Plan the component (atomic level, API, states)
2. ✅ Create component file with Lit + TypeScript
3. ✅ Use design tokens for all styling
4. ✅ Write comprehensive unit tests (80%+ coverage)
5. ✅ Create Storybook stories with interactions
6. ✅ Export from `src/index.ts`
7. ✅ Run tests and verify in Storybook
8. ✅ Follow the checklist above

**Quality Standards:**
- 80%+ test coverage
- All tests pass
- Accessible (WCAG 2.1 AA)
- Documented with JSDoc
- Customizable via CSS custom properties
- Works in all modern browsers