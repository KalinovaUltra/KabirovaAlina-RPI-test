import TripFilterComponent from './view/trip-filter-component.js';
import TripFormComponent from './view/trip-form-component.js';
import TripListPresenter from './presenter/trip-list-presenter.js';
import TripModel from './model/trip-model.js';

import {render, RenderPosition} from '../src/framework/render.js';

const tripfilter = document.querySelector('.trip-filter');
const tripform = document.querySelector('.trip-form');
const triplist = document.querySelector('.trip-list');


const tripModel = new TripModel();

const tripListPresenter = new TripListPresenter({
  boardContainer: triplist,
  tripModel: tripModel
});
tripListPresenter.init();

render(new TripFilterComponent(), tripfilter, RenderPosition.BEFOREEND);
render(new TripFormComponent(), tripform, RenderPosition.BEFOREEND);