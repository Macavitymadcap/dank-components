# Contributing to Dank Components

Thank you for your interest in contributing to Dank Components! This guide will help you get started.

## 🚀 Getting Started

### Prerequisites

- [Bun](https://bun.sh/) v1.3+ (or Node.js v20+)
- Git
- A code editor (VS Code recommended)

### Setup

1. **Fork and clone the repository**
   ```bash
   git clone https://github.com/yourusername/dank-components.git
   cd dank-components
   ```

2. **Install dependencies**
   ```bash
   bun install
   ```

3. **Install recommended VS Code extensions**
   - Open the project in VS Code
   - When prompted, install the recommended extensions
   - Or manually install: Prettier, ESLint, Lit Plugin, Storybook

4. **Start Storybook**
   ```bash
   bun run dev
   ```

## 📋 Development Workflow

### Before You Start

1. Create a new branch for your feature/fix
   ```bash
   git checkout -b feature/my-new-component
   ```

2. Make sure all tests pass
   ```bash
   bun test
   ```

### Code Quality Standards

We maintain high code quality through:
- **TypeScript**: Strict type checking
- **ESLint**: Code linting for consistency
- **Prettier**: Automatic code formatting
- **Tests**: 80%+ code coverage requirement

### Commands

```bash
# Development
bun run dev              # Start Storybook

# Testing
bun test                 # Run tests once
bun run test:watch       # Run tests in watch mode
bun run test:coverage    # Run tests with coverage

# Linting
bun run lint             # Check for linting errors
bun run lint:fix         # Fix linting errors automatically

# Formatting
bun run format           # Format all files with Prettier
bun run format:check     # Check if files are formatted

# Type Checking
bun run type-check       # Run TypeScript type checking

# Validation (runs all checks)
bun run validate         # Type check + lint + format check + tests
```

### Pre-Commit Checklist

Before committing, ensure:

1. ✅ **Code is formatted**
   ```bash
   bun run format
   ```

2. ✅ **No linting errors**
   ```bash
   bun run lint:fix
   ```

3. ✅ **TypeScript compiles**
   ```bash
   bun run type-check
   ```

4. ✅ **All tests pass**
   ```bash
   bun test
   ```

5. ✅ **Or run everything at once**
   ```bash
   bun run validate
   ```

## 🏗️ Adding a New Component

Follow the [Architecture Guide](./ARCHITECTURE.md) for detailed instructions. Quick summary:

1. **Determine atomic level** (atom, molecule, or organism)

2. **Create component directory**
   ```bash
   mkdir -p src/atoms/my-component
   ```

3. **Create required files**
   - `my-component.ts` - Component implementation
   - `my-component.test.ts` - Unit tests
   - `my-component.stories.ts` - Storybook stories

4. **Export from index**
   Add export to `src/index.ts`

5. **Run validation**
   ```bash
   bun run validate
   ```

## 📝 Code Style Guidelines

### TypeScript

```typescript
// ✅ Good
export class DankButton extends LitElement {
  @property({ type: String, reflect: true })
  variant: 'primary' | 'secondary' = 'primary';
  
  private _handleClick() {
    // ...
  }
}

// ❌ Bad
export class DankButton extends LitElement {
  @property()
  variant: any = 'primary';  // Use specific types
  
  handleClick() {  // Use private prefix for internal methods
    // ...
  }
}
```

### CSS

```css
/* ✅ Good - Use design tokens */
:host {
  --button-bg: var(--dank-color-primary);
}

button {
  background: var(--button-bg);
}

/* ❌ Bad - Hardcoded values */
button {
  background: #6366f1;
}
```

### Lit Templates

```typescript
// ✅ Good
render() {
  return html`
    <button 
      ?disabled=${this.disabled}
      @click=${this._handleClick}
    >
      <slot></slot>
    </button>
  `;
}

// ❌ Bad
render() {
  return html`
    <button 
      disabled="${this.disabled}"
      onclick="${this._handleClick}"
    >
      <slot></slot>
    </button>
  `;
}
```

## 🧪 Testing Guidelines

### Required Tests

Every component must have tests for:
- ✅ Default rendering
- ✅ All properties and their updates
- ✅ All variants/states
- ✅ Event dispatching
- ✅ Shadow parts
- ✅ Accessibility (using `expect(el).to.be.accessible()`)

### Test Example

```typescript
describe('DankMyComponent', () => {
  it('renders with default properties', async () => {
    const el = await fixture<DankMyComponent>(html`
      <dank-my-component>Content</dank-my-component>
    `);

    expect(el.variant).to.equal('primary');
    await expect(el).to.be.accessible();
  });
});
```

### Coverage Requirements

- **Statements**: 80% minimum
- **Branches**: 75% minimum
- **Functions**: 80% minimum
- **Lines**: 80% minimum

## 📚 Documentation

### JSDoc Comments

All public APIs must have JSDoc comments:

```typescript
/**
 * A brief description of the component.
 * 
 * @slot - Default slot description
 * @fires custom-event - Description of when it fires
 * @csspart button - The internal button element
 * @cssprop --button-bg - Background color
 */
```

### Storybook Stories

Every component needs:
- **Default story**: Basic usage
- **Variant stories**: One per variant
- **State stories**: Disabled, error, etc.
- **All variants story**: Side-by-side comparison
- **Custom styling story**: Example with CSS properties
- **Interaction test**: Automated testing with `play` function

## 🔍 Pull Request Process

1. **Create a PR** with a clear title and description

2. **PR Title Format**
   ```
   feat: add label atom component
   fix: resolve focus issue in input
   docs: update README with new examples
   test: add missing tests for button
   ```

3. **PR Checklist**
   - [ ] Code follows style guidelines
   - [ ] All tests pass (`bun test`)
   - [ ] Linting passes (`bun run lint`)
   - [ ] Formatting is correct (`bun run format:check`)
   - [ ] Type checking passes (`bun run type-check`)
   - [ ] Documentation is updated (if needed)
   - [ ] Storybook stories are included
   - [ ] Tests achieve 80%+ coverage

4. **Review Process**
   - Maintainers will review your PR
   - Address any feedback
   - Once approved, your PR will be merged

## 🐛 Reporting Bugs

When reporting bugs, please include:

1. **Description**: Clear description of the issue
2. **Steps to reproduce**: How to recreate the bug
3. **Expected behavior**: What should happen
4. **Actual behavior**: What actually happens
5. **Environment**: Browser, OS, Node/Bun version
6. **Screenshots**: If applicable

## 💡 Suggesting Features

We love feature suggestions! Please:

1. Check if the feature already exists or is planned
2. Open an issue with the `feature` label
3. Describe the feature and its use case
4. Provide examples if possible

## 📄 License

By contributing, you agree that your contributions will be licensed under the MIT License.

## 🙏 Thank You!

Your contributions make Dank Components better for everyone. Thank you for being part of the community!

## 📞 Need Help?

- 📖 Read the [Architecture Guide](./ARCHITECTURE.md)
- 💬 Join our [Discord](https://discord.gg/yourdiscord)
- 📧 Email: your.email@example.com