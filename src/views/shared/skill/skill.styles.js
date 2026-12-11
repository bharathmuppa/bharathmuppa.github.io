import { css } from 'lit';

/* Track behind the arc. The arc, dots and label take --skill-color
   (set from the skill data), with the site's #53f as the fallback. */
const trackColor = css`rgba(177, 180, 220, 0.9)`;
const accent = css`#53f`;

export const skillStyle = css`
  :host {
    display: inline-block;
  }
  #rating {
    width: 160px;
    height: 160px;
    margin: 24px;
    display: inline-block;
  }

  .progress-bar-bg {
    fill: ${trackColor};
  }
  path.progress-bar {
    fill: var(--skill-color, ${accent});
    opacity: 0.7;
  }
  circle.progress-bar {
    fill: var(--skill-color, ${accent});
  }
  .progress-label {
    fill: var(--skill-color, ${accent});
    font-style: italic;
    font-weight: bolder;
    font-size: 20px;
    text-anchor: middle;
    dominant-baseline: central;
  }
  .progress-label.two-lines {
    font-size: 18px;
  }
`;
