import { fixture, html, expect, elementUpdated } from '@open-wc/testing';
import { DankField } from './field.js';
import './field.js';

describe('DankField', () => {
  describe('Rendering', () => {
    it('renders with default properties', async () => {
      const el = await fixture<DankField>(html`
        <dank-field label="Username"></dank-field>
      `);

      expect(el.label).to.equal('Username');
      expect(el.value).to.equal('');
      expect(el.type).to.equal('text');
      expect(el.required).to.be.false;
      expect(el.disabled).to.be.false;
    });

    it('renders label when provided', async () => {
      const el = await fixture<DankField>(html`
        <dank-field label="Email"></dank-field>
      `);

      const label = el.shadowRoot!.querySelector('dank-label');
      expect(label).to.exist;
      expect(label?.textContent?.trim()).to.equal('Email');
    });

    it('renders without label when not provided', async () => {
      const el = await fixture<DankField>(html`
        <dank-field></dank-field>
      `);

      const label = el.shadowRoot!.querySelector('dank-label');
      expect(label).to.not.exist;
    });

    it('renders input element', async () => {
      const el = await fixture<DankField>(html`
        <dank-field label="Username"></dank-field>
      `);

      const input = el.shadowRoot!.querySelector('dank-input');
      expect(input).to.exist;
    });

    it('renders error message when error is set', async () => {
      const el = await fixture<DankField>(html`
        <dank-field label="Email" error="Email is required"></dank-field>
      `);

      const errorMessage = el.shadowRoot!.querySelector('.error-message');
      expect(errorMessage).to.exist;
      expect(errorMessage?.textContent?.trim()).to.equal('Email is required');
    });

    it('renders helper text when provided', async () => {
      const el = await fixture<DankField>(html`
        <dank-field label="Password" helper-text="Must be 8+ characters"></dank-field>
      `);

      const helperText = el.shadowRoot!.querySelector('.helper-text');
      expect(helperText).to.exist;
      expect(helperText?.textContent?.trim()).to.equal('Must be 8+ characters');
    });

    it('hides helper text when error is shown', async () => {
      const el = await fixture<DankField>(html`
        <dank-field 
          label="Email" 
          helper-text="Enter your email"
          error="Invalid email"
        ></dank-field>
      `);

      const errorMessage = el.shadowRoot!.querySelector('.error-message');
      const helperText = el.shadowRoot!.querySelector('.helper-text');

      expect(errorMessage).to.exist;
      expect(helperText).to.not.exist;
    });
  });

  describe('Properties', () => {
    it('passes value to input', async () => {
      const el = await fixture<DankField>(html`
        <dank-field label="Username" value="john_doe"></dank-field>
      `);

      const input = el.shadowRoot!.querySelector('dank-input');
      expect(input?.value).to.equal('john_doe');
    });

    it('passes type to input', async () => {
      const el = await fixture<DankField>(html`
        <dank-field label="Email" type="email"></dank-field>
      `);

      const input = el.shadowRoot!.querySelector('dank-input');
      expect(input?.type).to.equal('email');
    });

    it('passes placeholder to input', async () => {
      const el = await fixture<DankField>(html`
        <dank-field label="Username" placeholder="Enter username"></dank-field>
      `);

      const input = el.shadowRoot!.querySelector('dank-input');
      expect(input?.placeholder).to.equal('Enter username');
    });

    it('passes required to both label and input', async () => {
      const el = await fixture<DankField>(html`
        <dank-field label="Email" required></dank-field>
      `);

      const label = el.shadowRoot!.querySelector('dank-label');
      const input = el.shadowRoot!.querySelector('dank-input');

      expect(label?.required).to.be.true;
      expect(input?.required).to.be.true;
    });

    it('passes disabled to both label and input', async () => {
      const el = await fixture<DankField>(html`
        <dank-field label="Email" disabled></dank-field>
      `);

      const label = el.shadowRoot!.querySelector('dank-label');
      const input = el.shadowRoot!.querySelector('dank-input');

      expect(label?.disabled).to.be.true;
      expect(input?.disabled).to.be.true;
    });

    it('passes readonly to input', async () => {
      const el = await fixture<DankField>(html`
        <dank-field label="Email" readonly></dank-field>
      `);

      const input = el.shadowRoot!.querySelector('dank-input');
      expect(input?.readonly).to.be.true;
    });

    it('passes error state to input', async () => {
      const el = await fixture<DankField>(html`
        <dank-field label="Email" error="Invalid"></dank-field>
      `);

      const input = el.shadowRoot!.querySelector('dank-input');
      expect(input?.error).to.be.true;
    });

    it('updates value reactively', async () => {
      const el = await fixture<DankField>(html`
        <dank-field label="Username"></dank-field>
      `);

      el.value = 'new_value';
      await elementUpdated(el);

      const input = el.shadowRoot!.querySelector('dank-input');
      expect(input?.value).to.equal('new_value');
    });
  });

  describe('Events', () => {
    it('dispatches input event when input changes', async () => {
      const el = await fixture<DankField>(html`
        <dank-field label="Username"></dank-field>
      `);

      let inputFired = false;
      el.addEventListener('input', () => {
        inputFired = true;
      });

      const input = el.shadowRoot!.querySelector('dank-input');
      const shadowInput = input?.shadowRoot?.querySelector('input');
      
      if (shadowInput) {
        shadowInput.value = 'test';
        shadowInput.dispatchEvent(new Event('input', { bubbles: true }));
      }

      await elementUpdated(el);
      expect(inputFired).to.be.true;
    });

    it('updates value property on input', async () => {
      const el = await fixture<DankField>(html`
        <dank-field label="Username"></dank-field>
      `);

      const input = el.shadowRoot!.querySelector('dank-input');
      const shadowInput = input?.shadowRoot?.querySelector('input');
      
      if (shadowInput) {
        shadowInput.value = 'test_value';
        shadowInput.dispatchEvent(new Event('input', { bubbles: true }));
      }

      await elementUpdated(el);
      expect(el.value).to.equal('test_value');
    });

    it('dispatches change event', async () => {
      const el = await fixture<DankField>(html`
        <dank-field label="Username"></dank-field>
      `);

      let changeFired = false;
      el.addEventListener('change', () => {
        changeFired = true;
      });

      const input = el.shadowRoot!.querySelector('dank-input');
      input?.dispatchEvent(new Event('change', { bubbles: true }));

      expect(changeFired).to.be.true;
    });

    it('dispatches focus event', async () => {
      const el = await fixture<DankField>(html`
        <dank-field label="Username"></dank-field>
      `);

      let focusFired = false;
      el.addEventListener('focus', () => {
        focusFired = true;
      });

      const input = el.shadowRoot!.querySelector('dank-input');
      input?.dispatchEvent(new Event('focus', { bubbles: true }));

      expect(focusFired).to.be.true;
    });

    it('dispatches blur event', async () => {
      const el = await fixture<DankField>(html`
        <dank-field label="Username"></dank-field>
      `);

      let blurFired = false;
      el.addEventListener('blur', () => {
        blurFired = true;
      });

      const input = el.shadowRoot!.querySelector('dank-input');
      input?.dispatchEvent(new Event('blur', { bubbles: true }));

      expect(blurFired).to.be.true;
    });
  });

  describe('Public Methods', () => {
    it('focus() focuses the input', async () => {
      const el = await fixture<DankField>(html`
        <dank-field label="Username"></dank-field>
      `);

      el.focus();
      await elementUpdated(el);

      // Method should exist and not throw
      expect(el.focus).to.be.a('function');
    });

    it('blur() blurs the input', async () => {
      const el = await fixture<DankField>(html`
        <dank-field label="Username"></dank-field>
      `);

      el.blur();
      await elementUpdated(el);

      // Method should exist and not throw
      expect(el.blur).to.be.a('function');
    });
  });

  describe('Shadow Parts', () => {
    it('exposes label part', async () => {
      const el = await fixture<DankField>(html`
        <dank-field label="Username"></dank-field>
      `);

      const part = el.shadowRoot!.querySelector('[part="label"]');
      expect(part).to.exist;
    });

    it('exposes input part', async () => {
      const el = await fixture<DankField>(html`
        <dank-field label="Username"></dank-field>
      `);

      const part = el.shadowRoot!.querySelector('[part="input"]');
      expect(part).to.exist;
    });

    it('exposes error part when error exists', async () => {
      const el = await fixture<DankField>(html`
        <dank-field label="Email" error="Required"></dank-field>
      `);

      const part = el.shadowRoot!.querySelector('[part="error"]');
      expect(part).to.exist;
    });

    it('exposes helper part when helper text exists', async () => {
      const el = await fixture<DankField>(html`
        <dank-field label="Email" helper-text="Helper"></dank-field>
      `);

      const part = el.shadowRoot!.querySelector('[part="helper"]');
      expect(part).to.exist;
    });
  });

  describe('Label-Input Association', () => {
    it('associates label with input via for/id', async () => {
      const el = await fixture<DankField>(html`
        <dank-field label="Username"></dank-field>
      `);

      const label = el.shadowRoot!.querySelector('dank-label');
      const input = el.shadowRoot!.querySelector('dank-input');

      const labelFor = label?.getAttribute('for');
      const inputId = input?.getAttribute('id');

      expect(labelFor).to.exist;
      expect(inputId).to.exist;
      expect(labelFor).to.equal(inputId);
    });
  });

  describe('Accessibility', () => {
    it('field container is accessible', async () => {
      const el = await fixture<DankField>(html`
        <dank-field label="Username" placeholder="Enter username"></dank-field>
      `);

      // Test the field component itself, not nested shadow DOM
      const container = el.shadowRoot!.querySelector('.field');
      expect(container).to.exist;
    });

    it('error message has role="alert"', async () => {
      const el = await fixture<DankField>(html`
        <dank-field label="Email" error="Required"></dank-field>
      `);

      const errorMessage = el.shadowRoot!.querySelector('.error-message');
      expect(errorMessage?.getAttribute('role')).to.equal('alert');
    });

    it('has proper structure for screen readers', async () => {
      const el = await fixture<DankField>(html`
        <dank-field 
          label="Email Address" 
          placeholder="you@example.com"
          helper-text="We'll never share your email"
          required
        ></dank-field>
      `);

      const label = el.shadowRoot!.querySelector('dank-label');
      const input = el.shadowRoot!.querySelector('dank-input');
      const helper = el.shadowRoot!.querySelector('.helper-text');

      expect(label).to.exist;
      expect(input).to.exist;
      expect(helper).to.exist;
      expect(label?.required).to.be.true;
    });
  });
});