import { svg } from 'lit';

/* Small monochrome line icons (24px grid, drawn with currentColor). */
const icon = body => svg`<svg class="icon" viewBox="0 0 24 24" width="16"
  height="16" aria-hidden="true" focusable="false" fill="none"
  stroke="currentColor" stroke-width="2" stroke-linecap="round"
  stroke-linejoin="round">${body}</svg>`;

export const icons = {
  certificates: icon(svg`<circle cx="12" cy="9" r="6" /><path
    d="M8.5 14 7 22l5-3 5 3-1.5-8" />`),
  models: icon(svg`<rect x="5" y="5" width="14" height="14" rx="2" /><path
    d="M9 9h6v6H9zM9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3" />`),
  repos: icon(svg`<circle cx="6" cy="5" r="2.5" /><circle cx="6" cy="19"
    r="2.5" /><circle cx="18" cy="7" r="2.5" /><path
    d="M6 7.5v9M18 9.5c0 4-6 3-11 7" />`),
  articles: icon(svg`<path d="M5 3h10l4 4v14H5z" /><path
    d="M14 3v5h5M9 12h6M9 16h6" />`),
  work: icon(svg`<rect x="3" y="7" width="18" height="13" rx="2" /><path
    d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18" />`),
  external: icon(svg`<path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6" />`),
  close: icon(svg`<path d="M6 6l12 12M18 6 6 18" />`),
  more: icon(svg`<path d="m9 6 6 6-6 6" />`),
};
