import { LitElement, html } from 'lit';
import { buildingNowStyles } from './building-now.styles.js';
import { models, interests, certificates } from './building-now.data.js';

/**
 * "What I'm building" section: released models, focus topics and
 * certifications. All facts come from /resume.json.
 *
 * @example <ec-building-now id="building-now"></ec-building-now>
 */
export class BuildingNow extends LitElement {
  static styles = buildingNowStyles;

  renderModel(model) {
    return html`
      <li class="model">
        <h4 class="model-name">
          <a href=${model.url} target="_blank" rel="noopener">
            ${model.name}<span class="visually-hidden">
              (opens in a new tab)</span
            >
          </a>
        </h4>
        <p class="model-method">${model.method}</p>
        <p class="model-description">${model.description}</p>
        <p class="model-keywords">${model.keywords.join(' · ')}</p>
      </li>
    `;
  }

  renderInterest(group) {
    return html`
      <div class="interest">
        <h4>${group.name}</h4>
        <ul>
          ${group.keywords.map(keyword => html`<li>${keyword}</li>`)}
        </ul>
      </div>
    `;
  }

  renderCertificate(certificate) {
    return html`
      <li>
        <a
          class="certificate"
          href=${certificate.url}
          target="_blank"
          rel="noopener"
        >
          <span class="certificate-name">${certificate.name}</span>
          <span class="certificate-meta">
            ${certificate.issuer} ·
            <time datetime=${certificate.date}>${certificate.month}</time>
          </span>
          <span class="visually-hidden">(opens in a new tab)</span>
        </a>
      </li>
    `;
  }

  render() {
    return html`
      <section class="building" aria-labelledby="building-title">
        <div class="heading">
          <h2 id="building-title">What I'm building</h2>
          <img
            src="/assets/images/hanging/birds1.png"
            class="birds"
            alt=""
            width="140"
            height="79"
          />
        </div>

        <h3>Models I've released</h3>
        <ul class="models">
          ${models.map(model => this.renderModel(model))}
        </ul>

        <div class="lower">
          <div>
            <h3>Currently exploring</h3>
            <div class="interests">
              ${interests.map(group => this.renderInterest(group))}
            </div>
          </div>
          <div>
            <h3>Certifications</h3>
            <ul class="certificates">
              ${certificates.map(item => this.renderCertificate(item))}
            </ul>
          </div>
        </div>
      </section>
    `;
  }
}
