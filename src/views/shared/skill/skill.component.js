import { LitElement, html } from 'lit';
import * as d3 from 'd3';
// Side-effect import: adds .transition() to selections. Without it the
// production build drops it (d3 is marked side-effect free) and nothing animates.
import 'd3-transition';
import { skillStyle } from './skill.styles.js';

/** Writes the skill name into the SVG label; long names of two or more
 *  words go on two lines so they fit inside the 160px circle. */
function writeLabel(label, text) {
  const words = text.split(' ');
  const twoLines = words.length > 1 && text.length > 10;
  label.classed('two-lines', twoLines).text(null);
  if (!twoLines) {
    label.text(text);
    return;
  }
  const middle = Math.ceil(words.length / 2);
  const lines = [words.slice(0, middle), words.slice(middle)];
  lines.forEach((line, index) => {
    label
      .append('tspan')
      .attr('x', 0)
      .attr('dy', index === 0 ? '-0.6em' : '1.2em')
      .text(line.join(' '));
  });
}

export class Skill extends LitElement {
  static get properties() {
    return {
      name: {
        type: String,
      },
      rating: {
        type: String,
      },
      color: {
        type: String,
      },
    };
  }

  static get styles() {
    return skillStyle;
  }

  constructor() {
    super();
    this.name = '';
    this.rating = '';
    this.color = '';
  }

  updated(changed) {
    if (changed.has('color') && this.color) {
      this.style.setProperty('--skill-color', this.color);
    }
  }

  render() {
    return html` <span id="rating"></span> `;
  }

  async connectedCallback() {
    super.connectedCallback();
    const chart = await this.radialProgress('#rating', this.name);
    chart.update(Math.random(), this.name);
    setTimeout(() => {
      chart.update(this.rating, this.name);
    }, 2000);
  }

  async radialProgress(selector, name) {
    await this.updateComplete;
    const displayName = name;
    name = name.split(' ').join('-').toLowerCase();
    const parent = d3.select(this.shadowRoot.querySelector(selector));
    const size = parent.node().getBoundingClientRect();
    const svg = parent
      .append('svg')
      .attr('width', size.width)
      .attr('height', size.height);
    const outerRadius = Math.min(size.width, size.height) * 0.45;
    const thickness = 10;
    let value = 0;

    const mainArc = d3
      .arc()
      .startAngle(0)
      .endAngle(Math.PI * 2)
      .innerRadius(outerRadius - thickness)
      .outerRadius(outerRadius);

    svg
      .append('path')
      .attr('class', 'progress-bar-bg')
      .attr('transform', `translate(${size.width / 2},${size.height / 2})`)
      .attr('d', mainArc());

    const mainArcPath = svg
      .append('path')
      .attr('class', `progress-bar ${name}-bar`)
      .attr('transform', `translate(${size.width / 2},${size.height / 2})`);

    svg
      .append('circle')
      .attr('class', `progress-bar ${name}-bar`)
      .attr(
        'transform',
        `translate(${size.width / 2},${
          size.height / 2 - outerRadius + thickness / 2
        })`,
      )
      .attr('width', thickness)
      .attr('height', thickness)
      .attr('r', thickness / 2);

    const end = svg
      .append('circle')
      .attr('class', `progress-bar ${name}-bar`)
      .attr(
        'transform',
        `translate(${size.width / 2},${
          size.height / 2 - outerRadius + thickness / 2
        })`,
      )
      .attr('width', thickness)
      .attr('height', thickness)
      .attr('r', thickness / 2);

    const percentLabel = svg
      .append('text')
      .attr('class', `progress-label ${name}-label`)
      .attr('transform', `translate(${size.width / 2},${size.height / 2})`);
    writeLabel(percentLabel, displayName);
    return {
      update(progressPercent, textToDisplay) {
        const startValue = value;
        const startAngle = (Math.PI * startValue) / 50;
        const angleDiff = (Math.PI * (progressPercent * 10)) / 50 - startAngle;
        const startAngleDeg = (startAngle / Math.PI) * 180;
        const angleDiffDeg = (angleDiff / Math.PI) * 180;
        const transitionDuration = 1500;
        mainArcPath
          .transition()
          .duration(transitionDuration)
          .attrTween('d', () => {
            return t => {
              mainArc.endAngle(startAngle + angleDiff * t);
              return mainArc();
            };
          });
        end
          .transition()
          .duration(transitionDuration)
          .attrTween('transform', () => {
            return t => {
              return (
                `translate(${size.width / 2},${size.height / 2})` +
                `rotate(${startAngleDeg + angleDiffDeg * t})` +
                `translate(0,-${outerRadius - thickness / 2})`
              );
            };
          });
        percentLabel
          .transition()
          .duration(transitionDuration)
          .tween('bla', () => {
            return () => {
              writeLabel(percentLabel, textToDisplay);
            };
          });
        value = progressPercent * 10;
      },
    };
  }
}
