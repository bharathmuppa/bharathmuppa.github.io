import { css } from 'lit';

/* Original identity colours: #4553ff card on the #53f → cyan gradient. */
const card = css`#4553ff`;

export const headerStyles = css`
  :host {
    display: block;
    color: #fff;
    font-size: 16px;
    line-height: 1.6;
  }
  header {
    position: relative;
    padding-bottom: 8px;
  }
  ec-stripes {
    position: absolute;
    inset: 0 0 72px 0;
  }
  .bar,
  .hero {
    position: relative;
    z-index: 1;
    max-width: 1080px;
    margin: 0 auto;
    padding: 0 24px;
  }
  .bar {
    display: flex;
    align-items: center;
    min-height: 80px;
  }
  ec-menu {
    margin-left: -12px;
  }
  .hero {
    padding-top: 56px;
  }
  .card {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 40px;
    align-items: center;
    max-width: 900px;
    padding: 40px;
    border-radius: 8px;
    background: ${card};
    box-shadow: 8px 8px rgba(116, 235, 251, 0.6);
  }
  h1 {
    margin: 0;
    font-size: 44px;
    line-height: 52px;
    font-weight: 600;
  }
  .role {
    margin: 4px 0 0;
    font-size: 20px;
    line-height: 30px;
  }
  .summary {
    margin: 16px 0 0;
    max-width: 56ch;
    font-size: 17px;
    line-height: 28px;
    color: #fff;
  }
  .creator {
    margin: 4px 0 0;
    font-size: 17px;
    color: #fff;
  }
  .creator a {
    color: #fff;
    font-weight: 600;
    text-decoration: underline;
    text-underline-offset: 3px;
  }
  .creator a:focus-visible {
    outline: 2px solid #fff;
    outline-offset: 2px;
  }
  .meta {
    margin: 8px 0 0;
    font-size: 15px;
    color: rgb(217, 252, 255);
  }
  .actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px 16px;
    margin-top: 28px;
  }
  .button {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    min-height: 48px;
    padding: 0 22px;
    border-radius: 8px;
    background: #fff;
    color: ${card};
    font-size: 16px;
    font-weight: 600;
    text-decoration: none;
    box-shadow: 4px 4px rgba(116, 235, 251, 0.6);
    transition: transform 150ms ease-out;
  }
  .button:hover {
    transform: translate(-1px, -1px);
  }
  :focus-visible {
    outline: 2px solid #fff;
    outline-offset: 3px;
  }
  @media (prefers-reduced-motion: reduce) {
    .button {
      transition: none;
    }
    .button:hover {
      transform: none;
    }
  }
  @media (max-width: 800px) {
    .card {
      grid-template-columns: 1fr;
      gap: 20px;
      padding: 28px 24px;
    }
    ec-profile-photo {
      --size: 112px;
    }
  }
  @media (max-width: 640px) {
    .bar,
    .hero {
      padding: 0 16px;
    }
    .bar {
      min-height: 56px;
    }
    ec-menu {
      flex: 1;
      margin: 0 -8px;
    }
    .hero {
      padding-top: 24px;
    }
    h1 {
      font-size: 34px;
      line-height: 42px;
    }
    .role {
      font-size: 18px;
      line-height: 28px;
    }
    .button {
      flex: 1 1 100%;
      justify-content: center;
    }
    ec-social-links {
      margin-left: -14px;
    }
  }
`;
