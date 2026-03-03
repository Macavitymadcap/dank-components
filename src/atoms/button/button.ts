import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';

/**
 * A customizable button component with multiple variants.
 *
 * @slot - Button content
 * @csspart button - The native button element
 *
 * @cssprop --button-bg - Background color
 * @cssprop --button-bg-hover - Hover background color
 * @cssprop --button-bg-active - Active background color
 * @cssprop --button-color - Text color
 * @cssprop --button-border-color - Border color
 * @cssprop --button-padding - Padding
 * @cssprop --button-radius - Border radius
 */
@customElement('dank-button')
export class DankButton extends LitElement {
  static styles = css`
    :host {
      display: inline-block;

      /* Component-specific token overrides */
      --button-bg: var(--dank-color-primary);
      --button-bg-hover: var(--dank-color-primary-hover);
      --button-bg-active: var(--dank-color-primary-active);
      --button-color: var(--dank-color-text-inverse);
      --button-padding: var(--dank-padding-button);
      --button-radius: var(--dank-radius-md);
      --button-border-width: var(--dank-border-width-base);
      --button-border-color: transparent;
    }

    :host([variant='secondary']) {
      --button-bg: var(--dank-color-secondary);
      --button-bg-hover: var(--dank-color-secondary-hover);
      --button-bg-active: var(--dank-color-secondary-active);
    }

    :host([variant='outline']) {
      --button-bg: transparent;
      --button-bg-hover: var(--dank-color-surface-secondary);
      --button-bg-active: var(--dank-color-surface-tertiary);
      --button-color: var(--dank-color-primary);
      --button-border-color: var(--dank-color-primary);
    }

    :host([variant='ghost']) {
      --button-bg: transparent;
      --button-bg-hover: var(--dank-color-surface-secondary);
      --button-bg-active: var(--dank-color-surface-tertiary);
      --button-color: var(--dank-color-text);
      --button-border-color: transparent;
    }

    :host([size='small']) {
      --button-padding: calc(var(--dank-space-xs) + 1px) var(--dank-space-md);
      font-size: var(--dank-font-size-sm);
    }

    :host([size='large']) {
      --button-padding: var(--dank-space-md) var(--dank-space-xl);
      font-size: var(--dank-font-size-lg);
    }

    :host([disabled]) {
      opacity: 0.6;
      pointer-events: none;
      cursor: not-allowed;
    }

    :host([full-width]) {
      width: 100%;
    }

    button {
      width: 100%;
      padding: var(--button-padding);
      background: var(--button-bg);
      color: var(--button-color);
      border: var(--button-border-width) solid var(--button-border-color);
      border-radius: var(--button-radius);
      font-family: var(--dank-font-family);
      font-size: inherit;
      font-weight: var(--dank-font-weight-medium);
      line-height: var(--dank-line-height-normal);
      cursor: pointer;
      transition: all var(--dank-transition-fast);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: var(--dank-gap-sm);
    }

    button:hover {
      background: var(--button-bg-hover);
    }

    button:active {
      background: var(--button-bg-active);
      transform: scale(0.98);
    }

    button:focus-visible {
      outline: none;
      box-shadow: var(--dank-focus-ring);
    }
  `;

  /**
   * Visual variant of the button
   */
  @property({ type: String, reflect: true })
  variant: 'primary' | 'secondary' | 'outline' | 'ghost' = 'primary';

  /**
   * Size of the button
   */
  @property({ type: String, reflect: true })
  size: 'small' | 'medium' | 'large' = 'medium';

  /**
   * Whether the button is disabled
   */
  @property({ type: Boolean, reflect: true })
  disabled = false;

  /**
   * Whether the button should take full width
   */
  @property({ type: Boolean, reflect: true, attribute: 'full-width' })
  fullWidth = false;

  /**
   * Button type (for form submission)
   */
  @property({ type: String })
  type: 'button' | 'submit' | 'reset' = 'button';

  // Add click handler to prevent events when disabled
  private _handleClick(e: MouseEvent) {
    if (this.disabled) {
      e.preventDefault();
      e.stopImmediatePropagation();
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
      <button type=${this.type} ?disabled=${this.disabled} part="button">
        <slot></slot>
      </button>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'dank-button': DankButton;
  }
}
