import { LitElement, html } from 'lit';
import '../shared/stripes/stripes.js';
import '../shared/menu/menu.js';
import '../shared/profile-photo/profile-photo.js';
import '../shared/social-links/social-links.js';
import { ICONS } from '../shared/icons/icons.js';
import { PROFILE, RESUME_URL, CAREER_START_DATE } from '../../data/profile.js';
import { headerStyles } from './header.styles.js';

/**
 * Page header on the original gradient: top bar (section links)
 * and the hero card with photo, name, role, summary and the primary action
 * (download the résumé).
 * Usage: <ec-header></ec-header>
 */
export class Header extends LitElement {
  static styles = headerStyles;

  render() {
    const p = PROFILE;
    return html`
      <header>
        <ec-stripes></ec-stripes>
        <div class="bar">
          <ec-menu></ec-menu>
        </div>
        <section class="hero" aria-labelledby="name">
          <div class="card">
            <ec-profile-photo
              src=${p.photo}
              alt=${p.name}
              initials=${p.initials}
            ></ec-profile-photo>
            <div>
              <h1 id="name">${p.name}</h1>
              <p class="role">${p.role} at ${p.company}</p>
              <p class="summary">${p.summary}</p>
              <p class="meta">
                ${p.location} · Building for the web since
                ${CAREER_START_DATE.getFullYear()}
              </p>
              <div class="actions">
                <a class="button" href=${RESUME_URL} download>
                  ${ICONS.download} Download résumé
                </a>
                <ec-social-links></ec-social-links>
              </div>
            </div>
          </div>
        </section>
      </header>
    `;
  }
}
