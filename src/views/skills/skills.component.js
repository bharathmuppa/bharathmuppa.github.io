import { LitElement, html, css } from 'lit';
import '../shared/skill-proof/skill-proof.js';
import { SKILLS } from '../../data/skill-proofs.js';

export class Skills extends LitElement {
  constructor() {
    super();
    this.webSkills = SKILLS;
  }

  static get styles() {
    return css`
      .skills {
        position: relative;
        margin: 0 5rem;
        box-sizing: border-box;
      }

      h1 {
        text-align: center;
        font-size: 36px;
        font-weight: bolder;
        color: rgb(85, 51, 255);
      }

      .slider-birds2 {
        position: absolute;
        left: 53%;
        top: 24px;
      }

      .slider-birds2 {
        -webkit-animation: fadeInRight 500ms ease-in-out 1200ms both;
        animation: fadeInRight 500ms ease-in-out 1200ms both;
      }
      .web-skills--desktop {
        margin-top: 10vh;
        display: flex;
        flex-flow: row wrap;
        justify-content: center;
      }

      @media only screen and (max-width: 800px) {
        .web-skills--desktop {
          flex-flow: column wrap;
        }
        .skills {
          margin: 1rem 1rem 2rem 1rem;
        }
        .slider-birds2 {
          left: 65%;
        }
      }
    `;
  }

  static get properties() {
    return {
      webSkills: {
        type: Array,
      },
      serverSideSkills: {
        type: Array,
      },
      databaseSkills: {
        type: Array,
      },
    };
  }

  getResposniceSkillsElemet(webSkill) {
    return html`<ec-skill-proof
      .skill=${webSkill}
      ?compact=${window.innerWidth < 800}
    ></ec-skill-proof>`;
  }

  render() {
    return html`
      <div class="skills">
        <h1>Skills</h1>
        <img
          src="/assets/images/hanging/birds2.png"
          class="slider-birds2"
          alt="slider image"
        />
        <article class="web-skills--desktop web-skills--mobile">
          ${this.webSkills.map(webSkill => {
            return this.getResposniceSkillsElemet(webSkill);
          })}
        </article>
      </div>
    `;
  }
}
