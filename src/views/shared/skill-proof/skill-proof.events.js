/* Pointer, keyboard and outside-click handling for <ec-skill-proof>. */
export const OPEN_EVENT = 'skill-proof-open';
const OPEN_DELAY = 350;
const CLOSE_DELAY = 200;

/**
 * Adds the event handlers of the proof card to a LitElement class.
 * The class gives show(), hide(), position(), later() and the
 * card, trigger, open, mode, sheet and compact members.
 * @example class SkillProof extends ProofEvents(LitElement) {}
 */
export const ProofEvents = Base =>
  class extends Base {
    onViewChange() {
      if (this.open && !this.sheet) this.position();
    }

    onOtherOpen(event) {
      if (event.detail !== this) this.hide();
    }

    onDocumentDown(event) {
      const inside = [this.card, this.trigger].some(element => {
        const r = element.getBoundingClientRect();
        return (
          event.clientX >= r.left &&
          event.clientX <= r.right &&
          event.clientY >= r.top &&
          event.clientY <= r.bottom
        );
      });
      if (!inside) this.hide();
    }

    onPointerEnter(event) {
      if (event.pointerType !== 'mouse' || this.compact) return;
      if (this.open) clearTimeout(this.timer);
      else this.later(() => this.show('hover'), OPEN_DELAY);
    }

    onPointerLeave(event) {
      if (event.pointerType !== 'mouse') return;
      if (this.open && this.mode !== 'hover') return;
      this.later(() => this.hide(), this.open ? CLOSE_DELAY : 0);
    }

    onTriggerDown(event) {
      this.pointerType = event.pointerType;
    }

    onTriggerClick(event) {
      const keyboard = event.detail === 0;
      const touch = !keyboard && this.pointerType !== 'mouse';
      if (keyboard || touch || this.compact) {
        if (this.open && !keyboard) this.hide({ restoreFocus: true });
        else this.show('tap', { sheet: touch, focus: true });
      } else if (this.open && this.mode === 'pinned') {
        this.hide();
      } else {
        this.show('pinned');
      }
    }

    onTriggerFocus() {
      if (this.quietFocus || this.compact || this.open) return;
      if (this.trigger.matches(':focus-visible')) this.show('focus');
    }

    onFocusOut(event) {
      const next = event.relatedTarget;
      if (!next || this.renderRoot.contains(next) || this.contains(next))
        return;
      if (this.mode === 'focus' || this.mode === 'tap') this.hide();
    }

    onKeyDown(event) {
      if (event.key === 'Escape' && this.open) {
        event.stopPropagation();
        this.hide({ restoreFocus: true });
      }
    }
  };
