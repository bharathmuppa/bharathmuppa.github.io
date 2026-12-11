import { css } from 'lit';

/* Focus topics and certifications under the model cards. */
const card = css`#4553ff`;
const cyanShadow = css`rgba(116, 235, 251, 0.6)`;
const indigo = css`rgb(85, 51, 255)`;

export const buildingListsStyles = css`
  .lower {
    display: grid;
    grid-template-columns: 1fr 2fr;
    gap: 48px;
  }
  .interests {
    display: grid;
    gap: 24px;
  }
  .interest h4 {
    font-size: 16px;
    font-weight: 600;
    color: rgb(50, 50, 93);
  }
  .interest li {
    position: relative;
    padding-left: 20px;
    margin-top: 6px;
  }
  .interest li::before {
    content: '';
    position: absolute;
    left: 0;
    top: 9px;
    width: 8px;
    height: 8px;
    border-radius: 2px;
    background: ${card};
    box-shadow: 2px 2px ${cyanShadow};
  }

  .certificates {
    display: grid;
    align-items: start;
    grid-template-columns: 1fr 1fr;
    gap: 4px 24px;
  }
  .certificate {
    display: flex;
    flex-direction: column;
    justify-content: center;
    min-height: 48px;
    padding: 8px 12px;
    margin: 0 -12px;
    border-radius: 8px;
    text-decoration: none;
    color: inherit;
    transition: background-color 150ms ease-out;
  }
  .certificate:hover {
    background: rgba(69, 83, 255, 0.07);
  }
  .certificate:focus-visible {
    outline: 3px solid ${indigo};
    outline-offset: 0;
  }
  .certificate-name {
    font-size: 15px;
    font-weight: 600;
    line-height: 22px;
    color: rgb(50, 50, 93);
  }
  .certificate:hover .certificate-name {
    color: ${indigo};
  }
  .certificate-meta {
    font-size: 14px;
  }
  @media (prefers-reduced-motion: reduce) {
    .certificate {
      transition: none;
    }
  }
  @media (max-width: 960px) {
    .lower {
      grid-template-columns: 1fr;
      gap: 0;
    }
  }
  @media (max-width: 640px) {
    .certificates {
      grid-template-columns: 1fr;
    }
  }
`;
