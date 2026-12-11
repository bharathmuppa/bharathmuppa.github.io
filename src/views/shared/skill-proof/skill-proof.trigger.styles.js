import { css } from 'lit';

/* The circle (desktop) or meter row (phones) that opens the proof card. */
const card = css`#4553ff`;
const cyanShadow = css`rgba(116, 235, 251, 0.6)`;

export const proofTriggerStyles = css`
  :host {
    display: inline-block;
  }
  :host([compact]) {
    display: block;
  }
  .trigger {
    all: unset;
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
    min-height: 48px;
    border-radius: 50%;
    cursor: pointer;
    box-sizing: border-box;
  }
  :host([compact]) .trigger {
    border-radius: 8px;
  }
  .trigger:focus-visible {
    outline: 3px solid #53f;
    outline-offset: -22px;
  }
  :host([compact]) .trigger:focus-visible {
    outline-offset: 2px;
  }
  .trigger ec-skill-meter {
    flex: 1;
  }
  .hint {
    display: grid;
    place-items: center;
    width: 32px;
    height: 32px;
    margin-top: 12px;
    border-radius: 8px;
    background: ${card};
    color: #fff;
    box-shadow: 2px 2px ${cyanShadow};
  }
`;
