import TripListComponent from "../view/trip-list-component.js";
import ButtonDelComponent from "../view/button-del-component.js";
import { render } from "../framework/render.js";

export default class TripListPresenter {
  #tripModel = null;
  #listContainer = null;
  #tripListComponent = null;

  constructor({boardContainer, tripModel}) {
    this.#listContainer = boardContainer;
    this.#tripModel = tripModel;
  }

  init() {
    this.#renderTripList();
  }

  #renderTripList() {
    this.#tripListComponent = new TripListComponent();
    render(this.#tripListComponent, this.#listContainer);
    
    const trips = this.#tripModel.getTrip();
    this.#renderTrips(trips);
  }

  #renderTrips(trips) {
    const componentElement = this.#tripListComponent.getElement();
    const tripsList = componentElement.querySelector('#trip-list');
    
    if (!tripsList) {
      const newList = document.createElement('ul');
      newList.id = 'trip-list';
      componentElement.appendChild(newList);
      this.#renderTrips(trips);
      return;
    }
    tripsList.innerHTML = '';
    
    trips.forEach(trip => {
      const tripItem = document.createElement('li');
      tripItem.className = 'trip-item';
      tripItem.innerHTML = `
        <div class="trip-content">
          <h3>${trip.name}</h3>
          <p><strong>Дата:</strong> ${trip.date}</p>
          <p><strong>Заметки:</strong> ${trip.note}</p>
        </div>
      `;
      const deleteButton = new ButtonDelComponent({
        onClick: () => this.#handleDeleteTrip(trip.id)
      });
      
      tripItem.appendChild(deleteButton.getElement());
      tripsList.appendChild(tripItem);
    });
  }

  #handleDeleteTrip(tripId) {
    this.#tripModel.deleteTrip(tripId);
    const trips = this.#tripModel.getTrip();
    this.#renderTrips(trips);
  }
}