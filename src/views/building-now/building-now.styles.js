import { css } from 'lit';
import { buildingListsStyles } from './building-lists.styles.js';

/* Same identity as the hero card: #4553ff with an offset cyan shadow. */
const card = css`#4553ff`;
const cyanShadow = css`rgba(116, 235, 251, 0.6)`;
const indigo = css`rgb(85, 51, 255)`;
const text = css`rgb(82, 95, 127)`;

export const buildingNowStyles = [
  buildingListsStyles,
  css`
    :host {
      display: block;
      color: ${text};
      font-size: 16px;
      line-height: 1.6;
    }
    .building {
      max-width: 1080px;
      margin: 0 auto;
      padding: 56px 24px 80px;
    }
    .heading {
      position: relative;
      display: flex;
      justify-content: center;
      align-items: flex-start;
      gap: 16px;
    }
    h2 {
      margin: 0;
      font-size: 36px;
      line-height: 1.3;
      font-weight: 600;
      color: ${indigo};
      text-align: center;
    }
    .birds {
      margin-top: -12px;
      animation: fly-in 500ms ease-out 600ms both;
    }
    h3 {
      margin: 48px 0 20px;
      font-size: 22px;
      font-weight: 600;
      color: ${indigo};
    }
    h4 {
      margin: 0;
    }
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    p {
      margin: 0;
    }

    .models {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 32px;
    }
    .model {
      position: relative;
      display: flex;
      flex-direction: column;
      gap: 8px;
      padding: 24px;
      border-radius: 8px;
      background: ${card};
      color: #fff;
      box-shadow: 8px 8px ${cyanShadow};
      transition:
        transform 150ms ease-out,
        box-shadow 150ms ease-out;
    }
    .model:hover {
      transform: translate(-2px, -2px);
      box-shadow: 10px 10px ${cyanShadow};
    }
    .model-name {
      font-size: 20px;
      line-height: 1.4;
      font-weight: 600;
      overflow-wrap: anywhere;
    }
    .model-name a {
      color: #fff;
      text-decoration: none;
    }
    .model-name a::after {
      content: '';
      position: absolute;
      inset: 0;
      border-radius: 8px;
    }
    .model-name a:focus-visible {
      outline: none;
    }
    .model-name a:focus-visible::after {
      outline: 3px solid ${indigo};
      outline-offset: 4px;
    }
    .model-method {
      font-size: 14px;
      font-weight: 500;
      color: rgb(217, 252, 255);
    }
    .model-description {
      flex: 1;
      font-size: 15px;
      line-height: 24px;
    }
    .model-keywords {
      padding-top: 12px;
      border-top: 1px solid rgba(255, 255, 255, 0.3);
      font-size: 14px;
      color: rgb(217, 252, 255);
    }

    .visually-hidden {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }

    @keyframes fly-in {
      from {
        opacity: 0;
        transform: translateX(24px);
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .birds,
      .model {
        animation: none;
        transition: none;
      }
      .model:hover {
        transform: none;
      }
    }
    @media (max-width: 960px) {
      .models {
        grid-template-columns: 1fr;
        gap: 24px;
      }
    }
    @media (max-width: 640px) {
      .building {
        padding: 40px 16px 56px;
      }
      h2 {
        font-size: 30px;
      }
      .birds {
        width: 90px;
        height: auto;
        margin-top: -8px;
      }
      h3 {
        margin-top: 40px;
      }
      .model {
        margin-right: 8px;
      }
    }
  `,
];
