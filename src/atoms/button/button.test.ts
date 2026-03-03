import { fixture, html, expect, elementUpdated } from '@open-wc/testing';
import { DankButton } from './button.js';
import './button.js';

describe('DankButton', () => {
  describe('Rendering', () => {
    it('renders with default properties', async () => {
      const el = await fixture<DankButton>(html` <dank-button>Click me</dank-button> `);

      expect(el.variant).to.equal('primary');
      expect(el.size).to.equal('medium');
      expect(el.disabled).to.be.false;
      expect(el.fullWidth).to.be.false;

      const button = el.shadowRoot!.querySelector('button');
      expect(button).to.exist;
      expect(el?.innerText?.trim()).to.equal('Click me');
    });

    it('renders slot content correctly', async () => {
      const el = await fixture<DankButton>(html`
        <dank-button>
          <span>Complex Content</span>
        </dank-button>
      `);

      const slot = el.shadowRoot!.querySelector('slot');
      expect(slot).to.exist;
    });
  });

  describe('Variants', () => {
    it('applies primary variant by default', async () => {
      const el = await fixture<DankButton>(html` <dank-button>Primary</dank-button> `);

      expect(el.variant).to.equal('primary');
      expect(el.getAttribute('variant')).to.equal('primary');
    });

    it('applies secondary variant', async () => {
      const el = await fixture<DankButton>(html`
        <dank-button variant="secondary">Secondary</dank-button>
      `);

      expect(el.variant).to.equal('secondary');
      expect(el.getAttribute('variant')).to.equal('secondary');
    });

    it('applies outline variant', async () => {
      const el = await fixture<DankButton>(html`
        <dank-button variant="outline">Outline</dank-button>
      `);

      expect(el.variant).to.equal('outline');
    });

    it('applies ghost variant', async () => {
      const el = await fixture<DankButton>(html`
        <dank-button variant="ghost">Ghost</dank-button>
      `);

      expect(el.variant).to.equal('ghost');
    });
  });

  describe('Sizes', () => {
    it('applies medium size by default', async () => {
      const el = await fixture<DankButton>(html` <dank-button>Medium</dank-button> `);

      expect(el.size).to.equal('medium');
    });

    it('applies small size', async () => {
      const el = await fixture<DankButton>(html` <dank-button size="small">Small</dank-button> `);

      expect(el.size).to.equal('small');
      expect(el.getAttribute('size')).to.equal('small');
    });

    it('applies large size', async () => {
      const el = await fixture<DankButton>(html` <dank-button size="large">Large</dank-button> `);

      expect(el.size).to.equal('large');
      expect(el.getAttribute('size')).to.equal('large');
    });
  });

  describe('Disabled State', () => {
    it('is not disabled by default', async () => {
      const el = await fixture<DankButton>(html` <dank-button>Enabled</dank-button> `);

      expect(el.disabled).to.be.false;
      const button = el.shadowRoot!.querySelector('button');
      expect(button?.disabled).to.be.false;
    });

    it('disables the button when disabled is true', async () => {
      const el = await fixture<DankButton>(html` <dank-button disabled>Disabled</dank-button> `);

      expect(el.disabled).to.be.true;
      const button = el.shadowRoot!.querySelector('button');
      expect(button?.disabled).to.be.true;
    });

    it('reflects disabled attribute', async () => {
      const el = await fixture<DankButton>(html` <dank-button>Test</dank-button> `);

      el.disabled = true;
      await elementUpdated(el);

      expect(el.hasAttribute('disabled')).to.be.true;
    });
  });

  describe('Full Width', () => {
    it('is not full width by default', async () => {
      const el = await fixture<DankButton>(html` <dank-button>Normal</dank-button> `);

      expect(el.fullWidth).to.be.false;
    });

    it('applies full width', async () => {
      const el = await fixture<DankButton>(html`
        <dank-button full-width>Full Width</dank-button>
      `);

      expect(el.fullWidth).to.be.true;
      expect(el.hasAttribute('full-width')).to.be.true;
    });
  });

  describe('Button Type', () => {
    it('has type="button" by default', async () => {
      const el = await fixture<DankButton>(html` <dank-button>Default</dank-button> `);

      const button = el.shadowRoot!.querySelector('button');
      expect(button?.type).to.equal('button');
    });

    it('supports type="submit"', async () => {
      const el = await fixture<DankButton>(html` <dank-button type="submit">Submit</dank-button> `);

      const button = el.shadowRoot!.querySelector('button');
      expect(button?.type).to.equal('submit');
    });

    it('supports type="reset"', async () => {
      const el = await fixture<DankButton>(html` <dank-button type="reset">Reset</dank-button> `);

      const button = el.shadowRoot!.querySelector('button');
      expect(button?.type).to.equal('reset');
    });
  });

  describe('Events', () => {
    it('fires click events when clicked', async () => {
      const el = await fixture<DankButton>(html` <dank-button>Click</dank-button> `);

      let clicked = false;
      el.addEventListener('click', () => {
        clicked = true;
      });

      const button = el.shadowRoot!.querySelector('button')!;
      button.click();

      expect(clicked).to.be.true;
    });

    it('does not fire click events when disabled', async () => {
      const el = await fixture<DankButton>(html` <dank-button disabled>Click</dank-button> `);

      let clicked = false;
      el.addEventListener('click', () => {
        clicked = true;
      });

      el.click();

      expect(clicked).to.be.false;
    });
  });

  describe('Shadow Parts', () => {
    it('exposes button part', async () => {
      const el = await fixture<DankButton>(html` <dank-button>Test</dank-button> `);

      const button = el.shadowRoot!.querySelector('[part="button"]');
      expect(button).to.exist;
    });
  });

  describe('Accessibility', () => {
    it('is accessible', async () => {
      const el = await fixture<DankButton>(html` <dank-button>Accessible Button</dank-button> `);

      await expect(el).to.be.accessible();
    });

    it('is accessible when disabled', async () => {
      const el = await fixture<DankButton>(html`
        <dank-button disabled>Disabled Button</dank-button>
      `);

      await expect(el).to.be.accessible();
    });
  });
});
