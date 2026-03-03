import { LitElement, html, css } from 'lit';
import { customElement, property, query } from 'lit/decorators.js';

/**
 * A customizable text input component.
 *
 * @fires input - Fired when the input value changes
 * @fires change - Fired when the input loses focus after value change
 * @fires focus - Fired when the input receives focus
 * @fires blur - Fired when the input loses focus
 *
 * @csspart input - The native input element
 *
 * @cssprop --input-bg - Background color
 * @cssprop --input-color - Text color
 * @cssprop --input-border-color - Border color
 * @cssprop --input-border-color-focus - Border color when focused
 * @cssprop --input-border-color-error - Border color when in error state
 * @cssprop --input-padding - Padding
 * @cssprop --input-radius - Border radius
 */
@customElement('dank-input')
export class DankInput extends LitElement {
  static styles = css`
    :host {
      display: block;

      --input-bg: var(--dank-color-surface);
      --input-color: var(--dank-color-text);
      --input-border-color: var(--dank-color-border);
      --input-border-color-focus: var(--dank-color-border-focus);
      --input-border-color-error: var(--dank-color-border-error);
      --input-padding: var(--dank-padding-input);
      --input-radius: var(--dank-radius-md);
      --input-border-width: var(--dank-border-width-base);
    }

    :host([disabled]) {
      opacity: 0.6;
      pointer-events: none;
    }

    :host([error]) {
      --input-border-color: var(--input-border-color-error);
    }

    input {
      width: 100%;
      padding: var(--input-padding);
      background: var(--input-bg);
      color: var(--input-color);
      border: var(--input-border-width) solid var(--input-border-color);
      border-radius: var(--input-radius);
      font-family: var(--dank-font-family);
      font-size: var(--dank-font-size-md);
      line-height: var(--dank-line-height-normal);
      transition: all var(--dank-transition-fast);
      outline: none;
    }

    input::placeholder {
      color: var(--dank-color-text-disabled);
    }

    input:hover:not(:disabled) {
      border-color: var(--input-border-color-focus);
    }

    input:focus {
      border-color: var(--input-border-color-focus);
      box-shadow: var(--dank-focus-ring);
    }

    input:disabled {
      background: var(--dank-color-surface-secondary);
      cursor: not-allowed;
    }

    :host([error]) input:focus {
      box-shadow: var(--dank-focus-ring-error);
    }
  `;

  @query('input')
  private _input!: HTMLInputElement;

  @property({ type: String })
  value = '';

  @property({ type: String })
  placeholder = '';

  @property({ type: String })
  type: 'text' | 'email' | 'password' | 'tel' | 'url' | 'search' = 'text';

  @property({ type: Boolean, reflect: true })
  disabled = false;

  @property({ type: Boolean, reflect: true })
  readonly = false;

  @property({ type: Boolean, reflect: true })
  required = false;

  @property({ type: Boolean, reflect: true })
  error = false;

  @property({ type: String })
  name = '';

  @property({ type: Number })
  maxlength?: number;

  @property({ type: Number })
  minlength?: number;

  @property({ type: String })
  pattern?: string;

  @property({ type: String })
  autocomplete?: string;

  private _handleInput(e: Event) {
    const input = e.target as HTMLInputElement;
    this.value = input.value;
    this.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
  }

  private _handleChange() {
    this.dispatchEvent(new Event('change', { bubbles: true, composed: true }));
  }

  private _handleFocus() {
    this.dispatchEvent(new Event('focus', { bubbles: true, composed: true }));
  }

  private _handleBlur() {
    this.dispatchEvent(new Event('blur', { bubbles: true, composed: true }));
  }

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

  render() {
    return html`
      <input
        part="input"
        type=${this.type}
        .value=${this.value}
        placeholder=${this.placeholder}
        ?disabled=${this.disabled}
        ?readonly=${this.readonly}
        ?required=${this.required}
        name=${this.name}
        maxlength=${this.maxlength ?? ''}
        minlength=${this.minlength ?? ''}
        pattern=${this.pattern ?? ''}
        @input=${this._handleInput}
        @change=${this._handleChange}
        @focus=${this._handleFocus}
        @blur=${this._handleBlur}
      />
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'dank-input': DankInput;
  }
}
