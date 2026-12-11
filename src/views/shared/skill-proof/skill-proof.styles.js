import { css } from 'lit';

/* Same identity as the hero and model cards: #4553ff, offset cyan shadow.
   This file styles the pop-up card, its arrow, its groups and the sheet. */
const card = css`#4553ff`;
const cyan = css`rgb(116, 235, 251)`;
const cyanShadow = css`rgba(116, 235, 251, 0.6)`;

export const proofCardStyles = css`
  .card {
    position: fixed;
    inset: auto;
    box-sizing: border-box;
    width: min(360px, calc(100vw - 24px));
    margin: 0;
    padding: 0;
    border: 0;
    border-radius: 8px;
    overflow: visible;
    display: none;
    flex-direction: column;
    background: ${card};
    color: #fff;
    font: inherit;
    font-size: 15px;
    line-height: 22px;
    text-align: left;
    box-shadow: 8px 8px ${cyanShadow};
  }
  .card:popover-open {
    display: flex;
    animation: pop-in 160ms ease-out;
  }
  .card:focus-visible {
    outline: 2px solid #fff;
    outline-offset: 3px;
  }
  .card::before {
    content: '';
    position: absolute;
    left: clamp(16px, var(--arrow-x, 50%), calc(100% - 16px));
    width: 14px;
    height: 14px;
    background: ${card};
    transform: translateX(-50%) rotate(45deg);
  }
  .card.below::before {
    top: -7px;
  }
  .card.above::before {
    bottom: -7px;
  }
  .body {
    overflow-y: auto;
    overscroll-behavior: contain;
    scrollbar-color: rgba(255, 255, 255, 0.6) transparent;
    min-height: 0;
    padding: 20px 24px 24px;
  }
  .head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 16px;
    padding-right: var(--close-room, 0);
  }
  .title {
    margin: 0;
    font-size: 22px;
    line-height: 28px;
    font-weight: 600;
  }
  .rating {
    margin: 0;
    flex: none;
    font-size: 14px;
  }
  .rating strong {
    font-size: 22px;
    font-weight: 600;
  }
  .summary {
    margin: 8px 0 0;
  }
  .group {
    margin-top: 20px;
    padding-top: 16px;
    border-top: 1px solid rgba(255, 255, 255, 0.25);
  }
  .group-heading {
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 0 0 4px;
    font-size: 13px;
    line-height: 20px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }
  .group-heading .icon {
    color: ${cyan};
  }
  .group .summary {
    margin: 0;
  }
  ul {
    list-style: none;
    margin: 0 -8px;
    padding: 0;
  }
  .item,
  .footer {
    display: flex;
    flex-direction: column;
    justify-content: center;
    box-sizing: border-box;
    min-height: 40px;
    padding: 6px 8px;
    border-radius: 6px;
    color: #fff;
    text-decoration: none;
  }
  .item:hover,
  .footer:hover {
    background: rgba(255, 255, 255, 0.14);
  }
  .item:hover .item-title,
  .footer:hover {
    text-decoration: underline;
    text-decoration-color: ${cyan};
    text-underline-offset: 3px;
  }
  .item:focus-visible,
  .footer:focus-visible,
  .close:focus-visible {
    outline: 2px solid #fff;
    outline-offset: 0;
  }
  .item-title {
    font-weight: 500;
    overflow-wrap: anywhere;
  }
  .item-meta {
    font-size: 13px;
    line-height: 18px;
  }
  .footer {
    flex-direction: row;
    align-items: center;
    justify-content: flex-start;
    gap: 8px;
    margin: 16px -8px 0;
    font-weight: 600;
  }
  .close {
    all: unset;
    position: absolute;
    top: 8px;
    right: 8px;
    display: grid;
    place-items: center;
    width: 48px;
    height: 48px;
    border-radius: 8px;
    cursor: pointer;
  }
  .close .icon {
    width: 20px;
    height: 20px;
  }

  /* Phones and touch: a sheet near the bottom of the screen. */
  .card.sheet {
    left: 12px;
    right: 20px;
    bottom: 20px;
    top: auto;
    width: auto;
    max-height: 80vh;
    --close-room: 40px;
  }
  .card.sheet::before {
    display: none;
  }
  .card.sheet::backdrop {
    background: rgba(10, 37, 64, 0.35);
  }
  @keyframes pop-in {
    from {
      opacity: 0;
      transform: translateY(4px) scale(0.98);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .card:popover-open {
      animation: none;
    }
  }
`;
