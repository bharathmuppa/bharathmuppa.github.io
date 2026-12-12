import { LitElement, html, css } from 'lit';
import { getYearsOfExperience } from '../../data/profile.js';

export class AboutMe extends LitElement {
  static get styles() {
    return css`
      #description {
        line-height: 42px;
        letter-spacing: 1.5px;
        padding: 56px;
        font-size: 24px;
        color: rgb(82, 95, 127);
        display: flex;
        justify-content: center;
      }
      #description span {
        flex-grow: 0;
        flex-shrink: 0;
        flex-basis: 80%;
        font-style: italic;
      }
      #description span b {
        font-style: normal;
      }

      @media only screen and (max-width: 600px) {
        #description {
          padding: 0;
          font-size: 18px;
          margin-top: 3rem;
        }
      }
    `;
  }

  render() {
    return html`
      <article id="description">
        <span>
          At my job, I thrive as a <b>Technical Architect</b>, channeling over
          <b>${getYearsOfExperience()}</b>
          years of hands-on experience to engineer and deploy cutting-edge,
          full-stack web applications. My mission? To make the journey from idea
          to reality a streamlined process.<br /><br />
          With deep proficiency in <b>JavaScript (Angular)</b>,
          <b>Java (Spring Boot)</b>, and the <b>Azure</b> ecosystem, combined
          with a robust command of <b>Kubernetes</b>, I design scalable,
          high-performing systems that stand the test of time. By integrating
          tools like <b>Terraform</b> for infrastructure as code and
          <b>Okta</b> for seamless identity and access management, I ensure our
          solutions are both resilient and secure.<br /><br />
          Collaboration drives innovation in our dynamic team environment,
          allowing us to craft products that don’t just meet client
          expectations—they redefine them. Together, we’re reshaping what’s
          possible in the tech ecosystem.
        </span>
      </article>
    `;
  }
}
