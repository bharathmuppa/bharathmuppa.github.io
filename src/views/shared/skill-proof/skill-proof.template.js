import { html, nothing } from 'lit';
import { icons } from './skill-proof.icons.js';

const CREDLY = 'https://www.credly.com/users/bharathmuppa';

/* Proof groups in display order. Empty groups are never rendered. */
const GROUPS = [
  { key: 'certificates', heading: 'Certifications' },
  { key: 'models', heading: 'Models' },
  { key: 'repos', heading: 'Repositories' },
  { key: 'articles', heading: 'Articles' },
];

const link = item =>
  html`<li>
    <a class="item" href=${item.url} target="_blank" rel="noopener">
      <span class="item-title">${item.title}</span>
      ${item.meta ? html`<span class="item-meta">${item.meta}</span>` : nothing}
    </a>
  </li>`;

const group = (heading, iconName, body) =>
  html`<section class="group">
    <h4 class="group-heading">${icons[iconName]}${heading}</h4>
    ${body}
  </section>`;

/** Returns the groups of a skill's proof that have at least one item. */
export function proofGroups(proof = {}) {
  return GROUPS.filter(({ key }) => proof[key]?.length);
}

/**
 * Renders the inside of the proof card: title, rating, summary, groups.
 * A skill without proof shows its summary as work experience.
 * @param {object} skill one entry of SKILLS
 * @param {string} titleId id for aria-labelledby
 */
export function proofContent(skill, titleId) {
  const groups = proofGroups(skill.proof);
  const hasCertificates = Boolean(skill.proof?.certificates?.length);
  return html`
    <header class="head">
      <h3 class="title" id=${titleId}>${skill.name}</h3>
      <p class="rating" aria-label="Rating ${skill.rating} out of 10">
        <strong>${skill.rating}</strong> / 10
      </p>
    </header>
    ${
      groups.length
        ? html`<p class="summary">${skill.summary}</p>
            ${groups.map(({ key, heading }) =>
              group(
                heading,
                key,
                html`<ul>
                  ${skill.proof[key].map(link)}
                </ul>`,
              ),
            )}`
        : group(
            'Work experience',
            'work',
            html`<p class="summary">${skill.summary}</p>`,
          )
    }
    ${
      hasCertificates
        ? html`<a class="footer" href=${CREDLY} target="_blank" rel="noopener"
            >All badges on Credly ${icons.external}</a
          >`
        : nothing
    }
  `;
}
