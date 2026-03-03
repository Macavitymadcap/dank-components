import { LitElement, html, css } from 'lit';
import { customElement, property, query } from 'lit/decorators.js';
import '../../atoms/label/label.js';
import '../../atoms/input/input.js';
import type { DankInput } from '../../atoms/input/input.js';

/**
 * A form field combining a label and input with optional error message.
 * 
 * @slot - Replaces the default input (for custom inputs)
 * @slot helper-text - Additional helper text below the input
 * 
 * @fires input - Fired when the input value changes
 * @fires change - Fired when the input loses focus after value change
 * @fires focus - Fired when the input receives focus
 * @fires blur - Fired when the input loses focus
 * 
 * @csspart label - The label element
 * @csspart input - The input element
 * @csspart error - The error message element
 * @csspart helper - The helper text element
 * 
 * @cssprop --field-gap - Gap between label and input
 * @cssprop --field-error-color - Error message text color
 * @cssprop --field-helper-color - Helper text color
 * 
 * @example
 * ```html
 * <dank-field label="Email" type="email" required>
 * </dank-field>
 * ```
 * 
 * @example
 * ```html
 * <dank-field 
 *   label="Username" 
 *   error="Username is required"
 * >
 * </dank-field>
 * ```
 */
@customElement('dank-field')
export class DankField extends LitElement {
  static styles = css`
    :host {
      display: block;
      
      --field-gap: var(--dank-space-xs);
      --field-error-color: #dc2626; /* Darker red for better contrast (WCAG AA) */
      --field-helper-color: #6b7280; /* Darker gray for better contrast (WCAG AA) */
      --field-font-size-small: var(--dank-font-size-xs);
    }

    .field {
      display: flex;
      flex-direction: column;
      gap: var(--field-gap);
    }

    .error-message {
      color: var(--field-error-color);
      font-size: var(--field-font-size-small);
      margin-top: var(--dank-space-xs);
    }

    .helper-text {
      color: var(--field-helper-color);
      font-size: var(--field-font-size-small);
      margin-top: var(--dank-space-xs);
    }

    .input-wrapper {
      display: flex;
      flex-direction: column;
    }
  `;

  @query('dank-input')
  private _input?: DankInput;

  /**
   * Label text for the field
   */
  @property({ type: String })
  label = '';

  /**
   * Input value
   */
  @property({ type: String })
  value = '';

  /**
   * Input type
   */
  @property({ type: String })
  type: 'text' | 'email' | 'password' | 'tel' | 'url' | 'search' = 'text';

  /**
   * Placeholder text
   */
  @property({ type: String })
  placeholder = '';

  /**
   * Whether the field is required
   */
  @property({ type: Boolean, reflect: true })
  required = false;

  /**
   * Whether the field is disabled
   */
  @property({ type: Boolean, reflect: true })
  disabled = false;

  /**
   * Whether the field is readonly
   */
  @property({ type: Boolean, reflect: true })
  readonly = false;

  /**
   * Error message to display
   */
  @property({ type: String })
  error = '';

  /**
   * Helper text to display below the input
   */
  @property({ type: String, attribute: 'helper-text' })
  helperText = '';

  /**
   * Name attribute for the input
   */
  @property({ type: String })
  name = '';

  /**
   * Maximum length for the input
   */
  @property({ type: Number })
  maxlength?: number;

  /**
   * Minimum length for the input
   */
  @property({ type: Number })
  minlength?: number;

  /**
   * Pattern for validation
   */
  @property({ type: String })
  pattern?: string;

  /**
   * Autocomplete attribute
   */
  @property({ type: String })
  autocomplete?: string;

  /**
   * Unique ID for input-label association
   */
  private _fieldId = `field-${Math.random().toString(36).substr(2, 9)}`;

  private _handleInput(e: Event) {
    const input = e.target as DankInput;
    this.value = input.value;
    this.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
  }

  private _handleChange(e: Event) {
    this.dispatchEvent(new Event('change', { bubbles: true, composed: true }));
  }

  private _handleFocus(e: Event) {
    this.dispatchEvent(new Event('focus', { bubbles: true, composed: true }));
  }

  private _handleBlur(e: Event) {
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
    const hasError = !!this.error;
    const hasHelperText = !!this.helperText;

    return html`
      <div class="field">
        ${this.label
          ? html`
              <dank-label
                for=${this._fieldId}
                ?required=${this.required}
                ?disabled=${this.disabled}
                part="label"
              >
                ${this.label}
              </dank-label>
            `
          : ''}

        <div class="input-wrapper">
          <slot>
            <dank-input
              id=${this._fieldId}
              .value=${this.value}
              type=${this.type}
              placeholder=${this.placeholder}
              ?disabled=${this.disabled}
              ?readonly=${this.readonly}
              ?required=${this.required}
              ?error=${hasError}
              name=${this.name}
              maxlength=${this.maxlength ?? ''}
              minlength=${this.minlength ?? ''}
              pattern=${this.pattern ?? ''}
              autocomplete=${this.autocomplete ?? ''}
              part="input"
              @input=${this._handleInput}
              @change=${this._handleChange}
              @focus=${this._handleFocus}
              @blur=${this._handleBlur}
            ></dank-input>
          </slot>

          ${hasError
            ? html`
                <div class="error-message" part="error" role="alert">
                  ${this.error}
                </div>
              `
            : ''}

          ${hasHelperText && !hasError
            ? html`
                <div class="helper-text" part="helper">
                  <slot name="helper-text">${this.helperText}</slot>
                </div>
              `
            : ''}
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'dank-field': DankField;
  }
}