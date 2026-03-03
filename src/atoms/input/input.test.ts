import { fixture, html, expect, elementUpdated, oneEvent } from '@open-wc/testing';
import { DankInput } from './input.js';
import './input.js';

describe('DankInput', () => {
  describe('Rendering', () => {
    it('renders with default properties', async () => {
      const el = await fixture<DankInput>(html` <dank-input></dank-input> `);

      expect(el.value).to.equal('');
      expect(el.type).to.equal('text');
      expect(el.disabled).to.be.false;
      expect(el.error).to.be.false;

      const input = el.shadowRoot!.querySelector('input');
      expect(input).to.exist;
    });

    it('renders with placeholder', async () => {
      const el = await fixture<DankInput>(html`
        <dank-input placeholder="Enter text"></dank-input>
      `);

      const input = el.shadowRoot!.querySelector('input');
      expect(input?.placeholder).to.equal('Enter text');
    });

    it('renders with initial value', async () => {
      const el = await fixture<DankInput>(html` <dank-input value="Initial"></dank-input> `);

      expect(el.value).to.equal('Initial');
      const input = el.shadowRoot!.querySelector('input');
      expect(input?.value).to.equal('Initial');
    });
  });

  describe('Input Types', () => {
    it('supports text type by default', async () => {
      const el = await fixture<DankInput>(html` <dank-input></dank-input> `);

      const input = el.shadowRoot!.querySelector('input');
      expect(input?.type).to.equal('text');
    });

    it('supports email type', async () => {
      const el = await fixture<DankInput>(html` <dank-input type="email"></dank-input> `);

      const input = el.shadowRoot!.querySelector('input');
      expect(input?.type).to.equal('email');
    });

    it('supports password type', async () => {
      const el = await fixture<DankInput>(html` <dank-input type="password"></dank-input> `);

      const input = el.shadowRoot!.querySelector('input');
      expect(input?.type).to.equal('password');
    });
  });

  describe('States', () => {
    it('can be disabled', async () => {
      const el = await fixture<DankInput>(html` <dank-input disabled></dank-input> `);

      expect(el.disabled).to.be.true;
      const input = el.shadowRoot!.querySelector('input');
      expect(input?.disabled).to.be.true;
    });

    it('can be readonly', async () => {
      const el = await fixture<DankInput>(html` <dank-input readonly></dank-input> `);

      expect(el.readonly).to.be.true;
      const input = el.shadowRoot!.querySelector('input');
      expect(input?.readOnly).to.be.true;
    });

    it('can be required', async () => {
      const el = await fixture<DankInput>(html` <dank-input required></dank-input> `);

      expect(el.required).to.be.true;
      const input = el.shadowRoot!.querySelector('input');
      expect(input?.required).to.be.true;
    });

    it('can show error state', async () => {
      const el = await fixture<DankInput>(html` <dank-input error></dank-input> `);

      expect(el.error).to.be.true;
      expect(el.hasAttribute('error')).to.be.true;
    });
  });

  describe('Value Management', () => {
    it('updates value on input', async () => {
      const el = await fixture<DankInput>(html` <dank-input></dank-input> `);

      const input = el.shadowRoot!.querySelector('input')!;
      input.value = 'New Value';
      input.dispatchEvent(new Event('input'));
      await elementUpdated(el);

      expect(el.value).to.equal('New Value');
    });

    it('updates programmatically', async () => {
      const el = await fixture<DankInput>(html` <dank-input></dank-input> `);

      el.value = 'Updated';
      await elementUpdated(el);

      const input = el.shadowRoot!.querySelector('input');
      expect(input?.value).to.equal('Updated');
    });
  });

  describe('Events', () => {
    it('fires input event on user input', async () => {
      const el = await fixture<DankInput>(html` <dank-input></dank-input> `);

      setTimeout(() => {
        const input = el.shadowRoot!.querySelector('input')!;
        input.value = 'test';
        input.dispatchEvent(new Event('input', { bubbles: true }));
      });

      await oneEvent(el, 'input');
      expect(el.value).to.equal('test');
    });

    it('fires change event on blur after change', async () => {
      const el = await fixture<DankInput>(html` <dank-input></dank-input> `);

      setTimeout(() => {
        const input = el.shadowRoot!.querySelector('input')!;
        input.value = 'test';
        input.dispatchEvent(new Event('change', { bubbles: true }));
      });

      await oneEvent(el, 'change');
    });

    it('fires focus event', async () => {
      const el = await fixture<DankInput>(html` <dank-input></dank-input> `);

      setTimeout(() => {
        const input = el.shadowRoot!.querySelector('input')!;
        input.dispatchEvent(new FocusEvent('focus', { bubbles: true }));
      });

      await oneEvent(el, 'focus');
    });

    it('fires blur event', async () => {
      const el = await fixture<DankInput>(html` <dank-input></dank-input> `);

      setTimeout(() => {
        const input = el.shadowRoot!.querySelector('input')!;
        input.dispatchEvent(new FocusEvent('blur', { bubbles: true }));
      });

      await oneEvent(el, 'blur');
    });
  });

  describe('Validation Attributes', () => {
    it('supports maxlength', async () => {
      const el = await fixture<DankInput>(html` <dank-input maxlength="10"></dank-input> `);

      const input = el.shadowRoot!.querySelector('input');
      expect(input?.maxLength).to.equal(10);
    });

    it('supports minlength', async () => {
      const el = await fixture<DankInput>(html` <dank-input minlength="3"></dank-input> `);

      const input = el.shadowRoot!.querySelector('input');
      expect(input?.minLength).to.equal(3);
    });

    it('supports pattern', async () => {
      const el = await fixture<DankInput>(html` <dank-input pattern="[0-9]+"></dank-input> `);

      const input = el.shadowRoot!.querySelector('input');
      expect(input?.pattern).to.equal('[0-9]+');
    });
  });

  describe('Public Methods', () => {
    it('focus() sets focus on input', async () => {
      const el = await fixture<DankInput>(html` <dank-input></dank-input> `);

      el.focus();
      await elementUpdated(el);

      expect(document.activeElement).to.equal(el);
    });

    it('blur() removes focus from input', async () => {
      const el = await fixture<DankInput>(html` <dank-input></dank-input> `);

      el.focus();
      await elementUpdated(el);
      el.blur();
      await elementUpdated(el);

      expect(document.activeElement).to.not.equal(el);
    });
  });

  describe('Shadow Parts', () => {
    it('exposes input part', async () => {
      const el = await fixture<DankInput>(html` <dank-input></dank-input> `);

      const input = el.shadowRoot!.querySelector('[part="input"]');
      expect(input).to.exist;
    });
  });

  describe('Accessibility', () => {
    it('is accessible', async () => {
      const el = await fixture<DankInput>(html`
        <dank-input placeholder="Enter name"></dank-input>
      `);

      await expect(el).to.be.accessible();
    });

    it('is accessible when disabled', async () => {
      const el = await fixture<DankInput>(html`
        <dank-input disabled placeholder="Disabled"></dank-input>
      `);

      await expect(el).to.be.accessible();
    });

    it('is accessible with error state', async () => {
      const el = await fixture<DankInput>(html`
        <dank-input error placeholder="Error"></dank-input>
      `);

      await expect(el).to.be.accessible();
    });
  });
});
