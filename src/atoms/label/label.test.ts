import { fixture, html, expect, elementUpdated } from '@open-wc/testing';
import { DankLabel } from './label.js';
import './label.js';

describe('DankLabel', () => {
  describe('Rendering', () => {
    it('renders with default properties', async () => {
      const el = await fixture<DankLabel>(html`
        <dank-label>Username</dank-label>
      `);

      expect(el.for).to.equal('');
      expect(el.required).to.be.false;
      expect(el.disabled).to.be.false;
      
      const label = el.shadowRoot!.querySelector('label');
      expect(label).to.exist;
    });

    it('renders slot content correctly', async () => {
      const el = await fixture<DankLabel>(html`
        <dank-label>
          <span>Complex Label</span>
        </dank-label>
      `);

      const slot = el.shadowRoot!.querySelector('slot');
      expect(slot).to.exist;
    });

    it('renders required indicator when required is true', async () => {
      const el = await fixture<DankLabel>(html`
        <dank-label required>Required Field</dank-label>
      `);

      const indicator = el.shadowRoot!.querySelector('.required-indicator');
      expect(indicator).to.exist;
      expect(indicator?.textContent).to.equal('*');
    });

    it('does not render required indicator when required is false', async () => {
      const el = await fixture<DankLabel>(html`
        <dank-label>Optional Field</dank-label>
      `);

      const indicator = el.shadowRoot!.querySelector('.required-indicator');
      expect(indicator).to.not.exist;
    });
  });

  describe('Properties', () => {
    it('applies for attribute', async () => {
      const el = await fixture<DankLabel>(html`
        <dank-label for="test-input">Label</dank-label>
      `);

      expect(el.for).to.equal('test-input');
      expect(el.getAttribute('for')).to.equal('test-input');
      
      const label = el.shadowRoot!.querySelector('label');
      expect(label?.getAttribute('for')).to.equal('test-input');
    });

    it('handles required property', async () => {
      const el = await fixture<DankLabel>(html`
        <dank-label required>Label</dank-label>
      `);

      expect(el.required).to.be.true;
      expect(el.hasAttribute('required')).to.be.true;
    });

    it('handles disabled property', async () => {
      const el = await fixture<DankLabel>(html`
        <dank-label disabled>Label</dank-label>
      `);

      expect(el.disabled).to.be.true;
      expect(el.hasAttribute('disabled')).to.be.true;
    });

    it('updates properties reactively', async () => {
      const el = await fixture<DankLabel>(html`
        <dank-label>Label</dank-label>
      `);

      el.required = true;
      await elementUpdated(el);

      expect(el.hasAttribute('required')).to.be.true;
      const indicator = el.shadowRoot!.querySelector('.required-indicator');
      expect(indicator).to.exist;
    });

    it('updates for attribute reactively', async () => {
      const el = await fixture<DankLabel>(html`
        <dank-label>Label</dank-label>
      `);

      el.for = 'new-input';
      await elementUpdated(el);

      expect(el.getAttribute('for')).to.equal('new-input');
      const label = el.shadowRoot!.querySelector('label');
      expect(label?.getAttribute('for')).to.equal('new-input');
    });
  });

  describe('States', () => {
    it('applies disabled state', async () => {
      const el = await fixture<DankLabel>(html`
        <dank-label disabled>Disabled Label</dank-label>
      `);

      expect(el.disabled).to.be.true;
      expect(el.hasAttribute('disabled')).to.be.true;
    });

    it('can be both required and disabled', async () => {
      const el = await fixture<DankLabel>(html`
        <dank-label required disabled>Label</dank-label>
      `);

      expect(el.required).to.be.true;
      expect(el.disabled).to.be.true;
      
      const indicator = el.shadowRoot!.querySelector('.required-indicator');
      expect(indicator).to.exist;
    });
  });

  describe('Shadow Parts', () => {
    it('exposes label part', async () => {
      const el = await fixture<DankLabel>(html`
        <dank-label>Label</dank-label>
      `);

      const part = el.shadowRoot!.querySelector('[part="label"]');
      expect(part).to.exist;
      expect(part?.tagName.toLowerCase()).to.equal('label');
    });
  });

  describe('Accessibility', () => {
    it('is accessible', async () => {
      const el = await fixture<DankLabel>(html`
        <dank-label for="test-input">Username</dank-label>
      `);

      await expect(el).to.be.accessible();
    });

    it('is accessible when required', async () => {
      const el = await fixture<DankLabel>(html`
        <dank-label required>Required Field</dank-label>
      `);

      await expect(el).to.be.accessible();
    });

    it('is accessible when disabled', async () => {
      const el = await fixture<DankLabel>(html`
        <dank-label disabled>Disabled Label</dank-label>
      `);

      await expect(el).to.be.accessible();
    });

    it('has title on required indicator', async () => {
      const el = await fixture<DankLabel>(html`
        <dank-label required>Label</dank-label>
      `);

      const indicator = el.shadowRoot!.querySelector('.required-indicator');
      expect(indicator?.getAttribute('title')).to.equal('required');
      expect(indicator?.getAttribute('aria-hidden')).to.equal('true');
    });
  });
});