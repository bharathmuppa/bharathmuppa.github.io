import { LitElement, html, css } from 'lit';
import { SECTIONS } from '../../../data/profile.js';

/**
 * In-page navigation: plain anchor links to the page sections (SECTIONS).
 * Works without JavaScript scrolling, so keyboard and screen readers get
 * normal link behaviour.
 * Usage: <ec-menu></ec-menu>
 */
export class Menu extends LitElement {
  static styles = css`
    ul {
      display: flex;
      gap: 4px;
      margin: 0;
      padding: 0;
      list-style: none;
    }
    a {
      display: inline-flex;
      align-items: center;
      min-height: 48px;
      padding: 0 12px;
      border-radius: 8px;
      color: #fff;
      font-size: 16px;
      font-weight: 600;
      text-decoration: none;
    }
    a:hover {
      background: rgba(255, 255, 255, 0.16);
    }
    a:focus-visible {
      outline: 2px solid #fff;
      outline-offset: 2px;
    }
    @media (max-width: 640px) {
      ul {
        justify-content: space-between;
        gap: 0;
      }
      a {
        padding: 0 8px;
        /* Large bold text (WCAG large: 3:1) over the lighter gradient edge. */
        font-size: 19px;
        font-weight: 700;
      }
    }
  `;

  render() {
    return html`<nav aria-label="Sections">
      <ul>
        ${SECTIONS.map(
          section =>
            html`<li><a href="#${section.id}">${section.label}</a></li>`,
        )}
      </ul>
    </nav>`;
  }
}
