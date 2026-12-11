import { LitElement, html, css } from 'lit';

/**
 * Profile photo with a monogram fallback. The monogram shows while the photo
 * file is missing or fails to load.
 * Usage: <ec-profile-photo src="/a.jpg" alt="Jane Doe" initials="JD"></ec-profile-photo>
 */
export class ProfilePhoto extends LitElement {
  static properties = {
    src: { type: String },
    alt: { type: String },
    initials: { type: String },
    failed: { state: true },
  };

  static styles = css`
    :host {
      --size: 176px;
      display: block;
      width: var(--size);
      height: var(--size);
      flex: none;
    }
    .photo,
    .monogram {
      width: 100%;
      height: 100%;
      border-radius: 50%;
      border: 3px solid rgba(255, 255, 255, 0.85);
    }
    .photo {
      display: block;
      object-fit: cover;
      background: #3a44e0;
    }
    .monogram {
      display: grid;
      place-items: center;
      background: #3a44e0;
      color: #fff;
      font-size: calc(var(--size) * 0.32);
      font-weight: 600;
      letter-spacing: 0.02em;
      user-select: none;
    }
  `;

  constructor() {
    super();
    this.src = '';
    this.alt = '';
    this.initials = '';
    this.failed = false;
  }

  willUpdate(changed) {
    if (changed.has('src')) this.failed = !this.src;
  }

  render() {
    if (this.failed) {
      return html`<div class="monogram" role="img" aria-label=${this.alt}>
        <span aria-hidden="true">${this.initials}</span>
      </div>`;
    }
    return html`<img
      class="photo"
      src=${this.src}
      alt=${this.alt}
      width="176"
      height="176"
      decoding="async"
      @error=${() => (this.failed = true)}
    />`;
  }
}
