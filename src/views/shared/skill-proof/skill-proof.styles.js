import { css } from 'lit';

/* A quiet white card: the circles and the hero carry the colour, not this.
   This file styles the pop-up card, its arrow, its groups and the sheet. */
const ink = css`#1f2440`;
const muted = css`#5b6180`;
const line = css`#e4e6f2`;
const link = css`#4433e0`;

export const proofCardStyles = css`
  .card {
    position: fixed;
    inset: auto;
    box-sizing: border-box;
    width: min(336px, calc(100vw - 24px));
    margin: 0;
    padding: 0;
    border: 1px solid ${line};
    border-radius: 12px;
    overflow: visible;
    display: none;
    flex-direction: column;
    background: #fff;
    color: ${ink};
    font: inherit;
    font-size: 14px;
    line-height: 20px;
    text-align: left;
    box-shadow: 0 12px 32px rgba(31, 36, 64, 0.14);
  }
  .card:popover-open {
    display: flex;
    animation: pop-in 180ms ease-out;
  }
  .card:focus-visible {
    outline: 2px solid ${link};
    outline-offset: 3px;
  }
  .card::before {
    content: '';
    position: absolute;
    left: clamp(16px, var(--arrow-x, 50%), calc(100% - 16px));
    width: 12px;
    height: 12px;
    border: 1px solid ${line};
    border-right: 0;
    border-bottom: 0;
    background: #fff;
    transform: translateX(-50%) rotate(45deg);
  }
  .card.below::before {
    top: -7px;
  }
  .card.above::before {
    bottom: -7px;
    transform: translateX(-50%) rotate(225deg);
  }
  .body {
    overflow-y: auto;
    overscroll-behavior: contain;
    scrollbar-color: ${line} transparent;
    min-height: 0;
    padding: 16px 20px;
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
    font-size: 16px;
    line-height: 24px;
    font-weight: 600;
  }
  .rating {
    margin: 0;
    flex: none;
    font-size: 13px;
    color: ${muted};
  }
  .rating strong {
    font-weight: 600;
  }
  .summary {
    margin: 2px 0 0;
    color: ${muted};
  }
  .group {
    margin-top: 12px;
    padding-top: 12px;
    border-top: 1px solid ${line};
  }
  .group-heading {
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 0 0 4px;
    font-size: 13px;
    line-height: 20px;
    font-weight: 600;
    color: ${muted};
  }
  .group-heading .icon {
    color: ${muted};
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
    align-items: baseline;
    justify-content: space-between;
    gap: 12px;
    box-sizing: border-box;
    padding: 6px 8px;
    border-radius: 6px;
    color: ${ink};
    text-decoration: none;
  }
  .item:hover,
  .footer:hover {
    background: #f5f6fc;
  }
  .item:hover .item-title {
    color: ${link};
  }
  .item:focus-visible,
  .footer:focus-visible,
  .close:focus-visible {
    outline: 2px solid ${link};
    outline-offset: 0;
  }
  .item-title {
    overflow-wrap: anywhere;
  }
  .item-meta {
    flex: none;
    font-size: 13px;
    color: ${muted};
  }
  .footer {
    align-items: center;
    justify-content: flex-start;
    gap: 6px;
    margin: 8px -8px -4px;
    font-size: 13px;
    color: ${link};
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
  .card.sheet .item {
    padding-block: 12px;
  }
  .card.sheet {
    left: 12px;
    right: 12px;
    bottom: 12px;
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
