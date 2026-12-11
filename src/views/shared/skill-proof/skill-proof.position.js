/* Places the proof card next to its circle, inside the viewport. */
const GAP = 12;
const EDGE = 12;

/**
 * Anchors the card below the trigger, or above when below does not fit.
 * Sets left/top on the card and --arrow-x for the arrow.
 * @param {HTMLElement} card the pop-up element (position: fixed)
 * @param {DOMRect} anchor rectangle of the circle
 * @returns {'below'|'above'} the side that was used
 */
export function placeCard(card, anchor) {
  const width = card.offsetWidth;
  const height = card.offsetHeight;
  const viewWidth = document.documentElement.clientWidth;
  const viewHeight = window.innerHeight;
  const spaceBelow = viewHeight - anchor.bottom - GAP - EDGE;
  const spaceAbove = anchor.top - GAP - EDGE;
  const side =
    height <= spaceBelow || spaceBelow >= spaceAbove ? 'below' : 'above';
  const room = Math.max(160, side === 'below' ? spaceBelow : spaceAbove);
  card.style.maxHeight = `${Math.min(room, viewHeight * 0.7)}px`;
  const finalHeight = Math.min(height, room);

  const centre = anchor.left + anchor.width / 2;
  const left = Math.min(
    Math.max(EDGE, centre - width / 2),
    viewWidth - width - EDGE,
  );
  const top =
    side === 'below' ? anchor.bottom + GAP : anchor.top - GAP - finalHeight;
  card.style.left = `${left}px`;
  card.style.top = `${top}px`;
  card.style.setProperty('--arrow-x', `${centre - left}px`);
  return side;
}
