import { LitElement, html, css } from 'lit';
import { ICONS } from '../icons/icons.js';
import { SOCIAL_LINKS } from '../../../data/profile.js';

/**
 * Row of monochrome icon links to social profiles (data: SOCIAL_LINKS).
 * Usage: <ec-social-links></ec-social-links>
 */
export class SocialLinks extends LitElement {
  static styles = css`
    ul {
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
      margin: 0;
      padding: 0;
      list-style: none;
    }
    a {
      display: grid;
      place-items: center;
      width: 48px;
      height: 48px;
      border-radius: 8px;
      color: #fff;
      transition: background-color 150ms ease-out;
    }
    a:hover {
      background: rgba(255, 255, 255, 0.16);
    }
    a:focus-visible {
      outline: 2px solid #fff;
      outline-offset: 2px;
    }
    svg {
      display: block;
    }
    @media (prefers-reduced-motion: reduce) {
      a {
        transition: none;
      }
    }
  `;

  render() {
    return html`<ul>
      ${SOCIAL_LINKS.map(
        link =>
          html`<li>
            <a
              href=${link.href}
              aria-label=${link.label}
              title=${link.label}
              target=${link.href.startsWith('mailto:') ? '_self' : '_blank'}
              rel="noopener"
              >${ICONS[link.icon]}</a
            >
          </li>`,
      )}
    </ul>`;
  }
}
