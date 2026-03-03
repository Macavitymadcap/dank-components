import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';

/**
 * A customizable label component for form inputs.
 * 
 * @slot - Label text content
 * 
 * @csspart label - The native label element
 * 
 * @cssprop --label-color - Text color
 * @cssprop --label-color-disabled - Text color when disabled
 * @cssprop --label-font-size - Font size
 * @cssprop --label-font-weight - Font weight
 * @cssprop --label-line-height - Line height
 * @cssprop --label-margin-bottom - Bottom margin (for spacing from input)
 * 
 * @example
 * ```html
 * <dank-label for="email-input">Email Address</dank-label>
 * <dank-input id="email-input" type="email"></dank-input>
 * ```
 * 
 * @example
 * ```html
 * <dank-label required>Username</dank-label>
 * ```
 */
@customElement('dank-label')
export class DankLabel extends LitElement {
  static styles = css`
    :host {
      display: inline-block;
      
      /* Component tokens with fallbacks to global tokens */
      --label-color: var(--dank-color-text);
      --label-color-disabled: #6b7280; /* Improved contrast - meets WCAG AA */
      --label-color-required: var(--dank-color-error);
      --label-font-size: var(--dank-font-size-sm);
      --label-font-weight: var(--dank-font-weight-medium);
      --label-line-height: var(--dank-line-height-normal);
      --label-margin-bottom: var(--dank-space-xs);
    }

    :host([disabled]) {
      --label-color: var(--label-color-disabled);
    }

    label {
      display: inline-flex;
      align-items: center;
      gap: var(--dank-space-xs);
      color: var(--label-color);
      font-family: var(--dank-font-family);
      font-size: var(--label-font-size);
      font-weight: var(--label-font-weight);
      line-height: var(--label-line-height);
      margin-bottom: var(--label-margin-bottom);
      cursor: pointer;
    }

    :host([disabled]) label {
      cursor: not-allowed;
    }

    .required-indicator {
      color: var(--label-color-required);
      margin-left: var(--dank-space-xs);
    }

    ::slotted(*) {
      color: inherit;
      font: inherit;
    }
  `;

  /**
   * Associates the label with a form control by ID
   */
  @property({ type: String, reflect: true })
  for = '';

  /**
   * Whether the associated field is required
   */
  @property({ type: Boolean, reflect: true })
  required = false;

  /**
   * Whether the label is disabled (typically when associated input is disabled)
   */
  @property({ type: Boolean, reflect: true })
  disabled = false;

  /**
   * Handles click events to ensure proper label-input association
   */
  private _handleClick(e: MouseEvent) {
    if (this.disabled) {
      e.preventDefault();
      e.stopImmediatePropagation();
      return;
    }

    // If 'for' attribute is set, find the target element
    if (this.for) {
      // First try to find in the same shadow root (for components like dank-field)
      let target = this.getRootNode() instanceof ShadowRoot
        ? (this.getRootNode() as ShadowRoot).getElementById(this.for)
        : null;
      
      // Fall back to document.getElementById for light DOM
      if (!target) {
        target = document.getElementById(this.for);
      }

      if (target) {
        // If target is a custom element with shadow DOM, find the input inside
        if (target.shadowRoot) {
          const input = target.shadowRoot.querySelector('input, textarea, select');
          if (input instanceof HTMLElement) {
            input.focus();
            e.preventDefault();
          }
        } else if (target instanceof HTMLInputElement || 
                   target instanceof HTMLTextAreaElement || 
                   target instanceof HTMLSelectElement) {
          // Native input element
          target.focus();
          e.preventDefault();
        }
      }
    }
  }

  connectedCallback() {
    super.connectedCallback();
    this.addEventListener('click', this._handleClick);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.removeEventListener('click', this._handleClick);
  }

  render() {
    return html`
      <label part="label" for=${this.for || ''}>
        <slot></slot>
        ${this.required
          ? html`<span class="required-indicator" title="required" aria-hidden="true">*</span>`
          : ''}
      </label>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'dank-label': DankLabel;
  }
}