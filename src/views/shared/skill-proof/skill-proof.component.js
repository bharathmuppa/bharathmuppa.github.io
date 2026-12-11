import { LitElement, html, nothing } from 'lit';
import '../skill/skill.js';
import '../skill-meter/skill-meter.js';
import { proofCardStyles } from './skill-proof.styles.js';
import { proofTriggerStyles } from './skill-proof.trigger.styles.js';
import { proofContent } from './skill-proof.template.js';
import { placeCard } from './skill-proof.position.js';
import { icons } from './skill-proof.icons.js';
import { ProofEvents, OPEN_EVENT } from './skill-proof.events.js';

/**
 * A skill circle (or a meter row on phones) that opens a "proof" card.
 * Desktop: hover, click or keyboard focus opens a card next to the circle.
 * Touch and phones: a tap opens the card as a sheet with a close button.
 * @example <ec-skill-proof .skill=${SKILLS[0]} ?compact=${isPhone}>
 */
export class SkillProof extends ProofEvents(LitElement) {
  static properties = {
    skill: { type: Object },
    compact: { type: Boolean, reflect: true },
    open: { state: true },
    sheet: { state: true },
    side: { state: true },
  };

  static styles = [proofTriggerStyles, proofCardStyles];

  constructor() {
    super();
    this.skill = null;
    this.compact = false;
    this.open = false;
    this.sheet = false;
    this.side = 'below';
    this.mode = '';
    this.timer = 0;
    this.onDocumentDown = this.onDocumentDown.bind(this);
    this.onViewChange = this.onViewChange.bind(this);
    this.onOtherOpen = this.onOtherOpen.bind(this);
  }

  connectedCallback() {
    super.connectedCallback();
    window.addEventListener(OPEN_EVENT, this.onOtherOpen);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    window.removeEventListener(OPEN_EVENT, this.onOtherOpen);
    this.stopListening();
  }

  get trigger() {
    return this.renderRoot.querySelector('.trigger');
  }

  get card() {
    return this.renderRoot.querySelector('.card');
  }

  /** Rectangle of the visible circle, not of its outer margin. */
  anchorRect() {
    const circle = this.renderRoot
      .querySelector('ec-skill')
      ?.shadowRoot?.querySelector('svg');
    return (circle || this.trigger).getBoundingClientRect();
  }

  later(action, delay) {
    clearTimeout(this.timer);
    this.timer = setTimeout(action, delay);
  }

  async show(mode, { sheet = false, focus = false } = {}) {
    clearTimeout(this.timer);
    this.mode = mode;
    this.sheet = sheet || this.compact;
    if (!this.open) {
      window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: this }));
      this.open = true;
      await this.updateComplete;
      this.card.showPopover();
      document.addEventListener('pointerdown', this.onDocumentDown, true);
      window.addEventListener('scroll', this.onViewChange, { passive: true });
      window.addEventListener('resize', this.onViewChange);
    }
    await this.updateComplete;
    this.position();
    if (focus) this.card.focus();
  }

  hide({ restoreFocus = false } = {}) {
    clearTimeout(this.timer);
    if (!this.open) return;
    const focusInside = this.card.matches(':focus-within');
    this.open = false;
    this.mode = '';
    this.card.hidePopover();
    this.stopListening();
    if (restoreFocus || focusInside) {
      this.quietFocus = true;
      this.trigger.focus();
      this.quietFocus = false;
    }
  }

  stopListening() {
    document.removeEventListener('pointerdown', this.onDocumentDown, true);
    window.removeEventListener('scroll', this.onViewChange);
    window.removeEventListener('resize', this.onViewChange);
  }

  position() {
    const card = this.card;
    if (this.sheet) {
      card.removeAttribute('style');
      return;
    }
    this.side = placeCard(card, this.anchorRect());
  }

  renderTrigger() {
    const { name, rating, color } = this.skill;
    if (this.compact) {
      return html`<ec-skill-meter
          .name=${name}
          .rating=${rating}
          .color=${color}
        ></ec-skill-meter>
        <span class="hint">${icons.more}</span>`;
    }
    return html`<ec-skill
      .name=${name}
      .rating=${rating}
      .color=${color}
    ></ec-skill>`;
  }

  render() {
    if (!this.skill) return nothing;
    const { name, rating } = this.skill;
    const cardClass = `card ${this.sheet ? 'sheet' : this.side}`;
    return html`<div
      class="wrap"
      @pointerenter=${this.onPointerEnter}
      @pointerleave=${this.onPointerLeave}
      @focusout=${this.onFocusOut}
      @keydown=${this.onKeyDown}
    >
      <button
        class="trigger"
        aria-haspopup="dialog"
        aria-expanded=${this.open ? 'true' : 'false'}
        aria-controls="card"
        aria-label="${name}: ${rating} of 10. Show proof."
        @pointerdown=${this.onTriggerDown}
        @click=${this.onTriggerClick}
        @focus=${this.onTriggerFocus}
      >
        ${this.renderTrigger()}
      </button>
      <div
        id="card"
        class=${cardClass}
        popover="manual"
        role="dialog"
        aria-labelledby="title"
        tabindex="-1"
      >
        ${
          this.sheet
            ? html`<button
                class="close"
                aria-label="Close"
                @click=${() => this.hide({ restoreFocus: true })}
              >
                ${icons.close}
              </button>`
            : nothing
        }
        <div class="body">${proofContent(this.skill, 'title')}</div>
      </div>
    </div>`;
  }
}
