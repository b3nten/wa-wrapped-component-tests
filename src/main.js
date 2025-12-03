import '@awesome.me/webawesome/dist/styles/webawesome.css';

import { OlRating } from "./ol-rating";
if (!customElements.get("ol-rating")) {
	customElements.define("ol-rating", OlRating);
}

import { OlStarRating } from './ol-star-rating';
if (!customElements.get("ol-star-rating")) {
	customElements.define("ol-star-rating", OlStarRating);
}
