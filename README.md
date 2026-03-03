# Dank Components

A modern Web Components library built with Lit, following atomic design principles. Features a comprehensive design token system, full TypeScript support, and extensive testing infrastructure.

## 🎯 Features

- **Web Components**: Framework-agnostic components using native Web Components API
- **Lit Framework**: Efficient, declarative templating with reactive properties
- **Atomic Design**: Organized component hierarchy (Atoms → Molecules → Organisms → Templates)
- **Design Tokens**: Pure CSS custom properties for theming and customization
- **TypeScript**: Full type safety and IntelliSense support
- **Storybook**: Interactive component development and documentation
- **Unit Testing**: Comprehensive test coverage with Web Test Runner
- **Accessibility**: Built-in a11y testing and WCAG AA compliance
  - ⚠️ Note: Automated tools may report false positives due to Shadow DOM encapsulation. See [ARCHITECTURE.md](./ARCHITECTURE.md#shadow-dom-and-accessibility---known-limitations-️) for details.
- **Modern Tooling**: Bun runtime, Vite bundling, esbuild transpilation

## 📦 Installation

```bash
npm install dank-components
# or
yarn add dank-components
# or
bun add dank-components
```

## 🚀 Quick Start

### Import Components

```typescript
import 'dank-components';
// or import specific components
import 'dank-components/button';
import 'dank-components/input';
```

### Import Design Tokens

```css
@import 'dank-components/tokens';
```

### Use in HTML

```html
<dank-button variant="primary" size="medium">
  Click Me
</dank-button>

<dank-input 
  placeholder="Enter your name"
  type="text"
  required
></dank-input>
```

### Use in Lit/React/Vue/etc

```typescript
import { html } from 'lit';

const template = html`
  <dank-button 
    variant="secondary"
    @click=${handleClick}
  >
    Submit
  </dank-button>
`;
```

## 🎨 Theming

Dank Components uses CSS custom properties for theming. Override tokens to customize:

```css
:root {
  /* Brand Colors */
  --dank-color-primary: #your-brand-color;
  --dank-color-secondary: #your-secondary-color;
  
  /* Typography */
  --dank-font-family: 'Your Font', sans-serif;
  --dank-font-size-md: 1rem;
  
  /* Spacing */
  --dank-space-md: 1rem;
  
  /* Border Radius */
  --dank-radius-md: 0.5rem;
}
```

### Component-Level Customization

```html
<dank-button style="
  --button-bg: #ec4899;
  --button-bg-hover: #db2777;
  --button-radius: 9999px;
">
  Custom Button
</dank-button>
```

## 📚 Available Components

### Atoms
- **`<dank-button>`**: Customizable button with variants (primary, secondary, outline, ghost)
- **`<dank-input>`**: Text input with validation states (error, disabled, readonly)

### Coming Soon
- Molecules: Field, Card
- Organisms: Form
- Templates: Login, Dashboard

## 🛠️ Development

### Prerequisites

- [Bun](https://bun.sh/) v1.3+ (or Node.js v20+)
- TypeScript 5.9+

### Setup

```bash
# Clone the repository
git clone https://github.com/yourusername/dank-components.git
cd dank-components

# Install dependencies
bun install

# Start Storybook development server
bun run dev
```

### Available Scripts

```bash
# Development
bun run dev              # Start Storybook on http://localhost:6006

# Testing
bun run test             # Run unit tests once
bun run test:watch       # Run tests in watch mode
bun run test:coverage    # Run tests with coverage report

# Building
bun run build            # Build the library
bun run build-storybook  # Build Storybook static site
bun run preview          # Preview production build
```

## 🧪 Testing

Components are tested with:
- **Unit Tests**: Web Test Runner with Playwright
- **Accessibility Tests**: axe-core integration via @open-wc/testing
- **Interaction Tests**: Storybook play functions
- **Coverage**: 80%+ threshold for statements, functions, and lines

Run tests:
```bash
bun test
```

View coverage report:
```bash
bun test:coverage
open coverage/lcov-report/index.html
```

## 📖 Documentation

- **Storybook**: Interactive component playground at `http://localhost:6006`
- **API Docs**: Auto-generated from JSDoc comments
- **Architecture Guide**: See [ARCHITECTURE.md](./ARCHITECTURE.md) for detailed component development guide

## 🏗️ Project Structure

```
dank-components/
├── src/
│   ├── tokens/              # Design tokens (CSS)
│   │   ├── colors.css
│   │   ├── typography.css
│   │   ├── spacing.css
│   │   ├── layout.css
│   │   └── index.css
│   ├── atoms/               # Atomic components
│   │   ├── button/
│   │   │   ├── button.ts
│   │   │   ├── button.test.ts
│   │   │   └── button.stories.ts
│   │   └── input/
│   ├── molecules/           # Composite components
│   ├── organisms/           # Complex components
│   └── index.ts            # Main entry point
├── .storybook/             # Storybook configuration
├── coverage/               # Test coverage reports
├── dist/                   # Built output
└── web-test-runner.config.js
```

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](./CONTRIBUTING.md) for details.

### Quick Contribution Steps

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-component`)
3. Follow the [Architecture Guide](./ARCHITECTURE.md) for component development
4. Add tests and stories
5. Ensure all tests pass (`bun test`)
6. Commit your changes (`git commit -m 'Add amazing component'`)
7. Push to the branch (`git push origin feature/amazing-component`)
8. Open a Pull Request

## 📄 License

MIT © [Your Name]

## 🙏 Acknowledgments

- Built with [Lit](https://lit.dev/)
- Inspired by [Atomic Design](https://atomicdesign.bradfrost.com/)
- Testing with [Web Test Runner](https://modern-web.dev/docs/test-runner/overview/)
- Documentation with [Storybook](https://storybook.js.org/)

## 📞 Support

- 📧 Email: your.email@example.com
- 💬 Discord: [Your Discord Server]
- 🐛 Issues: [GitHub Issues](https://github.com/yourusername/dank-components/issues)