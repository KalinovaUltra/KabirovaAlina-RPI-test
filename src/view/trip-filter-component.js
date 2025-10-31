import { createElement } from '../framework/render.js';


function createTripFilterComponentTemplate() {
    return (
        `<div><label for="date-filter">Фильтр по дате:</label>
            <input type="date" id="date-filter" />
            
            <label><input type="checkbox" id="completed-filter" /> Показывать только завершенные поездки</label></div>`
      );
}


export default class TripFilterComponent {
  getTemplate() {
    return createTripFilterComponentTemplate();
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
