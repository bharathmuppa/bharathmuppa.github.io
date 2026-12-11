import { LitElement, html, css } from 'lit';

const color1 = css`#53f`;
const color2 = css`#4553ff`;
const color3 = css`#4f40ff`;

/**
 * Header background: the slanted indigo-to-cyan gradient with angled shapes.
 * Decorative only (aria-hidden). Fills its host; the header sizes the host.
 * Usage: <ec-stripes></ec-stripes>
 */
export class Stripes extends LitElement {
  static get styles() {
    return css`
      :host {
        display: block;
      }
      #slanted-bg {
        width: 100%;
        height: 100%;
        overflow: hidden;
        -webkit-transform: skewY(-4deg);
        transform: skewY(-4deg);
        -webkit-transform-origin: 0;
        transform-origin: 0;
        background: linear-gradient(150deg, #53f 15%, #05d5ff 70%, #25ddf5 94%);
        top: -5px;
        position: relative;
      }

      div#slanted-bg span {
        position: absolute;
      }

      span:nth-child(1) {
        background: ${color1};
        left: 0;
        height: 190px;
        width: 33%;
        border-radius: 16px;
        z-index: 2;
      }
      span:nth-child(2) {
        left: 30%;
        height: 160px;
        background: ${color2};
        width: 25%;
        border-radius: 16px;
        z-index: 1;
      }
      span:nth-child(3) {
        left: 80%;
        height: 150px;
        background: ${color3};
        width: 0%;
        border-radius: 0;
      }
      span:nth-child(4) {
        height: 69px;
        transform: skew(-4deg);
        width: 200px;
        border-radius: 12px;
        background: linear-gradient(150deg, #53f 15%, #05d5ff 70%, #25ddf5 94%);
        bottom: -48px;
        right: 0;
        border: 10px solid white;
      }
      @media only screen and (max-width: 800px) {
        span:nth-child(4) {
          display: none;
        }
      }
    `;
  }

  render() {
    return html`
      <div id="slanted-bg" aria-hidden="true">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </div>
    `;
  }
}
