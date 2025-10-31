import { trip } from "../mock/trip.js";
import { generateID } from '../utils.js';

export default class TripModel {
    #boardtrip = [...trip];
    #observers = [];
    
    getTrip() {
        return this.#boardtrip;
    }
    
    addTrip(tripData) {
        const newTrip = {
            id: generateID(),
            ...tripData
        };
        this.#boardtrip.push(newTrip);
        this.#notifyObservers();
    }
    
    deleteTrip(tripId) {
        this.#boardtrip = this.#boardtrip.filter(trip => trip.id !== tripId);
        this.#notifyObservers();
    }
    
    addObserver(observer) {
        this.#observers.push(observer);
    }
    
    #notifyObservers() {
        this.#observers.forEach(observer => observer());
    }
}