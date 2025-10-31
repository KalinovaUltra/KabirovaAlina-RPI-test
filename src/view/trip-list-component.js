import {createElement} from '../framework/render.js';

function createTripListComponentTemplate() {
  return `<div><h2>Поездки</h2><ul id="trip-list"></ul></div>`;
}

export default class TripListComponent {
  constructor() {
    this.element = null;
  }

  getTemplate() {
    return createTripListComponentTemplate();
  }

  getElement() {
    if (!this.element) {
      this.element = createElement(this.getTemplate());
    }
    return this.element;
  }

  removeElement() {
    this.element = null;
  }
}